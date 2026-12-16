// This file makes the share-preview image (the picture LinkedIn and
// WhatsApp show when someone shares our portfolio link).
// Next.js finds this file automatically because of its name:
// "opengraph-image.js" inside the app folder.
// It draws the image with code, so we do not need a PNG file in GitHub.

// ImageResponse is a Next.js helper that turns JSX into a PNG image.
import { ImageResponse } from "next/og";

// "alt" is the image description for screen readers and search engines.
export const alt = "Fahad Hussain — Software Engineer | Full-Stack Developer";
// "size" is the standard share-preview size: 1200 wide, 630 tall.
export const size = { width: 1200, height: 630 };
// "contentType" tells browsers: this file is a PNG image.
export const contentType = "image/png";

// This function runs when a site asks for our preview image.
// It returns the image. Next.js serves it at /opengraph-image.
export default function OpenGraphImage() {
  // "return" gives back the finished image.
  return new ImageResponse(
    (
      // Outer box: full image size, white background, padding inside.
      // display flex + column = stack the text lines top to bottom.
      // justifyContent center = keep the text in the vertical middle.
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Small blue line above the name. */}
        <div style={{ fontSize: 28, color: "#2563eb", marginBottom: 24 }}>
          React · Next.js · Node.js · Python · FastAPI
        </div>
        {/* Big name, deep navy like the website headings. */}
        <div style={{ fontSize: 84, fontWeight: 700, color: "#0f2040" }}>
          Fahad Hussain
        </div>
        {/* Job title under the name. */}
        <div style={{ fontSize: 44, color: "#0f2040", marginTop: 16 }}>
          Software Engineer | Full-Stack Developer
        </div>
        {/* One proof line: real production result from the portfolio. */}
        <div style={{ fontSize: 30, color: "#475569", marginTop: 32 }}>
          Production AI/RAG with 10,000+ FAISS vectors · Answers in under 1 second
        </div>
      </div>
    ),
    // Second argument: the image size defined above.
    { ...size }
  );
}
