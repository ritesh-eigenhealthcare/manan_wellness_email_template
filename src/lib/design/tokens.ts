// Design tokens from DESIGN.md. Hex values only: they go straight into email HTML.

export const palette = {
  green: {
    light: "#EBF6EE", lightHover: "#E1F2E5", lightActive: "#C0E4CA",
    normal: "#34A853", normalHover: "#2F974B", normalActive: "#2A8642",
    dark: "#277E3E", darkHover: "#1F6532", darkActive: "#174C25", darker: "#123B1D",
  },
  blue: {
    light: "#ECF3FE", lightHover: "#E3EDFD", lightActive: "#C4D9FC",
    normal: "#4285F4", normalHover: "#3B78DC", normalActive: "#356AC3",
    dark: "#3264B7", darkHover: "#285092", darkActive: "#1E3C6E", darker: "#172F55",
  },
  purple: {
    light: "#F5F1FD", lightHover: "#F0EBFC", lightActive: "#E1D5F9",
    normal: "#9E77ED", normalHover: "#8E6BD5", normalActive: "#7E5FBE",
    dark: "#7759B2", darkHover: "#5F478E", darkActive: "#47366B", darker: "#372A53",
  },
  yellow: {
    light: "#FFF8E6", lightHover: "#FEF5D9", lightActive: "#FEEAB1",
    normal: "#FBBC04", normalHover: "#E2A904", normalActive: "#C99603",
    dark: "#BC8D03", darkHover: "#977102", darkActive: "#715502", darker: "#584201",
  },
  red: {
    light: "#FDECEB", lightHover: "#FCE3E1", lightActive: "#F8C5C0",
    normal: "#EA4335", normalHover: "#D33C30", normalActive: "#BB362A",
    dark: "#B03228", darkHover: "#8C2820", darkActive: "#691E18", darker: "#521713",
  },
  surface: {
    white: "#FFFFFF", light: "#FCFDFD", whiteActive: "#F5F7F9", lightActive: "#F0F3F6",
    normal: "#F9FAFB", normalHover: "#F2F4F7", normalActive: "#EBEEF2", dark: "#F6F8F9",
  },
  grey: {
    lighter: "#929394", lightHover: "#7C7D7F", lightActive: "#616265",
    ink: "#0C0E12", normalHover: "#0A0C0F", normalActive: "#090A0D",
    dark: "#040506",
  },
} as const;

/** Semantic roles (DESIGN.md 2.2). */
export const role = {
  pageBg: palette.surface.normal,
  cardBg: palette.surface.white,
  band: palette.green.light,
  footerBg: palette.surface.normalHover,
  bandNeutral: palette.surface.normalHover,
  illustrationBg: palette.surface.whiteActive,
  heading: palette.grey.ink,
  headingOnGreen: palette.green.darker,
  body: palette.grey.lightActive,
  meta: palette.grey.lightHover,
  buttonBg: palette.green.dark,
  buttonText: palette.surface.white,
  link: palette.green.dark,
  icon: palette.green.normal,
  hairline: palette.surface.normalActive,
} as const;

/** Colours offered as swatches in the editor. Label is shown on hover. */
export const swatches: { label: string; value: string }[] = [
  { label: "Ink", value: palette.grey.ink },
  { label: "Body grey", value: palette.grey.lightActive },
  { label: "Meta grey", value: palette.grey.lightHover },
  { label: "White", value: palette.surface.white },
  { label: "Surface", value: palette.surface.normal },
  { label: "Surface dark", value: palette.surface.dark },
  { label: "Illustration grey", value: palette.surface.whiteActive },
  { label: "Green light", value: palette.green.light },
  { label: "Green light active", value: palette.green.lightActive },
  { label: "Green", value: palette.green.normal },
  { label: "Green dark", value: palette.green.dark },
  { label: "Green darker", value: palette.green.darker },
  { label: "Blue light", value: palette.blue.light },
  { label: "Blue dark", value: palette.blue.dark },
  { label: "Purple light", value: palette.purple.light },
  { label: "Purple dark", value: palette.purple.dark },
  { label: "Red light", value: palette.red.light },
  { label: "Red dark", value: palette.red.dark },
];

export const fontStacks = {
  jakarta: {
    label: "Plus Jakarta Sans",
    short: "Jakarta",
    css: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    link: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
  },
  inter: {
    label: "Inter",
    short: "Inter",
    css: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    link: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap",
  },
  system: {
    label: "System sans",
    short: "System",
    css: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    link: "",
  },
  georgia: { label: "Georgia (serif)", short: "Georgia", css: "Georgia, 'Times New Roman', Times, serif", link: "" },
} as const;
export type FontKey = keyof typeof fontStacks;

/** Type scale (DESIGN.md 3). */
export const type = {
  h1: { size: 42, weight: 600, lineHeight: 1.25, letterSpacing: -0.02, color: role.heading },
  h2: { size: 28, weight: 600, lineHeight: 1.25, letterSpacing: -0.01, color: role.heading },
  h3: { size: 18, weight: 600, lineHeight: 1.3, letterSpacing: 0, color: role.heading },
  lead: { size: 18, weight: 400, lineHeight: 1.5, color: role.body },
  body: { size: 16, weight: 400, lineHeight: 1.55, color: role.body },
  small: { size: 15, weight: 400, lineHeight: 1.5, color: role.body },
  meta: { size: 12, weight: 400, lineHeight: 1.5, color: role.meta },
} as const;

export const CONTAINER_WIDTH = 600;
export const MOBILE_BREAKPOINT = 480;
export const MOBILE_PAD_X = 24;
