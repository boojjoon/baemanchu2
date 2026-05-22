@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-surface: #fcf8fb;
  --color-surface-dim: #dcd9dc;
  --color-surface-bright: #fcf8fb;
  --color-surface-container-lowest: #ffffff;
  --color-surface-container-low: #f6f3f5;
  --color-surface-container: #f0edef;
  --color-surface-container-high: #eae7ea;
  --color-surface-container-highest: #e4e2e4;
  --color-on-surface: #1b1b1d;
  --color-on-surface-variant: #414753;
  --color-inverse-surface: #303032;
  --color-inverse-on-surface: #f3f0f2;
  --color-outline: #727784;
  --color-outline-variant: #c1c6d5;
  --color-surface-tint: #005cba;
  --color-primary: #004e9f;
  --color-on-primary: #ffffff;
  --color-primary-container: #0066cc;
  --color-on-primary-container: #dfe8ff;
  --color-inverse-primary: #aac7ff;
  --color-secondary: #9d4300;
  --color-on-secondary: #ffffff;
  --color-secondary-container: #fd761a;
  --color-on-secondary-container: #5c2400;
  --color-tertiary: #883700;
  --color-on-tertiary: #ffffff;
  --color-tertiary-container: #af4900;
  --color-on-tertiary-container: #ffe3d6;
  --color-error: #ba1a1a;
  --color-on-error: #ffffff;
  --color-error-container: #ffdad6;
  --color-on-error-container: #93000a;
  --color-primary-fixed: #d7e3ff;
  --color-primary-fixed-dim: #aac7ff;
  --color-on-primary-fixed: #001b3e;
  --color-on-primary-fixed-variant: #00458e;
  --color-secondary-fixed: #ffdbca;
  --color-secondary-fixed-dim: #ffb690;
  --color-on-secondary-fixed: #341100;
  --color-on-secondary-fixed-variant: #783200;
  --color-tertiary-fixed: #ffdbcb;
  --color-tertiary-fixed-dim: #ffb692;
  --color-on-tertiary-fixed: #341100;
  --color-on-tertiary-fixed-variant: #793000;
  --color-background: #fcf8fb;
  --color-on-background: #1b1b1d;
  --color-surface-variant: #e4e2e4;
  --color-surface-parchment: #F5F5F7;
  --color-surface-near-black: #272729;
  --color-pure-white: #FFFFFF;
  --color-system-gray: #86868B;
  --color-savings-orange: #F97316;
  --color-hyu-blue: #003DA5;
  --color-safe-green: #10B981;
}

@layer base {
  body {
    @apply bg-surface-parchment text-on-surface font-sans;
  }
}

.product-shadow {
  box-shadow: rgba(0, 0, 0, 0.22) 3px 5px 30px;
}

/* Typography classes for convenience based on design system */
.text-display-lg { font-size: 40px; font-weight: 700; line-height: 48px; letter-spacing: -0.022em; }
.text-headline-lg { font-size: 28px; font-weight: 600; line-height: 34px; letter-spacing: -0.021em; }
.text-headline-md { font-size: 22px; font-weight: 600; line-height: 28px; letter-spacing: -0.015em; }
.text-headline-sm { font-size: 20px; font-weight: 600; line-height: 24px; letter-spacing: -0.011em; }
.text-body-lg { font-size: 17px; font-weight: 400; line-height: 24px; letter-spacing: -0.022em; }
.text-body-md { font-size: 15px; font-weight: 400; line-height: 20px; letter-spacing: -0.012em; }
.text-label-md { font-size: 13px; font-weight: 500; line-height: 16px; letter-spacing: 0.01em; }
.text-label-sm { font-size: 11px; font-weight: 600; line-height: 12px; letter-spacing: 0.02em; }

