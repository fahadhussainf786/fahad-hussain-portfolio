// This file is the root layout. Next.js wraps every page inside it.
// Think of it as the outer frame: html tag, body tag, page title.
// Our website has only one page (app/page.js), so this stays very simple.

// Import the global CSS file so Tailwind styles work on every page.
import "./globals.css";

// "metadata" sets the browser tab title and the search-engine description.
// Next.js reads this exported object automatically. We never call it ourselves.
export const metadata = {
  // This text shows in the browser tab and in Google search results.
  title: "Fahad Hussain — Software Engineer | Full-Stack Developer",
  // This short summary can show under the title in search results.
  description:
    "Software Engineer building web applications end to end with React, Next.js, Node.js, Python and FastAPI.",
};

// RootLayout is a React component. Next.js calls it for every page.
// "{ children }" means: the page content is passed in as a prop named children.
export default function RootLayout({ children }) {
  // "return" gives back the JSX (HTML-like code) to show in the browser.
  return (
    // <html> is the top tag of every web page. lang="en" means English.
    <html lang="en">
      {/* <body> holds everything visible on the page. */}
      {/* bg-white = white background. text-slate-800 = dark grey text. */}
      {/* font-sans = our system font from tailwind.config.js. */}
      {/* antialiased = makes text look smoother on screen. */}
      <body className="bg-white font-sans text-slate-800 antialiased">
        {/* {children} inserts the actual page (app/page.js) here. */}
        {children}
      </body>
    </html>
  );
}
