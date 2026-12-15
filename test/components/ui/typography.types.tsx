import { Typography } from "~/components/ui/typography";

export const validTypography = (
  <Typography as="h6" variant="foot-note" tone="on-brand" align="left">
    Text
  </Typography>
);

// @ts-expect-error Removed variant.
export const removedVariant = <Typography variant="header-text" />;
// @ts-expect-error Removed tone.
export const removedEmerald = <Typography tone="emerald" />;
// @ts-expect-error Removed tone.
export const removedTeal = <Typography tone="teal" />;
// @ts-expect-error Removed tone.
export const removedSecondary = <Typography tone="brand-sec" />;
// @ts-expect-error Removed tone.
export const removedSecondaryBright = <Typography tone="brand-sec-bright" />;
// @ts-expect-error Unsupported element.
export const invalidElement = <Typography as="article" />;
// @ts-expect-error Unsupported variant.
export const invalidVariant = <Typography variant="headline" />;
// @ts-expect-error Unsupported tone.
export const invalidTone = <Typography tone="warning" />;
// @ts-expect-error Unsupported alignment.
export const invalidAlignment = <Typography align="justify" />;
