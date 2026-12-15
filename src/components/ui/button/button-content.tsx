import { Fragment, type JSXOutput } from "@builder.io/qwik";

type Icons = {
  "start-icons"?: JSXOutput;
  "end-icon"?: JSXOutput;
};

export type ButtonContent = Icons &
  (
    | { text: string; "aria-label"?: string }
    | ({
        text?: never;
        "aria-label": string;
      } & ({ "start-icons": JSXOutput } | { "end-icon": JSXOutput }))
  );

const hasIcon = (icon: unknown): boolean => {
  if (Array.isArray(icon)) return icon.some(hasIcon);
  if (typeof icon === "string") return icon.trim().length > 0;
  if (!icon || typeof icon !== "object" || !("type" in icon)) return false;
  if (typeof icon.type === "function" && icon.type !== Fragment) return true;
  return "children" in icon && hasIcon(icon.children);
};

export const renderButtonContent = ({
  text,
  "start-icons": startIcons,
  "end-icon": endIcon,
  "aria-label": ariaLabel,
}: Icons & { text?: string; "aria-label"?: string }) => {
  if (text !== undefined && !text.trim()) {
    throw new Error("Button text must not be empty.");
  }
  if (
    text === undefined &&
    (!ariaLabel?.trim() || (!hasIcon(startIcons) && !hasIcon(endIcon)))
  ) {
    throw new Error(
      "Icon-only buttons require an icon and an accessible label.",
    );
  }
  if (ariaLabel !== undefined && !ariaLabel.trim()) {
    throw new Error("Button accessible label must not be empty.");
  }

  return (
    <>
      {hasIcon(startIcons) && <span aria-hidden="true">{startIcons}</span>}
      {text}
      {hasIcon(endIcon) && <span aria-hidden="true">{endIcon}</span>}
    </>
  );
};
