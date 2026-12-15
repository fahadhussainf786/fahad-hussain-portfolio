// PostCSS is a tool that processes our CSS file.
// Tailwind CSS needs PostCSS to turn Tailwind classes into real CSS.
module.exports = {
  // "plugins" is the list of tools PostCSS should run, in order.
  plugins: {
    // This line turns on Tailwind CSS processing.
    tailwindcss: {},
    // This line adds browser prefixes automatically when needed.
    // Example: it may add "-webkit-" for older browsers. We write nothing extra.
    autoprefixer: {},
  },
};
