import { spawn, type ChildProcess } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { expect, test } from "./support/test";

const isolatedPort = 4178;
const isolatedOrigin = `http://127.0.0.1:${isolatedPort}`;
let isolatedServer: ChildProcess | undefined;
let isolatedServerExited = false;

const waitForIsolatedServer = async () => {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (isolatedServerExited) {
      throw new Error(
        "The unconfigured demo server exited before becoming ready.",
      );
    }

    let response: Response | undefined;
    try {
      response = await fetch(`${isolatedOrigin}/health`, {
        signal: AbortSignal.timeout(500),
      });
    } catch {
      // The local production server may need a short time to bind.
    }

    if (response?.ok) {
      await delay(50);
      if (isolatedServerExited) {
        throw new Error(
          "The unconfigured demo server did not remain available.",
        );
      }
      return;
    }

    await delay(100);
  }

  throw new Error("The unconfigured demo server did not become ready.");
};

test.beforeAll(async () => {
  isolatedServerExited = false;
  // Whitelist the process environment and disable Bun's automatic .env loading.
  isolatedServer = spawn("bun", ["--no-env-file", "server/entry.bun.js"], {
    cwd: process.cwd(),
    env: {
      HOST: "127.0.0.1",
      PATH: process.env.PATH ?? "",
      PORT: String(isolatedPort),
    },
    stdio: "ignore",
  });
  isolatedServer.once("exit", () => {
    isolatedServerExited = true;
  });

  await waitForIsolatedServer();
});

test.afterAll(async () => {
  if (!isolatedServer || isolatedServerExited) return;

  const exited = new Promise<void>((resolve) => {
    isolatedServer?.once("exit", () => resolve());
  });
  isolatedServer.kill("SIGTERM");
  await Promise.race([exited, delay(3_000)]);

  if (!isolatedServerExited) {
    isolatedServer.kill("SIGKILL");
    await Promise.race([exited, delay(1_000)]);
  }
});

test("should show the unavailable dialog without demo configuration", async ({
  browser,
}) => {
  let blockedNonIsolatedRequests = 0;
  const context = await browser.newContext({ serviceWorkers: "block" });
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());

    if (url.origin === isolatedOrigin) {
      await route.continue();
      return;
    }

    blockedNonIsolatedRequests += 1;
    await route.abort();
  });

  try {
    const page = await context.newPage();
    await page.goto(`${isolatedOrigin}/projects/access-control-demo`);
    const initialBlockedRequests = blockedNonIsolatedRequests;
    const actionResponse = page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.origin === isolatedOrigin && url.searchParams.has("qaction");
    });
    await page.getByRole("button", { name: "Try demo" }).click();

    const response = await actionResponse;
    expect(response.status()).toBe(503);
    await expect(
      page.getByRole("alertdialog", { name: "Live demo unavailable" }),
    ).toBeVisible();
    expect(new URL(page.url()).origin).toBe(isolatedOrigin);
    expect(blockedNonIsolatedRequests).toBe(initialBlockedRequests);
  } finally {
    await context.close();
  }
});
