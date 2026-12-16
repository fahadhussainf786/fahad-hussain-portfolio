// This file is the root layout. Next.js wraps every page inside it.
// Think of it as the outer frame: html tag, body tag, page title.
// Our website has only one page (app/page.js), so this stays very simple.

// Import the global CSS file so Tailwind styles work on every page.
import "./globals.css";

// Real fonts like the reference: Inter = clean grotesque sans,
// Playfair Display italic = high-contrast Didone-like serif accent.
// next/font downloads + self-hosts them at build time (fast, no layout shift).
import { Inter, Playfair_Display } from "next/font/google";

// Inter: regular + medium weights, exposed as CSS variable --font-sans.
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "800"], variable: "--font-sans", display: "swap" });
// Playfair: italic only (accent words), variable --font-serif.
const playfair = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"], variable: "--font-serif", display: "swap" });

// "metadata" sets the browser tab title and the search-engine description.
// Next.js reads this exported object automatically. We never call it ourselves.
export const metadata = {
  // metadataBase is the live website address. Next.js uses it to build
  // full links for the share-preview image below.
  metadataBase: new URL("https://fahad-hussain-xi.vercel.app"),
  // This text shows in the browser tab and in Google search results.
  title: "Fahad Hussain — Software Engineer | Full-Stack Developer",
  // This short summary can show under the title in search results.
  description:
    "Software Engineer building web applications end to end with React, Next.js, Node.js, Python and FastAPI.",
  // openGraph controls the preview card when the link is shared on
  // LinkedIn, WhatsApp, or similar apps.
  openGraph: {
    // Card title shown in the preview.
    title: "Fahad Hussain — Software Engineer | Full-Stack Developer",
    // Card summary shown under the title.
    description:
      "React, Next.js, Node.js, Python and FastAPI. Production AI/RAG with 10,000+ FAISS vectors.",
    // The live portfolio address.
    url: "https://fahad-hussain-xi.vercel.app",
    // Website name shown in the preview.
    siteName: "Fahad Hussain — Portfolio",
    // Preview image: made by app/opengraph-image.js (1200 x 630 pixels).
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fahad Hussain — Software Engineer | Full-Stack Developer" }],
    // This is a normal website page, not an article or video.
    type: "website",
  },
  // twitter controls the same preview card on X (Twitter).
  twitter: {
    // "summary_large_image" means: show the big preview image.
    card: "summary_large_image",
    // Card title, same as above.
    title: "Fahad Hussain — Software Engineer | Full-Stack Developer",
    // Card summary, same as above.
    description:
      "React, Next.js, Node.js, Python and FastAPI. Production AI/RAG with 10,000+ FAISS vectors.",
    // Same preview image, made by app/opengraph-image.js.
    images: ["/opengraph-image"],
  },
};

// RootLayout is a React component. Next.js calls it for every page.
// "{ children }" means: the page content is passed in as a prop named children.
export default function RootLayout({ children }) {
  // "return" gives back the JSX (HTML-like code) to show in the browser.
  return (
    // <html> is the top tag of every web page. lang="en" means English.
    <html lang="en">
      {/* <body> holds everything visible on the page. */}
      {/* bg-[#050505] = near-black background. text-neutral-200 = off-white text. */}
      {/* font-sans = our system font from tailwind.config.js. */}
      {/* antialiased = makes text look smoother on screen. */}
      <body className={inter.variable + " " + playfair.variable + " bg-[#050505] font-sans text-neutral-200 antialiased"}>
        {/* {children} inserts the actual page (app/page.js) here. */}
        {children}
      </body>
    </html>
  );
}
