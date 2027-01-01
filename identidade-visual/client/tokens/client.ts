// Birth Voices Hub — produto do Birthub 360. Tokens oficiais Birthub 360.
export const clientBrand = {
  colors: {
    cyan: "#00D4FF",
    pink: "#FF2D9B",
    gold: "#FFC107",
    background: "#0D0D0D",
    surface: "#14141A",
    textLight: "#F8F9FF",
    textDark: "#0F172A",
  },
  gradients: {
    brand: "linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%)",
    cta: "linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%)",
  },
  typography: {
    display: '"Sora", system-ui, -apple-system, sans-serif',
    primary: '"Inter", system-ui, -apple-system, sans-serif',
    secondary: '"Inter", system-ui, -apple-system, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  logo: {
    minimumDigitalWidth: { symbol: 14, primary: 56, withTagline: 114 },
    applicationIconSizes: [40, 60, 80],
  },
} as const;

export type ClientBrand = typeof clientBrand;
