import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(process.cwd(), "src");
// Media are authored images/logos, not application styles.
const exceptions = new Set(["theme/theme.css"]);
const sourceExtensions = /\.(?:[cm]?[jt]sx?|css|html|svg)$/i;
const namedColours =
  "aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green|greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen";

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    const name = relative(root, path).replaceAll("\\", "/");
    if (name === "media") return [];
    if (entry.isDirectory()) return sourceFiles(path);
    return sourceExtensions.test(name) && !exceptions.has(name) ? [path] : [];
  });
}

const checks: [string, RegExp][] = [
  ["hex colour", /#[\da-f]{3,8}\b/gi],
  ["colour function", /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\s*\(/gi],
  [
    "raw palette class",
    /\b(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|grey|zinc|neutral|stone)-\d{2,3}\b/gi,
  ],
  [
    "raw black/white utility",
    /\b(?:text|bg|border(?:-[trblxyse])?|fill|stroke|shadow|ring(?:-offset)?|inset-ring|outline|decoration|from|via|to|accent|caret|divide|placeholder)-(?:black|white)\b/gi,
  ],
  [
    "named colour in CSS or inline style",
    /(?:\b(?:color|background(?:-?color)?|border(?:-?[\w-]+)?|outline(?:-?color)?|fill|stroke|stop-?color)\s*[:=]\s*[{'" ]*\s*)(?!transparent\b|currentcolor\b|inherit\b|initial\b|unset\b|none\b|var\s*\(|color-mix\s*\(|(?:linear|radial|conic)-gradient\s*\()[a-z]+/gi,
  ],
  [
    "named colour in arbitrary utility",
    new RegExp(
      `\\b(?:text|bg|border(?:-[trblxyse])?|fill|stroke|shadow|ring|outline|decoration|from|via|to)-\\[[^\\]\\n]*(?:\\b|_)(${namedColours})(?:\\b|_)[^\\]\\n]*\\]`,
      "gi",
    ),
  ],
  [
    "named colour in a gradient or colour mix",
    new RegExp(
      `(?:gradient|color-mix)\\([^;}\\n]*\\b(?:${namedColours})\\b`,
      "gi",
    ),
  ],
];

describe("theme colour boundary", () => {
  it("should keep source colours in the theme token file", () => {
    const failures: string[] = [];
    for (const file of sourceFiles(root)) {
      const content = readFileSync(file, "utf8");
      for (const [label, pattern] of checks) {
        for (const match of content.matchAll(pattern)) {
          const line = content.slice(0, match.index).split("\n").length;
          failures.push(
            `${relative(root, file)}:${line}: ${label}: ${match[0]}`,
          );
        }
      }
    }
    expect(failures, failures.join("\n")).toEqual([]);
  });
});
