// Tailwind runs through PostCSS so both Webpack (used for production builds,
// e.g. on Hostinger, whose servers can't run Turbopack) and Turbopack (dev) work.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
