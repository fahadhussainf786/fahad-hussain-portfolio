// This file is the Tailwind CSS settings file.
// Tailwind reads it to know where our classes are and what colors/fonts to add.

/** @type {import('tailwindcss').Config} */
// The line above only helps the code editor with suggestions. It does nothing at runtime.
module.exports = {
  // "content" tells Tailwind which files to scan for class names.
  // If a class is not found in these files, Tailwind will not create its CSS.
  content: [
    // Scan every .js file inside the app folder.
    "./app/**/*.js",
  ],
  // "theme" is where we add our own design values.
  theme: {
    // "extend" means ADD to Tailwind defaults, do not replace them.
    extend: {
      // Our custom colors. Use them like: bg-navy, text-navy, bg-accent.
      colors: {
        // Deep navy: used for headings, dark sections, and buttons.
        navy: "#0f1e3d",
        // Blue accent: used for small highlights and links.
        accent: "#2563eb",
        // Soft light background for alternate sections.
        soft: "#f4f6fb",
      },
      // Our custom font family. Use it like: font-sans (this becomes the default below).
      fontFamily: {
        // System fonts: fast, no download needed, looks clean on every device.
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        // Serif font: used only for big elegant headings.
        serif: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  // "plugins" would add extra Tailwind features. We need none, so it stays empty.
  plugins: [],
};
