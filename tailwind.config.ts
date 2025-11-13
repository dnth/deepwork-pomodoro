import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      spacing: {
        '1': '4px',    // 4px base unit
        '2': '8px',    // 8px
        '3': '12px',   // 12px
        '4': '16px',   // 16px
        '6': '24px',   // 24px
        '8': '32px',   // 32px
        '12': '48px',  // 48px
        '16': '64px',  // 64px
        // Extended spacing for larger gaps
        '20': '80px',  // 80px
        '24': '96px',  // 96px
        '32': '128px', // 128px
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)'
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)'
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)'
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)'
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)'
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)'
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        chart: {
          '1': 'var(--chart-1)',
          '2': 'var(--chart-2)',
          '3': 'var(--chart-3)',
          '4': 'var(--chart-4)',
          '5': 'var(--chart-5)'
        },
        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          primary: 'var(--sidebar-primary)',
          'primary-foreground': 'var(--sidebar-primary-foreground)',
          accent: 'var(--sidebar-accent)',
          'accent-foreground': 'var(--sidebar-accent-foreground)',
          border: 'var(--sidebar-border)',
          ring: 'var(--sidebar-ring)'
        },
        theme: {
          'background-from': 'var(--theme-background-from)',
          'background-via': 'var(--theme-background-via)',
          'background-to': 'var(--theme-background-to)',
          'card-bg': 'var(--theme-card-bg)',
          'card-border': 'var(--theme-card-border)',
          'text-primary': 'var(--theme-text-primary)',
          'text-secondary': 'var(--theme-text-secondary)',
          'text-muted': 'var(--theme-text-muted)',
          'accent': 'var(--theme-accent)',
          'accent-hover': 'var(--theme-accent-hover)',
          'progress': 'var(--theme-progress)',
          'progress-bg': 'var(--theme-progress-bg)',
          'input-bg': 'var(--theme-input-bg)',
          'input-border': 'var(--theme-input-border)',
          'task-accent': 'var(--theme-task-accent)',
          'task-bg': 'var(--theme-task-bg)',
          'task-border': 'var(--theme-task-border)',
          'task-text': 'var(--theme-task-text)',
          'bubblegum-light': 'var(--theme-bubblegum-light)',
          'bubblegum-medium': 'var(--theme-bubblegum-medium)',
          'bubblegum-deep': 'var(--theme-bubblegum-deep)',
          'bubblegum-pastel': 'var(--theme-bubblegum-pastel)',
          'bubblegum-vibrant': 'var(--theme-bubblegum-vibrant)'
        },
        // === ORIGINAL PALETTE WITH #0a9396 TEAL EMPHASIS ===
        sky_blue: {
          100: '#0d2e3d',
          200: '#1b5c7a',
          300: '#288ab7',
          400: '#51aed9',
          500: '#8ecae6',
          600: '#a5d5eb',
          700: '#bbdff0',
          800: '#d2eaf5',
          900: '#e8f4fa',
        },
        blue_green: {
          100: '#071f25',
          200: '#0d3e4b',
          300: '#145d70',
          400: '#1a7d95',
          500: '#219ebc',
          600: '#39bcdc',
          700: '#6bcce5',
          800: '#9cddee',
          900: '#ceeef6',
        },
        prussian_blue: {
          100: '#00090e',
          200: '#01131c',
          300: '#011c2a',
          400: '#012638',
          500: '#023047',
          600: '#04699b',
          700: '#06a3f1',
          800: '#54c3fb',
          900: '#a9e1fd',
        },
        teal: {
          100: '#002627',
          200: '#004c4d',
          300: '#007273',
          400: '#009394',
          500: '#0a9396',  // Suggested color
          600: '#3aa9ac',
          700: '#6bc3c5',
          800: '#9dd9db',
          90: '#cff0f1',
        },
        selective_yellow: {
          100: '#342500',
          200: '#684b00',
          300: '#9c7000',
          400: '#d09500',
          500: '#ffb703',
          600: '#ffc637',
          700: '#ffd569',
          800: '#ffe39b',
          900: '#fff1cd',
        },
        ut_orange: {
          100: '#321b00',
          200: '#643500',
          300: '#965000',
          400: '#c86b00',
          500: '#fb8500',
          600: '#ff9e2f',
          700: '#ffb663',
          800: '#ffce97',
          900: '#ffe7cb',
        },
      },
      fontSize: {
        // Typographic scale based on 1.25 ratio
        'xs': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],      // 12px - Small caps
        'sm': ['0.9375rem', { lineHeight: '1.5' }],                             // 15px - Body text
        'base': ['1.125rem', { lineHeight: '1.5' }],                            // 18px - Large body text
        'lg': ['1.5rem', { lineHeight: '1.4' }],                                // 24px - UI elements
        'xl': ['1.875rem', { lineHeight: '1.2' }],                              // 30px - Subheadings
        '2xl': ['2.3125rem', { lineHeight: '1.2' }],                            // 37px - Headings
        '3xl': ['2.875rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],   // 46px - Large headings
      },
      fontWeight: {
        'light': '300',
        'normal': '400',
        'semibold': '600',
        'bold': '700',
      },
      lineHeight: {
        'tight': '1.25',
        'normal': '1.5',
        'relaxed': '1.625',
      },
      minHeight: {
        'touch': '2.75rem', /* 44px WCAG minimum */
      },
      minWidth: {
        'touch': '2.75rem', /* 44px WCAG minimum */
      },
      borderRadius: {
        'xs': '2px',   // 2px - extra small radius
        'sm': '4px',   // 4px - small radius
        'DEFAULT': '8px',  // 8px - default radius
        'md': '8px',   // 8px - medium radius (same as default)
        'lg': '12px',  // 12px - large radius
        'xl': '16px', // 16px - extra large radius
        // Keep original variable-based values for legacy compatibility
        'legacy-lg': 'var(--radius)',
        'legacy-md': 'calc(var(--radius) - 2px)',
        'legacy-sm': 'calc(var(--radius) - 4px)'
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'sm': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        '3xl': '0 35px 60px -15px rgb(0 0 / 0.3)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'inner-md': 'inset 0 4px 8px 0 rgba(0, 0, 0.08)',
        'inner-lg': 'inset 0 8px 16px 0 rgba(0, 0, 0, 0.12)',
        'none': 'none',
        // Premium shadow layers for cards
        'premium-xs': '0 1px 2px 0 rgba(0, 0, 0.05), 0 1px 3px 0 rgba(0, 0, 0, 0.06)',
        'premium-sm': '0 2px 4px 0 rgba(0, 0, 0, 0.06), 0 4px 6px -1px rgba(0, 0, 0, 0.08)',
        'premium-md': '0 4px 8px 0 rgba(0, 0, 0, 0.08), 0 6px 12px -2px rgba(0, 0, 0, 0.1)',
        'premium-lg': '0 8px 16px 0 rgba(0, 0, 0, 0.1), 0 12px 24px -4px rgba(0, 0, 0, 0.12)',
        'premium-xl': '0 16px 32px 0 rgba(0, 0, 0, 0.12), 0 24px 48px -8px rgba(0, 0, 0, 0.15)',
        'premium-2xl': '0 24px 48px 0 rgba(0, 0, 0, 0.15), 0 32px 64px -12px rgba(0, 0, 0.18)',
        // Soft shadows for light themes
        'soft-xs': '0 1px 2px 0 rgba(0, 0, 0, 0.02), 0 1px 3px 0 rgba(0, 0, 0, 0.03)',
        'soft-sm': '0 2px 4px 0 rgba(0, 0, 0, 0.03), 0 4px 6px -1px rgba(0, 0, 0, 0.04)',
        'soft-md': '0 4px 8px 0 rgba(0, 0, 0, 0.04), 0 6px 12px -2px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 8px 16px 0 rgba(0, 0, 0, 0.05), 0 12px 24px -4px rgba(0, 0, 0, 0.06)',
        'soft-xl': '0 16px 32px 0 rgba(0, 0, 0, 0.06), 0 24px 48px -8px rgba(0, 0, 0, 0.08)',
        // Elevated shadows for dark themes
        'elevated-xs': '0 1px 2px 0 rgba(0, 0, 0, 0.15), 0 1px 3px 0 rgba(0, 0, 0, 0.12)',
        'elevated-sm': '0 2px 4px 0 rgba(0, 0.18), 0 4px 6px -1px rgba(0, 0, 0, 0.15)',
        'elevated-md': '0 4px 8px 0 rgba(0, 0, 0.2), 0 6px 12px -2px rgba(0, 0, 0, 0.18)',
        'elevated-lg': '0 8px 16px 0 rgba(0, 0, 0, 0.22), 0 12px 24px -4px rgba(0, 0, 0, 0.2)',
        'elevated-xl': '0 16px 32px 0 rgba(0, 0, 0, 0.25), 0 24px 48px -8px rgba(0, 0, 0, 0.22)',
        // Colored shadows using theme variables
        'theme-xs': '0 1px 2px 0 var(--theme-accent), 0 1px 3px 0 var(--theme-accent)',
        'theme-sm': '0 2px 4px 0 var(--theme-accent), 0 4px 6px -1px var(--theme-accent)',
        'theme-md': '0 4px 8px 0 var(--theme-accent), 0 6px 12px -2px var(--theme-accent)',
        'theme-lg': '0 8px 16px 0 var(--theme-accent), 0 12px 24px -4px var(--theme-accent)',
        'theme-xl': '0 16px 32px 0 var(--theme-accent), 0 24px 48px -8px var(--theme-accent)',
        // Use new shadow variables from OKLCH theme
        'shadow-2xs': 'var(--shadow-2xs)',
        'shadow-xs': 'var(--shadow-xs)',
        'shadow-sm': 'var(--shadow-sm)',
        'shadow': 'var(--shadow)',
        'shadow-md': 'var(--shadow-md)',
        'shadow-lg': 'var(--shadow-lg)',
        'shadow-xl': 'var(--shadow-xl)',
        'shadow-2xl': 'var(--shadow-2xl)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        },
        'fade-in': {
          from: {
            opacity: '0',
            transform: 'translateY(10px)'
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        'fade-out': {
          from: {
            opacity: '1',
            transform: 'translateY(0)'
          },
          to: {
            opacity: '0',
            transform: 'translateY(10px)'
          }
        },
        'bounce-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.3)'
          },
          '50%': {
            opacity: '1',
            transform: 'scale(1.05)'
          },
          '70%': {
            transform: 'scale(0.9)'
          },
          '100%': {
            transform: 'scale(1)'
          }
        },
        'pulse-glow': {
          '0%': {
            boxShadow: '0 0 5px var(--theme-accent)'
          },
          '50%': {
            boxShadow: '0 20px var(--theme-accent)'
          },
          '100%': {
            boxShadow: '0 0 5px var(--theme-accent)'
          }
        },
        'shake': {
          '0%, 10%': {
            transform: 'translateX(0)'
          },
          '25%': {
            transform: 'translateX(-5px)'
          },
          '75%': {
            transform: 'translateX(5px)'
          }
        },
        'success-celebration': {
          '0%': {
            transform: 'scale(1)',
            boxShadow: '0 0 var(--theme-progress)'
          },
          '50%': {
            transform: 'scale(1.05)',
            boxShadow: '0 0 10px var(--theme-progress)'
          },
          '100%': {
            transform: 'scale(1)',
            boxShadow: '0 0 0 20px transparent'
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.3s ease-in-out',
        'fade-out': 'fade-out 0.3s ease-in-out',
        'bounce-in': 'bounce-in 0.6s ease-out',
        'pulse-glow': 'pulse-glow 2s infinite',
        'shake': 'shake 0.5s ease-in-out',
        'success-celebration': 'success-celebration 0.8s ease-out'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
