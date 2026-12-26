import type { Config } from 'tailwindcss';

/**
 * A colour backed by a CSS variable that also accepts Tailwind's opacity
 * modifier. A plain `'var(--brand)'` string cannot: Tailwind has no channels to
 * apply the alpha to, so `bg-brand/15` silently generates no CSS at all.
 *
 * Without a modifier the output is still exactly `var(--brand)`. Only the
 * `/15` form uses color-mix().
 *
 * The cast is needed because Tailwind accepts colour functions at runtime but
 * its `Config` type only allows strings here.
 */
function token(name: string): string {
  const color = ({ opacityValue }: { opacityValue?: string | number } = {}) => {
    // No modifier: Tailwind passes undefined or its own `var(--tw-…-opacity, 1)`.
    if (opacityValue === undefined || String(opacityValue).startsWith('var(--tw-')) {
      return `var(${name})`;
    }
    const alpha = Number(opacityValue);
    const percent = Number.isFinite(alpha)
      ? `${Number((alpha * 100).toFixed(2))}%`
      : `calc(${opacityValue} * 100%)`;
    return `color-mix(in srgb, var(${name}) ${percent}, transparent)`;
  };
  return color as unknown as string;
}

/**
 * Tailwind is mapped onto the Pulse Design System semantic tokens
 * (src/styles/pulse/tokens/*.css). shadcn/ui names (primary, muted, …)
 * resolve to Pulse tokens, so existing primitives re-theme automatically;
 * Pulse-native utilities (brand, ai, surface-*, text-*, data-*) are added too.
 */
const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // --- shadcn bridge -------------------------------------------------
        border: token('--border-default'),
        input: token('--border-default'),
        ring: token('--ring-focus'),
        background: token('--surface-canvas'),
        foreground: token('--text-primary'),
        primary: {
          DEFAULT: token('--brand'),
          foreground: token('--text-on-brand'),
        },
        secondary: {
          DEFAULT: token('--surface-sunken'),
          foreground: token('--text-secondary'),
        },
        destructive: {
          DEFAULT: token('--error'),
          foreground: token('--text-on-brand'),
        },
        muted: {
          DEFAULT: token('--surface-offset'),
          foreground: token('--text-muted'),
        },
        accent: {
          DEFAULT: token('--brand-subtle'),
          foreground: token('--brand-subtle-text'),
        },
        card: {
          DEFAULT: token('--surface-card'),
          foreground: token('--text-primary'),
        },

        // --- Pulse-native semantic tokens ----------------------------------
        brand: {
          DEFAULT: token('--brand'),
          hover: token('--brand-hover'),
          active: token('--brand-active'),
          subtle: token('--brand-subtle'),
          'subtle-text': token('--brand-subtle-text'),
          foreground: token('--text-on-brand'),
        },
        ai: {
          DEFAULT: token('--ai'),
          hover: token('--ai-hover'),
          subtle: token('--ai-subtle'),
          'subtle-text': token('--ai-subtle-text'),
          border: token('--ai-border'),
          foreground: token('--text-on-brand'),
        },
        success: {
          DEFAULT: token('--success'),
          subtle: token('--success-subtle'),
        },
        warning: {
          DEFAULT: token('--warning'),
          subtle: token('--warning-subtle'),
        },
        info: {
          DEFAULT: token('--info'),
          subtle: token('--info-subtle'),
        },
        live: token('--live'),
        surface: {
          canvas: token('--surface-canvas'),
          card: token('--surface-card'),
          raised: token('--surface-raised'),
          sunken: token('--surface-sunken'),
          offset: token('--surface-offset'),
          inverse: token('--surface-inverse'),
        },
        ink: {
          primary: token('--text-primary'),
          secondary: token('--text-secondary'),
          muted: token('--text-muted'),
          faint: token('--text-faint'),
          'on-dark': token('--text-on-dark'),
        },
        data: {
          1: token('--data-1'),
          2: token('--data-2'),
          3: token('--data-3'),
          4: token('--data-4'),
          5: token('--data-5'),
          6: token('--data-6'),
          7: token('--data-7'),
          8: token('--data-8'),
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        '2xs': 'var(--text-2xs)',
        '7xl': 'var(--text-7xl)',
        '6xl': 'var(--text-6xl)',
      },
      letterSpacing: {
        tighter: 'var(--tracking-tighter)',
        tight: 'var(--tracking-tight)',
        wide: 'var(--tracking-wide)',
        wider: 'var(--tracking-wider)',
        code: 'var(--tracking-code)',
      },
      maxWidth: {
        'container-sm': 'var(--container-sm)',
        'container-md': 'var(--container-md)',
        'container-lg': 'var(--container-lg)',
        'container-xl': 'var(--container-xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        'glow-brand': 'var(--glow-brand)',
        'glow-ai': 'var(--glow-ai)',
        'glow-live': 'var(--glow-live)',
      },
      backgroundImage: {
        'ai-gradient': 'var(--ai-gradient)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        out: 'var(--ease-out)',
        in: 'var(--ease-in)',
        spring: 'var(--ease-spring)',
      },
      transitionDuration: {
        fast: '140ms',
        base: '220ms',
        slow: '420ms',
        slower: '700ms',
      },
      keyframes: {
        'pulse-live': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.35)', opacity: '0.55' },
        },
        'pulse-shimmer': {
          '0%': { backgroundPosition: '-160% 0' },
          '100%': { backgroundPosition: '160% 0' },
        },
        'pulse-grow': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'pulse-live': 'pulse-live 1.6s var(--ease-standard) infinite',
        'pulse-shimmer': 'pulse-shimmer 1.6s var(--ease-standard) infinite',
        'pulse-grow': 'pulse-grow var(--dur-slow) var(--ease-out) forwards',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
