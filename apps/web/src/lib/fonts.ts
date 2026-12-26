import { Hanken_Grotesk, JetBrains_Mono, Space_Grotesk } from 'next/font/google';

/**
 * Pulse typefaces, downloaded at build time and served from our own domain.
 * Each one is exposed as a CSS variable that styles/pulse/tokens/typography.css
 * maps onto --font-display, --font-sans and --font-mono.
 */
const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const sans = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
});

/** Join codes and small figures only, so it is not worth preloading. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
