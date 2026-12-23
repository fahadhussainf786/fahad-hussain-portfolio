// ============================================================
// Fahad Hussain — Immersive Portfolio (Next.js + Tailwind + GSAP)
// ============================================================
// ONE file: data at the top, design below, animations in useEffect.
// Dark editorial style: near-black, off-white, one red accent.
// PERFORMANCE RULES (so it never lags):
// - Animations move ONLY transform + opacity (GPU-friendly).
// - No WebGL, no scrubbed blur. One low-res aurora canvas, paused off-screen.
// - Native scrolling (no smooth-scroll library fighting the device).
// - Content is visible without JavaScript; GSAP only adds motion.
// - Reduced-motion setting disables pins and the preloader.
// ============================================================

// "use client" = this page runs in the browser (we use state + GSAP).
"use client";

// useState remembers changing values. useEffect runs after page shows.
// useRef remembers a DOM element (used for the cursor pill).
import { useEffect, useRef, useState } from "react";
import { worksphereImage } from "./worksphere-image";

// GSAP animation library + its ScrollTrigger plugin (scroll animations).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ------------------------------------------------------------
// DATA: edit your content here. Design code is further down.
// ------------------------------------------------------------

// Basic profile information.
const profile = {
  name: "Fahad Hussain",
  title: "Software Engineer | Full-Stack Developer",
  skillsLine: "React · Next.js · Node.js · Python · FastAPI",
  photo: "https://avatars.githubusercontent.com/u/47312826?v=4",
  email: "fahadhussainfh07@gmail.com",
  github: "https://github.com/fahadhussainf786",
  linkedin: "https://www.linkedin.com/in/fahad-hussain-5a6669170",
};

// About statement, word by word (for the scroll reveal effect).
// accent: true = that word is shown in italic serif (the mixed-type look).
const statementWords = [
  { text: "I" }, { text: "build" }, { text: "complete", accent: true },
  { text: "web" }, { text: "products" }, { text: "—" }, { text: "from" },
  { text: "the" }, { text: "first", accent: true }, { text: "screen" },
  { text: "users" }, { text: "see" }, { text: "to" }, { text: "the" },
  { text: "APIs", accent: true }, { text: "and" }, { text: "database" },
  { text: "behind" }, { text: "it" }, { text: "—" }, { text: "and" },
  { text: "ship", accent: true }, { text: "them" }, { text: "to" },
  { text: "production." },
];

// "What I bring to a team" list.
const strengths = [
  { title: "End-to-end ownership", text: "Interface, APIs, database, and deployment-ready code — one developer, whole feature." },
  { title: "Production AI / RAG", text: "Chunking, embeddings, vector search, and LLM pipelines that run in production, not just demos." },
  { title: "Secure APIs", text: "REST design with JWT authentication and role-based access control (RBAC)." },
  { title: "Solid data layer", text: "PostgreSQL, MongoDB, and Supabase — modelled for the product, not just the prototype." },
];

// Skills accordion categories — same groups/order as the CV.
const techGroups = [
  { title: "Frontend", skills: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"] },
  { title: "Databases", skills: ["PostgreSQL", "MongoDB", "Supabase", "SQL"] },
  { title: "AI", skills: ["LangChain", "RAG pipelines", "FAISS", "LLM integration", "Embeddings", "Semantic search"] },
  { title: "Tools & Auth", skills: ["Git", "GitHub", "GitHub Actions", "Postman", "JWT", "RBAC", "Railway", "Vercel"] },
];

// Work experience, newest first — roles, dates and bullets
// match the fixed CV exactly (CV wording wins).
const jobs = [
  {
    when: "Jun 2026 — Present",
    role: "Independent Full-Stack Developer",
    where: "Self-employed",
    panel: "from-[#2a0505] via-[#16060a] to-black",
    points: [
      "Building full-stack and AI web applications with React, Next.js, Node.js, and FastAPI, including a live deployed portfolio.",
      "Focused on secure APIs, reliable databases, and fast, clean interfaces companies can ship and maintain.",
    ],
  },
  {
    when: "Nov 2025 — May 2026",
    role: "Full-Stack Developer",
    where: "Mehdi Technologies, Islamabad",
    panel: "from-[#2a0505] via-[#16060a] to-black",
    points: [
      "Developed and maintained 5+ web applications using React, Next.js, Node.js, Express.js, and FastAPI as the sole full-stack developer.",
      "Managed cloud hosting and production deployments on Railway, automating build and release workflows with GitHub Actions CI/CD.",
      "Owned project delivery end to end, gathering requirements and managing direct client communication through release and support.",
    ],
  },
  {
    when: "Dec 2023 — May 2024",
    role: "Software Developer Intern",
    where: "Code Alpha, Remote",
    panel: "from-[#07131a] via-[#050a12] to-black",
    points: [
      "Built projects with HTML, CSS, JavaScript, React, Python, and PostgreSQL, applying clean code principles, reusable components, and software development best practices.",
      "Collaborated with a remote team using Git and GitHub, participating in code reviews, debugging issues, and refining features based on feedback.",
    ],
  },
  {
    when: "Mar 2022 — Jun 2023",
    role: "Independent Full-Stack Developer",
    where: "Freelance",
    panel: "from-[#12071f] via-[#0a0614] to-black",
    points: [
      "Built web applications for a few clients and independent projects using React frontends, FastAPI backends, JWT-secured REST APIs, and SQL/MongoDB databases.",
      "Delivered complete applications with clean code structure and reusable components, giving small clients a working product without hiring a full team.",
    ],
  },
];

// Projects — same order, names and tech as the fixed CV.
// panel = preview background classes. No years / category labels (user request).
const projects = [
  {
    title: "RAG AI Document Chatbot",
    detailUrl: "/projects/rag-ai-document-chatbot",
    desc: "Private document Q&A over PDFs and text files using semantic chunking, embeddings, and top-K similarity search; about 85% answer relevance in internal tests.",
    details: "10,000+ FAISS vectors, about 65% less manual search, answers in under 1 second — in production at Mehdi Technologies.",
    tech: "Python · React · FastAPI · LangChain · FAISS",
    url: "https://github.com/fahadhussainf786/Fullstack-Rag-AI-chatbot",
    linkLabel: "View on GitHub ↗",
    panel: "from-[#1a0505] via-[#12060a] to-black",
  },
  {
    title: "Multi-Portal Blogs & Jobs Dashboard",
    detailUrl: "/projects/multi-portal-dashboard",
    desc: "Role-based admin dashboard with CRUD across blogs, jobs, applicants, and content, with input validation and optimized SQL queries.",
    details: "20+ REST endpoints secured with JWT authentication and role-based access, consolidating admin operations into one system.",
    tech: "React · FastAPI · PostgreSQL · Supabase · JWT/RBAC",
    url: "https://github.com/fahadhussainf786",
    linkLabel: "GitHub profile ↗",
    panel: "from-[#07131a] via-[#050a12] to-black",
  },
  {
    title: "WorkSphere — Visual Team Project Management Platform",
    detailUrl: "/projects/worksphere",
    desc: "Team workspace platform for organising workspaces, projects, and assigned tasks with visual progress tracking.",
    details: "Teams create workspaces, break work into tasks, and track progress in one shared place.",
    tech: "Next.js · Laravel · MySQL · Tailwind CSS",
    url: "/projects/worksphere",
    liveUrl: "https://worksphere-ruddy-three.vercel.app",
    linkLabel: "Explore live project ↗",
    image: worksphereImage,
    panel: "from-[#12071f] via-[#0a0614] to-black",
  },
  {
    title: "Shopify Store Scraper",
    detailUrl: "/projects/shopify-store-scraper",
    desc: "Automated extraction of product catalogs, variants, and third-party app data into Supabase, with CSV export for competitor research.",
    details: "Turns messy storefront pages into clean, structured product data other tools can use.",
    tech: "Python · FastAPI · Supabase",
    url: "https://github.com/fahadhussainf786/Shopify-store-scraper-webapp",
    linkLabel: "View on GitHub ↗",
    panel: "from-[#06150c] via-[#050f09] to-black",
  },
  {
    title: "Maxfit Fitness Application Backend",
    detailUrl: "/projects/maxfit-backend",
    desc: "REST API backend for a fitness platform modelling dynamic health data for 10+ metric types in MongoDB, with SQL reporting queries.",
    details: "Backend/API project: dynamic health-data models in MongoDB with SQL reporting on top.",
    tech: "Python · FastAPI · MongoDB · SQL",
    url: "https://github.com/fahadhussainf786/Maxfit-ai-application-backend",
    linkLabel: "View on GitHub ↗",
    panel: "from-[#171106] via-[#100a05] to-black",
  },
];



// Gallery image cards: 5 projects + 3 visual variants = 8 cards.
// Cards are pure visuals (gradient + mock-UI shapes, NO text on them).
// label is only for screen readers / link names, never shown.
const galleryPanels = [
  ...projects.map((item) => ({ label: item.title, url: item.url, panel: item.panel, image: item.image })),
  { label: "Secure APIs visual", url: "#skills", panel: "from-[#0a2a3a] via-[#07131a] to-black" },
  { label: "Production AI visual", url: "#skills", panel: "from-[#3a0a0a] via-[#1a0505] to-black" },
  { label: "Delivery visual", url: "#experience", panel: "from-[#241040] via-[#12071f] to-black" },
];

// Small shared class strings (keeps JSX below shorter and consistent).
const microLabel = "text-[11px] font-semibold uppercase tracking-[0.22em]";
const hairline = "border-white/[0.14]";

// RollLink: link text rolls up letter by letter on hover (CSS only).
// We render the word twice stacked; hover slides the stack up.
function RollLink({ href, text, className = "", external = false }) {
  // Split the word into single letters.
  const letters = text.split("");
  return (
    // group = hovering this link triggers the letter animation inside.
    <a
      href={href}
      // Open external links in a new tab, safely.
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={"group inline-flex overflow-hidden leading-none " + className}
    >
      {/* Screen readers read this plain copy once. */}
      <span className="sr-only">{text}</span>
      {/* Visible letters, hidden from screen readers (aria-hidden). */}
      <span aria-hidden="true" className="flex">
        {letters.map((letter, i) => (
          // Each letter column: two copies stacked, slide up on hover.
          // transitionDelay grows per letter = the stagger/roll effect.
          <span key={i} className="relative block overflow-hidden">
            <span
              className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
              style={{ transitionDelay: i * 18 + "ms" }}
            >
              {/* Top copy (visible first). Space becomes a normal space width. */}
              <span className="block">{letter === " " ? "\u00A0" : letter}</span>
              {/* Bottom copy (rolls into view on hover). */}
              <span className="absolute left-0 top-full block">{letter === " " ? "\u00A0" : letter}</span>
            </span>
          </span>
        ))}
      </span>
    </a>
  );
}


// Chars: splits a word into letter spans for stagger/masked-rise animation.
function Chars({ text, className = "" }) {
  return text.split("").map((letter, i) => (
    <span key={i} className={"inline-block " + className}>{letter}</span>
  ));
}

// SectionHeading: micro label with red index + huge mixed-type title.
// titleSans = sans part, titleSerif = italic serif part.
function SectionHeading({ index, label, titleSans, titleSerif }) {
  return (
    <div>
      {/* Micro label row: red (index) + grey label. */}
      <p data-reveal className={microLabel + " text-neutral-500"}>
        <span className="text-[#E30613]">({index})</span>&nbsp;&nbsp;{label}
      </p>
      {/* Huge title: sans word + italic serif word, tight tracking. */}
      <h2 data-reveal className="mt-5 text-[13vw] font-medium leading-[0.95] tracking-[-0.03em] text-neutral-100 sm:text-7xl lg:text-8xl">
        {titleSans} <span className="font-serif italic font-normal tracking-normal">{titleSerif}</span>
      </h2>
    </div>
  );
}

// ------------------------------------------------------------
// PAGE COMPONENT
// ------------------------------------------------------------
export default function Home() {
  // activeProject = which project preview is showing (0 = first).
  const [activeProject, setActiveProject] = useState(0);
  // openSkill = which accordion category is open (0 = Frontend).
  const [openSkill, setOpenSkill] = useState(0);
  // copied = "Copied" feedback on the copy-email button.
  const [copied, setCopied] = useState(false);
  // rail = right sidebar state: visible?, active section index,
  // fill amount (0-1) per segment, and label playhead position %.
  const [rail, setRail] = useState({ visible: false, active: 0, fills: [0, 0, 0, 0, 0], playhead: 0 });
  // navHidden = top nav fades out during hero + gallery pins.
  const [navHidden, setNavHidden] = useState(false);
  // atTop = true only at very top, hero bottom links show then.
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40); // Top check.
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // cursorRef = the VIEW PROJECT pill that follows the mouse.
  const cursorRef = useRef(null);
  // previewRef = the project preview panel (mouse area).
  const previewRef = useRef(null);
  // quickTo functions for smooth cursor following (set in useEffect).
  const cursorMove = useRef(null);
  // auroraRef = hero red aurora canvas element.
  const auroraRef = useRef(null);

  // The project object currently shown in the preview.
  const project = projects[activeProject];

  // ----------------------------------------------------------
  // ALL GSAP ANIMATIONS (run once after page appears)
  // ----------------------------------------------------------
  useEffect(() => {
    // If the visitor asked their device for less motion, skip everything.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Tell GSAP to use the ScrollTrigger plugin.
    gsap.registerPlugin(ScrollTrigger);

    // matchMedia lets us use different animation on desktop vs phone.
    const mm = gsap.matchMedia();

    // gsap.context collects animations so cleanup can undo them all.
    const ctx = gsap.context(() => {
      // ---- PRELOADER MORPH + HERO INTRO (~2s total) ----
      // Hero letters start hidden below their mask (JS-set, no-JS safe).
      gsap.set(".hero-char", { yPercent: 115 });
      gsap.set(".hero-corner", { opacity: 0, y: 18 });
      // One timeline: preloader name rises, spreads to the edges,
      // curtain wipes, then hero letters rise into place.
      const intro = gsap.timeline();
      // Preloader letters masked-rise with stagger.
      intro.from(".pre-char", { yPercent: 115, duration: 0.7, ease: "power3.out", stagger: 0.035 }, 0);
      // Small lockup words travel apart + grow (morph toward hero lockup).
      intro.to(".pre-word-left", { x: "-24vw", scale: 1.8, duration: 0.8, ease: "power3.inOut" }, 0.75);
      intro.to(".pre-word-right", { x: "24vw", scale: 1.8, duration: 0.8, ease: "power3.inOut" }, 0.75);
      // Curtain wipes up (clip-path), revealing the red aurora hero.
      intro.to(".preloader", { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "power4.inOut" }, 1.05);
      intro.set(".preloader", { display: "none" });
      // Hero letters masked-rise, left word then serif word.
      intro.to(".hero-char", { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.04 }, 1.25);
      // Corner manifesto + bottom bar fade in last.
      intro.to(".hero-corner", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 }, 1.55);

      // ---- PINNED HERO SCRUB (desktop only) ----
      // mm.add runs this only on screens 768px and wider.
      mm.add("(min-width: 768px)", () => {
        // The final hero line starts hidden (set by JS, so no-JS still shows it).
        gsap.set(".hero-final-line", { opacity: 0, y: 30 });
        // Timeline tied to scroll (scrub = animation follows scrollbar).
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".hero-section", // Watch the hero section.
            start: "top top",         // Start when hero top hits screen top.
            end: "+=150%",            // Long pin like reference (250-300vh).
            scrub: true,              // Direct scrub so scroll-up fully reverses.
            pin: true,                // Pin hero in place while scrubbing.
            anticipatePin: 1,         // Avoids a small jump when pin starts.
            // Scroll back to top: bottom links bar shows again.
            onLeaveBack: () => {
              gsap.set(".hero-corner", { opacity: 1, y: 0 }); // Bar + intro back.
              gsap.set(".hero-word-left, .hero-word-right", { xPercent: 0, scale: 1, opacity: 1 });
              gsap.set(".hero-center", { opacity: 0 }); // Hide centre panel at top.
            },
          },
        });
        // Corner text + bottom bar fade away first.
        tl.to(".hero-corner", { opacity: 0, y: -20, duration: 0.25, ease: "none" }, 0);
        // Name words split apart and grow, cropping at screen edges.
        tl.to(".hero-word-left", { xPercent: -72, scale: 1.25, opacity: 0.6, duration: 1, ease: "none" }, 0);
        tl.to(".hero-word-right", { xPercent: 72, scale: 1.25, opacity: 0.6, duration: 1, ease: "none" }, 0);
        // NO photo in hero (user request): center gap reveals a
        // statement panel + red curve as the name splits apart.
        tl.fromTo(".hero-center",
          { opacity: 0, scale: 0.82, xPercent: -50, yPercent: -50 },
          { opacity: 1, scale: 1, xPercent: -50, yPercent: -50, duration: 0.55, ease: "none" }, 0.3);
        // Aurora calms down as the statement takes over.
        tl.to(".hero-aurora", { opacity: 0.35, duration: 1, ease: "none" }, 0);
        // Final italic line fades in inside the center panel.
        tl.to(".hero-final-line", { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 0.65);
      });

      // ---- HERO ON PHONE: no pin (keeps touch scroll fast) ----
      mm.add("(max-width: 767px)", () => {
        // Center statement simply fades in on scroll (no photo).
        gsap.set(".hero-center", { xPercent: -50, yPercent: -50, opacity: 0 });
        gsap.to(".hero-center", {
          opacity: 1, xPercent: -50, yPercent: -50, ease: "none",
          scrollTrigger: { trigger: ".hero-section", start: "top top", end: "60% top", scrub: 0.6 },
        });
        gsap.set(".hero-final-line", { opacity: 1 });
      });

      // ---- ABOUT STATEMENT: word-by-word scrub reveal ----
      // Each word starts faint (JS-set) and brightens as you scroll.
      gsap.fromTo(".statement-word",
        { opacity: 0.15, y: 8 },
        {
          opacity: 1, y: 0, ease: "none", stagger: 0.06,
          scrollTrigger: {
            trigger: ".statement", start: "top 80%", end: "bottom 45%",
            scrub: 0.6,
          },
        });

      // ---- PROJECTS RED RIBBON: thick wavy band behind the list ----
      // It drifts up and exits the top before the gallery pin starts.
      gsap.fromTo(".projects-ribbon",
        { yPercent: 12 },
        {
          yPercent: -55, ease: "none",
          scrollTrigger: {
            trigger: "#projects", start: "top bottom", end: "bottom top",
            scrub: 0.6,
          },
        });

      // ---- TEXT REVEAL EVERYWHERE (reversible, like About) ----
      // Every element with data-reveal: split its text into word
      // spans, then scrub opacity .12->1 + y 8->0 word by word.
      // Scrub = tied to scrollbar, so scrolling UP dims words
      // again automatically. Transform/opacity only = no lag.
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        // Collect text nodes first (splitting changes the DOM).
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) {
          if (walker.currentNode.textContent.trim()) textNodes.push(walker.currentNode);
        }
        const words = [];
        textNodes.forEach((node) => {
          const fragment = document.createDocumentFragment();
          // Keep spaces as plain text between word spans.
          node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.appendChild(document.createTextNode(" "));
            } else {
              const span = document.createElement("span");
              span.className = "reveal-word inline-block";
              span.textContent = part;
              fragment.appendChild(span);
              words.push(span);
            }
          });
          node.parentNode.replaceChild(fragment, node);
        });
        if (!words.length) return;
        gsap.fromTo(words,
          { opacity: 0.12, y: 8 },
          {
            opacity: 1, y: 0, duration: 1, ease: "none",
            stagger: { amount: 0.7 },
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              // Finish shortly after the block enters view.
              end: "top 58%",
              scrub: 0.5,
            },
          });
      });

      // ---- ABOUT PORTRAIT: slight parallax, no hover effect ----
      gsap.fromTo(".about-portrait img",
        { yPercent: -6 },
        { yPercent: 6, ease: "none",
          scrollTrigger: { trigger: ".about-portrait", start: "top bottom", end: "bottom top", scrub: 0.6 } });

      // ---- PROJECT LIST: scrolling sets the active preview ----
      gsap.utils.toArray(".project-row").forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          // Centre band: row active while it crosses screen middle,
          // same moment its title turns white (reference timing).
          start: "top 58%",
          end: "bottom 42%",
          // onToggle fires both directions: scroll down AND up,
          // so title + preview + counter always show same project.
          onToggle: (self) => { if (self.isActive) setActiveProject(index); },
        });
      });

      // Experience row text uses data-reveal above (reversible).



      // ---- GALLERY: ELLIPTICAL ORBIT (like reference) ----
      // 8 landscape image cards travel on a wide ellipse around the
      // centre text. We compute each card position from its angle:
      //   x = cos(angle) * radiusX,  y = sin(angle) * radiusY
      // Front (bottom) cards are big, back (top) cards ~0.4x, side
      // cards squash into thin slivers (scaleX) and back cards mirror.
      // Scroll down: angle decreases, so the front card moves right
      // and up the right side. Scroll up: exact reverse (scrub).
      // One full 360deg turn over the pin. Transform/opacity only.
      const orbitCards = gsap.utils.toArray(".orbit-card");
      // renderOrbit(progress): place every card for this progress.
      function renderOrbit(progress) {
        // Ellipse radii: wide, shallow, fits inside the screen.
        const radiusX = Math.min(window.innerWidth * 0.36, 540);
        const radiusY = radiusX * 0.5;
        // Tilt the whole ellipse major axis by about -14 degrees.
        const tilt = -14 * Math.PI / 180;
        orbitCards.forEach((card, index) => {
          // Start angle: cards spread evenly, first card at front.
          // Progress turns the ring one full circle (360deg).
          const angle = (90 + index * 45 - progress * 360) * Math.PI / 180;
          const sin = Math.sin(angle); // 1 = front/bottom, -1 = back/top
          const cos = Math.cos(angle); // 1 = right side, -1 = left side
          // Point on the ellipse, then rotate it by the tilt.
          const ex = cos * radiusX;
          const ey = sin * radiusY;
          const x = ex * Math.cos(tilt) - ey * Math.sin(tilt);
          const y = ex * Math.sin(tilt) + ey * Math.cos(tilt);
          // Depth scale: front 1, back 0.4, sides in between.
          const scale = 0.7 + sin * 0.3;
          // Side cards foreshorten into slivers; back cards mirror.
          const squash = (0.16 + Math.abs(sin) * 0.84) * (sin < -0.15 ? -1 : 1);
          // Slight in-plane lean that changes around the ring.
          const lean = cos * 9;
          gsap.set(card, {
            xPercent: -50, yPercent: -50, x: x, y: y,
            scaleX: scale * squash, scaleY: scale, rotation: lean,
            opacity: 0.55 + (sin + 1) * 0.225,
            zIndex: Math.round(50 + sin * 40),
          });
        });
      }
      function galleryTimeline(end) {
        // Centre words start grey + soft; they sharpen mid-pin.
        gsap.set(".orbit-word", { opacity: 0.25, filter: "blur(4px)" });
        // Progress object GSAP scrubs from 0 to 1; every update
        // re-places the cards on the ellipse (cheap: only 8 cards).
        const state = { progress: 0 };
        renderOrbit(0);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".orbit-section",
            start: "top top",
            end: end, // ~290vh desktop: 1 card step per ~0.36 viewport.
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            // Re-place cards if the window size changes.
            onRefresh: () => renderOrbit(state.progress),
          },
        });
        // The orbit: one full turn, front card right -> up -> back.
        tl.to(state, {
          progress: 1, ease: "none", duration: 1,
          onUpdate: () => renderOrbit(state.progress),
        }, 0);
        // Centre statement reveals word by word at 40-70% of pin.
        tl.to(".orbit-word", {
          opacity: 1, filter: "blur(0px)", ease: "none",
          stagger: 0.025, duration: 0.22,
        }, 0.4);
        // Then the statement fades to grey and out.
        tl.to(".orbit-centre", { opacity: 0, y: -20, ease: "none", duration: 0.12 }, 0.8);
        // Exit: cards disperse (stage grows a little) and fade.
        tl.to(".orbit-stage", { opacity: 0, scale: 1.12, ease: "none", duration: 0.14 }, 0.86);
      }
      // Desktop: 290vh pin. Phone: shorter pin, smaller ellipse.
      mm.add("(min-width: 768px)", () => galleryTimeline("+=290%"));
      mm.add("(max-width: 767px)", () => galleryTimeline("+=200%"));

      // ---- FOOTER NAME: rises slightly as footer appears ----
      gsap.from(".footer-name", {
        yPercent: 24, opacity: 0.4, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-name", start: "top 98%" },
      });
    });

    // Cursor pill: quickTo = smooth follow with a tiny bit of lag (feels premium).
    if (cursorRef.current) {
      // Center the pill on the mouse point.
      gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
      // Store the two mover functions for the mouse handler below.
      cursorMove.current = {
        x: gsap.quickTo(cursorRef.current, "x", { duration: 0.35, ease: "power3.out" }),
        y: gsap.quickTo(cursorRef.current, "y", { duration: 0.35, ease: "power3.out" }),
      };
    }

    // Cleanup on unmount: undo animations + media queries.
    return () => { ctx.revert(); mm.revert(); };
  }, []);

  // ----------------------------------------------------------
  // RIGHT SIDEBAR BAR (segments + travelling section label)
  // ----------------------------------------------------------
  // 5 segments: About / Projects / Gallery / Skills / Contact.
  // White fill grows inside each segment as that section scrolls
  // past screen centre. Only the current label shows, travelling
  // with the fill playhead. Hidden in hero + light Contact sheet.
  useEffect(() => {
    // Section ids in rail order + segment size proportions.
    const ids = ["about", "projects", "motion", "skills", "contact"];
    const sizes = [19, 11, 42, 16, 11];
    const total = sizes.reduce((a, b) => a + b, 0);
    let ticking = false;
    function update() {
      const vh = window.innerHeight;
      const centre = vh * 0.55; // Fill line = just below screen centre.
      const fills = [];
      let active = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el) { fills.push(0); return; }
        // Pinned sections sit inside a .pin-spacer; measure that,
        // so fill keeps growing during the pin (gallery/hero).
        const box = el.closest(".pin-spacer") || el;
        const rect = box.getBoundingClientRect();
        // Fill = how much of the section has passed the centre line.
        const fill = Math.max(0, Math.min(1, (centre - rect.top) / Math.max(1, rect.height)));
        fills.push(fill);
        // Active = last section whose top passed the centre line.
        if (rect.top <= centre) active = i;
      });
      // Playhead % = start of active segment + its fill share.
      let startPct = 0;
      for (let i = 0; i < active; i++) startPct += (sizes[i] / total) * 100;
      const playhead = startPct + fills[active] * (sizes[active] / total) * 100;
      // Visible only on dark sections: after hero, before the
      // light Contact sheet takes over the screen.
      const aboutEl = document.getElementById("about");
      const contactEl = document.getElementById("contact");
      const pastHero = aboutEl && aboutEl.getBoundingClientRect().top < vh * 1.35;
      const contactIn = contactEl && contactEl.getBoundingClientRect().top < vh * 0.6;
      const next = { visible: Boolean(pastHero && !contactIn), active, fills, playhead };
      // Hide top nav while hero or gallery pin fills the screen.
      const heroBox = document.querySelector(".hero-section")?.closest(".pin-spacer");
      const galleryBox = document.getElementById("motion")?.closest(".pin-spacer");
      const pinFills = (box) => box && box.getBoundingClientRect().top <= 2 &&
        box.getBoundingClientRect().bottom >= vh - 2;
      setNavHidden(Boolean(pinFills(heroBox) || pinFills(galleryBox)));
      // Re-render only when something visibly changed (rounded).
      setRail((old) => {
        const key = (r) => [r.visible, r.active, Math.round(r.playhead * 2),
          r.fills.map((f) => Math.round(f * 50)).join(",")].join("|");
        return key(old) === key(next) ? old : next;
      });
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // ----------------------------------------------------------
  // RED AURORA CANVAS (hero background, mouse-velocity stirred)
  // ----------------------------------------------------------
  // Low-resolution canvas (quarter size, CSS stretches it + soft
  // gradients hide pixels) = cheap. 3 red blobs drift on sine
  // waves by themselves. Mouse SPEED (velocity) stirs/stretches
  // them; the stir decays slowly (lerp), so trails relax over
  // seconds. The name itself never moves with the mouse.
  useEffect(() => {
    const canvas = auroraRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;           // animation frame id (to stop later)
    let running = true;    // paused when hero is off-screen
    let stirX = 0, stirY = 0;       // current stir amount (decays)
    let lastX = null, lastY = null; // last mouse position (for velocity)
    // Size canvas at 1/4 resolution, DPR capped at 1 (performance).
    function resize() {
      canvas.width = Math.max(2, Math.floor(window.innerWidth / 4));
      canvas.height = Math.max(2, Math.floor(window.innerHeight / 4));
    }
    resize();
    window.addEventListener("resize", resize);
    // Mouse move: velocity = movement since last event.
    function onMouse(event) {
      if (lastX !== null) {
        // Add velocity to stir (clamped so fast flicks stay smooth).
        stirX += Math.max(-14, Math.min(14, (event.clientX - lastX) * 0.08));
        stirY += Math.max(-10, Math.min(10, (event.clientY - lastY) * 0.08));
      }
      lastX = event.clientX; lastY = event.clientY;
    }
    window.addEventListener("mousemove", onMouse, { passive: true });
    // Pause drawing when hero leaves the screen (saves battery/GPU).
    const observer = new IntersectionObserver(
      (entries) => { running = entries[0].isIntersecting; },
      { threshold: 0.02 }
    );
    observer.observe(canvas);
    // Blob definitions: base position, size, color, drift speed.
    const blobs = [
      { x: 0.28, y: 0.40, r: 0.40, color: "227,6,19", speed: 0.00021, phase: 0 },
      { x: 0.74, y: 0.28, r: 0.34, color: "180,0,32", speed: 0.00016, phase: 2.1 },
      { x: 0.58, y: 0.82, r: 0.38, color: "255,45,45", speed: 0.00026, phase: 4.2 },
    ];
    // Draw one frame. time = milliseconds since page load.
    function draw(time) {
      const w = canvas.width, h = canvas.height;
      // Near-black base.
      ctx2d.fillStyle = "#050505";
      ctx2d.fillRect(0, 0, w, h);
      // Additive blending makes overlapping reds glow like aurora.
      ctx2d.globalCompositeOperation = "lighter";
      blobs.forEach((blob, i) => {
        // Autonomous sine drift (each blob different phase/speed).
        const driftX = Math.sin(time * blob.speed + blob.phase) * w * 0.13;
        const driftY = Math.cos(time * blob.speed * 1.3 + blob.phase) * h * 0.11;
        // Stir offset: blobs react at different strengths (depth).
        const cx = blob.x * w + driftX + stirX * (i + 1) * 0.9;
        const cy = blob.y * h + driftY + stirY * (i + 1) * 0.7;
        // Stretch: stir widens blobs horizontally like smeared light.
        const radius = blob.r * Math.max(w, h) * (1 + Math.min(0.35, Math.abs(stirX) * 0.012));
        const grad = ctx2d.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, "rgba(" + blob.color + ",0.55)");
        grad.addColorStop(0.55, "rgba(" + blob.color + ",0.16)");
        grad.addColorStop(1, "rgba(" + blob.color + ",0)");
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        // Ellipse wider than tall = aurora sheet feel.
        ctx2d.ellipse(cx, cy, radius * 1.25, radius * 0.72, 0.3, 0, Math.PI * 2);
        ctx2d.fill();
      });
      ctx2d.globalCompositeOperation = "source-over";
      // Stir decays toward 0 (lerp) = trails relax over ~seconds.
      stirX *= 0.94; stirY *= 0.94;
    }
    if (reduced) {
      // Reduced motion: one static aurora frame, no loop.
      draw(1200);
    } else {
      // Animation loop, only draws while hero is visible.
      const loop = (time) => { if (running) draw(time); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    // Cleanup listeners/observer/loop on unmount.
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  // Mouse move over the project preview: move the VIEW PROJECT pill.
  function handlePreviewMouse(event) {
    // Only on devices with a real mouse (hover) — skip touch.
    if (!window.matchMedia("(hover: hover)").matches) return;
    // Position relative to the preview panel.
    const rect = previewRef.current.getBoundingClientRect();
    // Send the pill to the mouse point (quickTo smooths it).
    if (cursorMove.current) {
      cursorMove.current.x(event.clientX - rect.left);
      cursorMove.current.y(event.clientY - rect.top);
    }
  }

  // Copy email button.
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  // ============================================================
  // JSX: everything the visitor sees
  // ============================================================
  return (
    <div className="bg-[#050505] text-neutral-200 antialiased selection:bg-[#E30613] selection:text-white">

      {/* ---------- PRELOADER (CSS-only wipe, never blocks content) ---------- */}
      {/* Fixed black layer. CSS animation wipes it up after a short hold. */}
      {/* If JS fails it still wipes (pure CSS). Reduced-motion hides it. */}
      <div className="preloader fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#050505]" aria-hidden="true">
        {/* Small lockup: words spread to edges + grow, morphing into hero. */}
        <p className="flex items-baseline gap-3 whitespace-nowrap text-4xl text-neutral-100">
          <span className="pre-word-left inline-block overflow-hidden pb-1">
            <Chars text="Fahad" className="pre-char" />
          </span>
          <span className="pre-word-right inline-block overflow-hidden pb-1 font-serif italic">
            <Chars text="Hussain" className="pre-char" />
            <span className="pre-char inline-block text-[#E30613]">.</span>
          </span>
        </p>
      </div>

      {/* ---------- TOP BAR ---------- */}
      {/* Fixed, mix-blend-difference keeps it readable over light sections. */}
      <header className={"fixed inset-x-0 top-0 z-50 mix-blend-difference transition-opacity duration-500 " + (navHidden ? "pointer-events-none opacity-0" : "opacity-100")}>
        <div className="flex items-center justify-between px-5 py-5 md:px-10">
          {/* Name mark, roll effect on hover. */}
          <RollLink href="#top" text="Fahad Hussain" className="text-sm font-semibold text-white" />
          {/* Nav links (hidden on phone). */}
          <nav className={"hidden gap-8 text-white md:flex " + microLabel}>
            <RollLink href="#about" text="About" />
            <RollLink href="#projects" text="Projects" />
            <RollLink href="#skills" text="Skills" />
            <RollLink href="#experience" text="Experience" />
          </nav>
          {/* Contact link. */}
          <RollLink href="#contact" text="Contact" className={"text-white " + microLabel} />
        </div>
      </header>

      {/* ---------- RIGHT SIDEBAR BAR (like reference pic) ---------- */}
      {/* Fixed far right: 2px track, 5 segments with 4px gaps. */}
      {/* White fill grows per section; dark grey = not reached yet. */}
      {/* Only current label shows, travelling with the playhead. */}
      {/* Hidden during hero and light Contact section. */}
      <nav
        aria-label="Section progress"
        className={
          "fixed right-3 top-[11.5vh] z-40 hidden h-[77vh] transition-opacity duration-500 md:block lg:right-5 " +
          (rail.visible ? "opacity-100" : "pointer-events-none opacity-0")
        }
      >
        {/* Travelling label: right-aligned, left of the bar. */}
        <span
          className="absolute right-[14px] -translate-y-1/2 whitespace-nowrap text-right text-[13px] font-medium text-white"
          style={{ top: rail.playhead + "%" }}
          aria-hidden="true"
        >
          {["About", "Projects", "Gallery", "Skills", "Contact"][rail.active]}
        </span>
        {/* Segments column: flex-grow = proportion sizes. */}
        <div className="flex h-full w-[2px] flex-col gap-[4px]">
          {[
            { id: "about", label: "About", size: 19 },
            { id: "projects", label: "Projects", size: 11 },
            { id: "motion", label: "Gallery", size: 42 },
            { id: "skills", label: "Skills", size: 16 },
            { id: "contact", label: "Contact", size: 11 },
          ].map((seg, i) => (
            // Clickable segment: smooth-scrolls to its section.
            // Wider invisible hit area (w-5, shifted) = easy to click,
            // visible track stays 2px like the reference picture.
            <button
              key={seg.id}
              aria-label={"Go to " + seg.label}
              onClick={() => document.getElementById(seg.id)?.scrollIntoView({ behavior: "smooth" })}
              className="group relative -ml-[9px] w-5 cursor-pointer"
              style={{ flexGrow: seg.size, flexBasis: 0 }}
            >
              {/* Dark grey unfilled track. */}
              <span className="absolute left-[9px] top-0 h-full w-[2px] bg-neutral-700" aria-hidden="true"></span>
              {/* White fill: height = section progress. */}
              <span
                className="absolute left-[9px] top-0 w-[2px] bg-white"
                style={{ height: rail.fills[i] * 100 + "%" }}
                aria-hidden="true"
              ></span>
            </button>
          ))}
        </div>
      </nav>

      {/* ---------- HERO ---------- */}
      {/* Full-screen red aurora + huge name low on screen, like reference. */}
      {/* Name uses mix-blend-difference: white over red shifts cyan/white. */}
      <section id="top" className="hero-section relative h-screen min-h-[620px] overflow-hidden">
        {/* Aurora canvas: low-res, CSS stretches it full-screen. */}
        <canvas ref={auroraRef} className="hero-aurora absolute inset-0 h-full w-full" aria-hidden="true" />
        {/* Soft dark vignette at bottom so bottom bar stays readable. */}
        <div className="pointer-events-none absolute inset-0 bg-black/45" aria-hidden="true"></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true"></div>

        {/* Top-left manifesto (fades out during pin scrub). */}
        <div style={{ opacity: atTop ? 1 : 0 }} className="absolute left-5 top-24 z-20 text-white mix-blend-difference transition-opacity duration-300 md:left-[3vw]">
          <p className="font-serif text-lg italic text-neutral-200">Software engineer, building complete web products.</p>
        </div>

        {/* NO picture in hero: center statement revealed in word gap. */}
        <div className="hero-center pointer-events-none absolute left-1/2 top-[42%] z-10 w-[88vw] max-w-2xl text-center">
          <p className={microLabel + " text-neutral-400"}>Software Engineer | Full-Stack Developer</p>
          <p className="hero-final-line mt-5 font-serif text-4xl italic leading-tight text-neutral-100 md:text-6xl">
            I build complete web products.
          </p>
          <p className="mx-auto mt-6 max-w-md leading-7 text-neutral-400">
            Frontend interfaces, backend APIs, databases and authentication —
            shipped to production.
          </p>
        </div>
        {/* "+" registration marks. */}
        <span className="absolute left-[6%] top-[18%] z-20 text-white mix-blend-difference" aria-hidden="true">+</span>
        <span className="absolute right-[6%] top-[18%] z-20 text-white mix-blend-difference" aria-hidden="true">+</span>

        {/* MEDIUM NAME: ~11vw so FULL name fits with margins both */}
        {/* sides, no crop/overlap (Fahad Hussain is a long name). */}
        {/* Shared baseline, difference blend over toned-down aurora: */}
        {/* mostly white, cyan only where bright red passes behind. */}
        <h1 className="pointer-events-none absolute inset-x-[6vw] bottom-[16vh] z-20 flex items-baseline justify-between gap-[3vw] whitespace-nowrap text-[clamp(2.6rem,11vw,13rem)] font-medium leading-[0.9] tracking-[-0.035em] text-white mix-blend-difference">
          <span className="hero-word-left inline-block overflow-hidden pb-[0.08em]">
            <Chars text="Fahad" className="hero-char" />
          </span>
          <span className="hero-word-right inline-block overflow-hidden pb-[0.08em] font-serif italic font-normal tracking-[-0.02em]">
            <Chars text="Hussain" className="hero-char" />
            <span className="hero-char inline-block">.</span>
          </span>
        </h1>

        {/* Bottom hairline bar like reference pic: version left, */}
        {/* socials centre with wide gaps, WORK/ABOUT/CONTACT right. */}
        <div style={{ opacity: atTop ? 1 : 0, pointerEvents: atTop ? "auto" : "none" }} className="absolute inset-x-[3vw] bottom-7 z-20 flex transition-opacity duration-300 items-center justify-between gap-4 border-t border-white/40 pt-5 text-[15px] font-bold uppercase text-white mix-blend-difference md:text-[17px]">
          <span aria-hidden="true">→&nbsp;V1.0</span>
          <div className="hidden items-center gap-10 md:flex lg:gap-16">
            <RollLink href={profile.linkedin} text="LinkedIn" external />
            <span className="font-normal text-neutral-500" aria-hidden="true">/</span>
            <RollLink href={profile.github} text="GitHub" external />
          </div>
          <div className="flex items-center gap-6 md:gap-10">
            <RollLink href="#projects" text="Work" />
            <RollLink href="#about" text="About" />
            <RollLink href="#contact" text="Contact" />
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" className="px-5 py-20 md:px-10 md:py-32">
        <h2 data-reveal className="text-6xl font-medium leading-none tracking-[-0.03em] text-neutral-100 md:text-7xl">
          About <span className="font-serif italic font-normal">me</span>
        </h2>
        {/* Statement: clean mixed-type text, word-by-word scrub reveal. */}
        <p className="statement mt-12 max-w-4xl text-[26px] font-medium leading-[1.35] tracking-[-0.01em] text-neutral-100 md:text-[36px]">
          {statementWords.map((word, i) => (
            // Each word is a span so GSAP can brighten them one by one.
            <span
              key={i}
              className={"statement-word inline-block " + (word.accent ? "font-serif italic font-normal" : "")}
            >
              {word.text}&nbsp;
            </span>
          ))}
        </p>
        {/* Quiet proof line (no stat cards, no clutter). */}
        <p data-reveal className="mt-10 border-y border-white/10 py-4 text-sm tracking-wide text-neutral-400">
          <span className="font-semibold text-neutral-100">1.5+</span> years&nbsp;&nbsp;·&nbsp;&nbsp;
          <span className="font-semibold text-neutral-100">7+</span> projects&nbsp;&nbsp;·&nbsp;&nbsp;
          <span className="font-semibold text-neutral-100">20+</span> REST endpoints
        </p>
        {/* Text left, red portrait panel right bleeding off edge. */}
        {/* like reference About. Red/black duotone, no hover effect. */}
        <div className="mt-16 grid items-start gap-14 lg:grid-cols-12">
          <div className="max-w-[640px] space-y-7 text-[20px] leading-[1.7] text-neutral-400 lg:col-span-7">
          <p data-reveal>
            Software Engineer with{" "}
            <strong className="text-neutral-100">1.5+ years building web applications end to end</strong>,
            including full-stack development at Mehdi Technologies and a software
            development internship at Code Alpha. At Mehdi I was the{" "}
            <strong className="text-neutral-100">only full-stack developer</strong>, so every
            product passed through my hands — planning, building, deploying and
            fixing. I help companies ship faster by owning frontend, backend,
            database and deployment across{" "}
            <strong className="text-neutral-100">React and Next.js</strong> interfaces,{" "}
            <strong className="text-neutral-100">Node, Express and FastAPI</strong> backends,
            and <strong className="text-neutral-100">PostgreSQL and MongoDB</strong> databases,
            choosing the tool that fits the problem instead of forcing one stack
            everywhere.
          </p>
          </div>
          {/* Portrait: red rectangle bleeding off the right edge. */}
          <div className="relative lg:col-span-5">
            <a href="#contact" className={microLabel + " mb-5 inline-block text-neutral-500 transition-colors hover:text-white"}>
              Info <span aria-hidden="true">→</span>
            </a>
            {/* Panel: red gradient background, big rounded LEFT corners */}
            {/* like reference. Person stays natural — NO red tint on him. */}
            <div className="about-portrait relative -mr-5 h-[480px] overflow-hidden rounded-l-[90px] bg-gradient-to-l from-[#E10600] to-[#8F000A] md:-mr-10 md:h-[560px] md:rounded-l-[120px] lg:-mr-[calc(2.5rem)]">
              {/* Photo: natural colours only. Removed grayscale + */}
              {/* mix-blend-luminosity + opacity — that pink/red wash */}
              {/* over skin/hair/shirt was the tint problem. */}
              <img src={profile.photo} alt="Portrait of Fahad Hussain" className="h-[112%] w-full scale-110 object-cover contrast-[1.05] saturate-[0.9]" />
              {/* Red only at left edge (rim light feel), face untouched. */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#E10600]/45 via-transparent to-transparent" aria-hidden="true"></div>
              {/* Soft dark fade at bottom only. */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden="true"></div>
            </div>
          </div>
        </div>
        {/* Strengths: one quiet hairline line each, no cards. */}
        <div className="mt-20 max-w-[640px]">
          {strengths.map((item, index) => (
            <p key={index} data-reveal className={"border-t py-4 text-[17px] leading-7 text-neutral-400 " + hairline}>
              <span className="font-semibold text-neutral-100">{item.title}</span>
              {" — "}{item.text}
            </p>
          ))}
        </div>
      </section>

      <div className="relative">
        {/* ---------- PROJECTS ---------- */}
        {/* overflow-x-clip (NOT overflow-hidden): hidden breaks */}
        {/* position:sticky, so preview scrolled away after project 3. */}
        <section id="projects" className="relative z-10 overflow-x-clip px-5 py-20 md:px-10 md:py-32">
          {/* Thick wavy red ribbon behind the list; exits top on scroll. */}
          <svg className="projects-ribbon pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 1440 1600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M -120 260 C 360 60, 760 520, 620 820 C 500 1080, 180 1040, 260 1360 C 320 1580, 760 1560, 1560 1420" fill="none" stroke="#E30613" strokeWidth="105" strokeLinecap="round" opacity="0.92" />
          </svg>
          <div className="relative z-10"><SectionHeading index="02" label="Selected work" titleSans="My" titleSerif="projects" /></div>
          <p data-reveal className="relative z-10 mt-8 max-w-2xl text-lg leading-8 text-neutral-400">
            Real systems, real constraints — production AI, secure multi-portal
            platforms, and complete full-stack builds. Scroll the list; the
            preview follows.
          </p>

          {/* Two columns: list left, sticky preview right. */}
          {/* On phone the preview comes first (order-first) and sticks. */}
          <div className="relative z-10 mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* LEFT: project title list. */}
            <div className="order-2 lg:order-1">
              {projects.map((item, index) => (
                // One row. Clicking also sets the active preview (mobile tap).
                <button
                  key={index}
                  onClick={() => setActiveProject(index)}
                  className={"project-row block w-full border-t py-8 text-left lg:flex lg:min-h-[42vh] lg:flex-col lg:justify-center " + hairline}
                >
                  {/* Small labels: index + kind. */}
                  <span data-reveal className={microLabel + " text-neutral-500"}>
                    <span className="text-[#E30613]">({index + 1})</span>
                  </span>
                  {/* Title: white when active, dark grey when not. */}
                  <span
                    data-reveal
                    className={
                      "mt-3 block text-4xl font-medium leading-tight tracking-[-0.02em] transition-colors duration-500 md:text-5xl " +
                      (index === activeProject ? "text-neutral-100" : "text-neutral-700")
                    }
                  >
                    {item.title}
                  </span>
                  {/* Tech line under title. */}
                  <span data-reveal className="mt-3 block text-sm text-neutral-500">{item.tech}</span>
                </button>
              ))}
              {/* GitHub link after the list. */}
              <p data-reveal className="mt-10 text-neutral-500">
                More code and experiments live on GitHub.{" "}
                <a href={profile.github} target="_blank" rel="noopener" className="font-semibold text-neutral-100 underline decoration-[#E30613] underline-offset-4">
                  github.com/fahadhussainf786 →
                </a>
              </p>
            </div>

            {/* RIGHT: sticky preview panel. */}
            <div className="order-1 lg:order-2">
              <div className="sticky top-[24vh] ml-auto w-full max-w-[450px]">
                {/* Date left, PREVIEW right, like reference. */}
                <div className={"mb-3 flex items-center justify-between text-neutral-500 " + microLabel}>
                  <span>2026</span>
                  <span>Preview</span>
                </div>
                {/* Preview link: whole panel opens the GitHub link. */}
                <div
                  ref={previewRef}
                  onMouseMove={handlePreviewMouse}
                  className="group relative block overflow-hidden border border-white/10 [transform:perspective(1200px)_rotateY(-4deg)]"
                >
                  {/* Inner panel re-mounts per project (key) = crossfade. */}
                  <div
                    key={activeProject}
                    className={"preview-swap relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-gradient-to-br p-7 md:p-9 " + project.panel}
                  >
                    {/* Real project picture: image only, no text on top. */}
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover object-left-top" />
                    ) : (
                      <>
                        {/* Top label: PREVIEW right. */}
                        <div className={"relative flex items-center justify-end text-neutral-400 " + microLabel}>
                          <span>Preview</span>
                        </div>
                        {/* Middle: big serif title + description. */}
                        <div className="relative">
                          <p className="font-serif text-4xl italic leading-tight text-neutral-100 md:text-5xl">
                            {project.title}
                          </p>
                          <p className="mt-4 max-w-md leading-7 text-neutral-400">{project.desc}</p>
                          <p className="mt-3 max-w-md text-sm leading-6 text-neutral-500">{project.details}</p>
                        </div>
                        {/* Bottom: tech + honest link label. */}
                        <div className="relative flex flex-wrap items-end justify-between gap-3">
                          <p className="max-w-[70%] text-sm text-neutral-500">{project.tech}</p>
                          <p className="font-semibold text-neutral-100">{project.linkLabel}</p>
                        </div>
                      </>
                    )}
                  </div>
                  {/* Cursor pill: follows mouse on hover (desktop). */}
                  {/* Bottom buttons on every project image, white font. */}
                  <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap gap-3 p-6">
                    <a href={project.detailUrl || project.url} rel="noopener" className="rounded-full bg-black/60 px-5 py-2.5 font-semibold text-white backdrop-blur hover:bg-black/80">
                      See details
                    </a>
                    <a href={project.liveUrl || project.url} target="_blank" rel="noopener" className="rounded-full bg-black/60 px-5 py-2.5 font-semibold text-white backdrop-blur hover:bg-black/80">
                      View live Project
                    </a>
                  </div>
                  <span
                    ref={cursorRef}
                    className={"pointer-events-none absolute left-0 top-0 z-10 hidden rounded-full bg-[#E30613] px-4 py-2 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block " + microLabel}
                    aria-hidden="true"
                  >
                    View Project
                  </span>
                </div>
                {/* Counter under preview. */}
                <p className={"mt-4 text-neutral-500 " + microLabel}>
                  ({activeProject + 1} / {projects.length})
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* ---------- GALLERY: ELLIPTICAL ORBIT ---------- */}
        {/* 8 landscape image cards (no text) travel on a wide ellipse */}
        {/* around the centre statement. Scroll down turns the ring, */}
        {/* scroll up reverses it exactly. Positions: renderOrbit(). */}
        <section id="motion" className="orbit-section relative z-10 h-[100svh] min-h-[640px] overflow-hidden">
          {/* Stage: cards are centred, GSAP places each on the ellipse. */}
          <div className="orbit-stage absolute inset-0">
            {galleryPanels.map((item, index) => {
              const external = item.url.startsWith("http");
              return (
                // Image card: full-bleed visual, rounded 10px, no text.
                <a
                  key={index}
                  href={item.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener" : undefined}
                  aria-label={item.label}
                  className={"orbit-card absolute left-1/2 top-1/2 block aspect-[4/3] w-[270px] overflow-hidden rounded-[10px] bg-gradient-to-br shadow-2xl will-change-transform md:w-[440px] " + item.panel}
                >
                  {item.image ? (
                    <img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover object-left-top" aria-hidden="true" />
                  ) : (
                    <>
                  {/* Mock-UI shapes only: window bar, sidebar, chart. */}
                  <span className="absolute inset-x-0 top-0 block h-[11%] bg-white/[0.07]" aria-hidden="true"></span>
                  <span className="absolute bottom-0 left-0 top-[11%] block w-[22%] bg-black/25" aria-hidden="true"></span>
                  <span className="absolute left-[30%] top-[24%] block h-[9%] w-[46%] rounded-full bg-white/25" aria-hidden="true"></span>
                  <span className="absolute left-[30%] top-[40%] block h-[6%] w-[34%] rounded-full bg-white/15" aria-hidden="true"></span>
                  <span className="absolute bottom-[14%] left-[30%] flex h-[30%] items-end gap-[6%]" aria-hidden="true">
                    {[38, 62, 45, 82, 58, 96].map((h, i) => (
                      <span key={i} className={"block w-3 rounded-t-sm md:w-5 " + (i === 3 ? "bg-[#E30613]" : "bg-white/25")} style={{ height: h + "%" }}></span>
                    ))}
                  </span>
                  <span className="absolute right-[8%] top-[22%] block h-14 w-14 rounded-full border-[10px] border-white/20 md:h-20 md:w-20" aria-hidden="true"></span>
                    </>
                  )}
                </a>
              );
            })}
          </div>
          {/* Centre statement: dead centre, word reveal, then fades. */}
          <div className="orbit-centre pointer-events-none absolute inset-0 z-[60] flex items-center justify-center px-5 text-center">
            <p className="max-w-[620px] text-[30px] font-semibold leading-[1.18] tracking-[-0.01em] text-white md:text-[46px]">
              {["Good", "work", "keeps", "turning", "—", "every", "project", "teaches", "the", "next", "one."].map((word, i) => (
                <span key={i} className={"orbit-word inline-block " + (word === "turning" || word === "next" ? "font-serif italic font-normal" : "")}>
                  {word}&nbsp;
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ---------- SKILLS ---------- */}
        <section id="skills" className="relative z-10 px-5 py-20 md:px-10 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* LEFT: sticky huge statement. */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p data-reveal className={microLabel + " text-neutral-500"}>
                <span className="text-[#E30613]">(03)</span>&nbsp;&nbsp;Skills
              </p>
              <h2 data-reveal className="mt-5 text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-neutral-100 md:text-7xl">
                Tools I<br />
                <span className="font-serif italic font-normal normal-case tracking-normal">ship</span> with
              </h2>
              <p data-reveal className="mt-8 max-w-md text-lg leading-8 text-neutral-400">
                The tools I reach for to design, build, and ship complete
                products — frontend interfaces, backend APIs, databases,
                and production AI.
              </p>
              {/* Contact link below statement, like reference Skills. */}
              {/* Hairline divider, then plain bold roll link to Contact. */}
              <div className={"mt-10 max-w-md border-t pt-6 " + hairline}>
                <RollLink href="#contact" text="CONTACT ME✦" className="text-base font-bold uppercase tracking-wide text-white" />
              </div>
            </div>

            {/* RIGHT: accordion. Only one category open at a time. */}
            <div>
              {techGroups.map((group, index) => {
                // Is this category the open one?
                const isOpen = openSkill === index;
                return (
                  <div key={index} className={"border-t " + hairline}>
                    {/* Accordion header button. */}
                    <button
                      onClick={() => { setOpenSkill(isOpen ? -1 : index); setTimeout(() => ScrollTrigger.refresh(), 550); }}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-6 text-left"
                    >
                      <span data-reveal className="text-2xl font-medium text-neutral-100 md:text-3xl">
                        <span className="mr-4 text-sm text-[#E30613]">({index + 1})</span>
                        {group.title}
                      </span>
                      {/* Plus sign rotates to an x when open (transform only). */}
                      <span
                        className="text-3xl font-light text-neutral-400 transition-transform duration-300"
                        style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                    {/* Collapsible body: grid-rows 0fr -> 1fr transition. */}
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      {/* Inner wrapper must hide overflow for the trick to work. */}
                      <div className="overflow-hidden">
                        {/* Skill names as clean text rows (no pill cloud). */}
                        <ul className="pb-8">
                          {group.skills.map((skill, i) => (
                            <li key={i} data-reveal className="flex items-baseline gap-4 py-2 text-lg text-neutral-300">
                              <span className="text-xs text-neutral-600">{String(i + 1).padStart(2, "0")}</span>
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* ---------- EXPERIENCE ---------- */}
      <section id="experience" className="px-5 py-20 md:px-10 md:py-32">
        <SectionHeading index="04" label="Experience" titleSans="Work" titleSerif="experience" />
        <div className="mt-14">
          {jobs.map((job, index) => (
            // Row inverts to white on hover (CSS sweep in globals.css).
            <article key={index} className={"exp-row gs-job group relative border-t px-4 py-10 md:px-6 " + hairline}>
              {/* Content sits above the white sweep layer. */}
              <div className="relative z-10 grid gap-4 transition-colors duration-300 group-hover:text-black md:grid-cols-12 md:gap-6">
                {/* Date column. */}
                <p data-reveal className="text-sm font-semibold text-neutral-500 transition-colors duration-300 group-hover:text-neutral-600 md:col-span-3">
                  {job.when}
                </p>
                {/* Role + company + bullets. */}
                <div className="md:col-span-9">
                  <h3 data-reveal className="text-3xl font-medium tracking-[-0.01em] text-neutral-100 transition-colors duration-300 group-hover:text-black">
                    {job.role}
                  </h3>
                  <p data-reveal className="mt-1 font-medium text-neutral-400 transition-colors duration-300 group-hover:text-neutral-700">
                    {job.where}
                  </p>
                  <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 leading-7 text-neutral-400 transition-colors duration-300 group-hover:text-neutral-800">
                    {job.points.map((point, i) => (
                      <li key={i} data-reveal>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/*
        EXPERIENCE HOVER POPUP — REMOVED (user request, it blocked text).
        It used to be, all in this file (app/page.js):
        1) State/refs at top of Home(): hoverJob, thumbRef, thumbMove.
        2) GSAP quickTo movers for thumbRef in the main useEffect.
        3) handleJobMouse(event) sending mouse x/y to thumbMove.
        4) onMouseEnter/onMouseLeave/onMouseMove on each <article> row.
        5) A fixed thumbnail <div ref={thumbRef}> after this section
           showing jobs[hoverJob].when / role / where on job.panel.
        TO RE-ADD: restore those 5 pieces (job.panel data is still
        in the jobs array above), keep pointer-events-none, and
        show/hide with opacity based on hoverJob === null.
        Row hover invert (white sweep) is separate: .exp-row in
        app/globals.css — that part stays.
      */}

      {/* ---------- EDUCATION ---------- */}
      <section id="education" className="px-5 py-20 md:px-10 md:py-32">
        <SectionHeading index="05" label="Education" titleSans="Education" titleSerif="& next step" />
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {/* Degree block. */}
          <div className={"border-t pt-8 " + hairline}>
            <p data-reveal className={microLabel + " text-neutral-500"}>Degree</p>
            <h3 data-reveal className="mt-4 text-3xl font-medium text-neutral-100">BS Software Engineering</h3>
            <p data-reveal className="mt-2 font-medium text-neutral-300">National University of Modern Languages (NUML), Islamabad</p>
            <p data-reveal className="mt-1 text-sm text-neutral-500">2018 — 2022</p>
            <p data-reveal className="mt-3 text-sm text-neutral-400">Languages: English (Proficient), Urdu (Native)</p>
            <p data-reveal className="mt-5 max-w-md leading-7 text-neutral-400">
              A software engineering foundation — data structures, databases,
              and system design — that shows up in how I structure production
              code today.
            </p>
          </div>
          {/* Currently looking for. */}
          <div className={"border-t pt-8 " + hairline}>
            <p data-reveal className={microLabel + " text-neutral-500"}>Currently looking for</p>
            <h3 data-reveal className="mt-4 font-serif text-3xl italic text-neutral-100">Software Engineer roles</h3>
            <p data-reveal className="mt-2 font-semibold text-neutral-400">{profile.title}</p>
            <p data-reveal className="mt-5 max-w-md leading-7 text-neutral-400">
              Open to Software Engineer roles — frontend, backend, or full-stack —
              on a team where I can own features end to end: React interfaces,
              Node.js and Python/FastAPI backends, REST APIs, PostgreSQL/MongoDB
              databases, and JWT/RBAC authentication.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT (light sheet over black) ---------- */}
      <section id="contact" className="px-3 pt-10 md:px-5">
        {/* Off-white sheet, big rounded bottom corners. */}
        <div className="rounded-b-[48px] rounded-t-[28px] bg-[#f2f0eb] px-6 py-20 text-black md:px-14 md:py-28">
          <p data-reveal className={microLabel + " text-neutral-500"}>
            <span className="text-[#E30613]">(06)</span>&nbsp;&nbsp;Contact
          </p>
          {/* Huge heading, sans + italic serif. */}
          <h2 data-reveal className="mt-6 text-[15vw] font-medium leading-[0.92] tracking-[-0.03em] sm:text-8xl lg:text-9xl">
            Let&rsquo;s <span className="font-serif italic font-normal tracking-normal">talk</span>
          </h2>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
            Open to Software Engineer roles — frontend, backend, or full-stack.
            My inbox is open — I&rsquo;ll get back to you with honest timelines
            and a clear plan.
          </p>
          {/* Email big link + copy button. */}
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a
              href={"mailto:" + profile.email + "?subject=Software%20Engineer%20opportunity"}
              className="break-all text-2xl font-semibold underline decoration-[#E30613] decoration-2 underline-offset-8 md:text-4xl"
            >
              {profile.email}
            </a>
            <button
              onClick={copyEmail}
              className="rounded-full border border-black/25 px-5 py-2.5 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
          {/* Social roll links. */}
          <div className={"mt-14 flex flex-wrap gap-10 border-t border-black/10 pt-8 text-black " + microLabel}>
            <RollLink href={profile.github} text="GitHub" external />
            <RollLink href={profile.linkedin} text="LinkedIn" external />
            <RollLink href={"mailto:" + profile.email} text="Email" />
            <RollLink href="#top" text="Back to top ↑" />
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      {/* Black footer, huge name cropped at the bottom edge. */}
      <footer className="overflow-hidden px-5 pt-16 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-neutral-500">
          <span data-reveal>© {new Date().getFullYear()} {profile.name}</span>
          <span data-reveal className={"font-semibold uppercase tracking-widest"}>{profile.title}</span>
          <span data-reveal>{profile.email}</span>
        </div>
        {/* Huge cropped name: translate down so bottom is cut off. */}
        <p
          className="footer-name mt-10 translate-y-[18%] whitespace-nowrap text-center text-[12.5vw] font-medium leading-none tracking-[-0.04em] text-neutral-100"
          aria-hidden="true"
        >
          Fahad <span className="font-serif italic font-normal tracking-normal">Hussain</span>
          <span className="text-[#E30613]">.</span>
        </p>
      </footer>
    </div>
  );
}
