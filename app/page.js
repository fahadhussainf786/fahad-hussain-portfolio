// Fahad Hussain — immersive portfolio (Next.js + Tailwind + GSAP)
// One file: data at top, design below, animations in useEffect.
// No-lag rules: transform/opacity only (tiny blur only on statements
// + About portrait), low-res aurora canvas paused off-screen,
// native scrolling, content visible without JS, reduced-motion safe.
"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ---------- DATA (edit content here) ----------
const profile = {
  name: "Fahad Hussain",
  title: "Software Engineer | Full-Stack Developer",
  skillsLine: "React · Next.js · Node.js · Python · FastAPI",
  photo: "https://avatars.githubusercontent.com/u/47312826?v=4",
  email: "fahadhussainfh07@gmail.com",
  github: "https://github.com/fahadhussainf786",
  linkedin: "https://www.linkedin.com/in/fahad-hussain-5a6669170",
};
const highlights = [
  { number: "1.5+", label: "Years of Experience", sub: "Full-stack development" },
  { number: "7+", label: "Projects Completed", sub: "Web applications built end to end" },
  { number: "20+", label: "REST API Endpoints", sub: "Secure backend systems with JWT and role-based access" },
];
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
const strengths = [
  { title: "End-to-end ownership", text: "Interface, APIs, database, and deployment-ready code — one developer, whole feature." },
  { title: "Production AI / RAG", text: "Chunking, embeddings, vector search, and LLM pipelines that run in production, not just demos." },
  { title: "Secure APIs", text: "REST design with JWT authentication and role-based access control (RBAC)." },
  { title: "Solid data layer", text: "PostgreSQL, MongoDB, and Supabase — modelled for the product, not just the prototype." },
];
const techGroups = [
  { title: "Frontend", skills: ["React", "Next.js", "JavaScript", "Tailwind CSS", "HTML", "CSS", "Vite"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"] },
  { title: "Databases", skills: ["PostgreSQL", "MongoDB", "Supabase", "SQL"] },
  { title: "AI Engineering", skills: ["LangChain", "RAG", "FAISS", "LLMs", "Embeddings", "LLM Pipelines"] },
  { title: "Tools & Auth", skills: ["Git", "GitHub", "GitHub Actions", "JWT", "RBAC", "Railway", "Vercel"] },
];
const jobs = [
  {
    when: "Nov 2025 — May 2026", role: "Full-Stack Developer",
    where: "Mehdi Technologies · Islamabad",
    panel: "from-[#3a0505] via-[#1a060a] to-black",
    points: [
      "Sole full-stack developer, owning production features end to end — frontend, backend APIs, and database.",
      "Developed and maintained 5+ web applications using React, Next.js, Node.js, Express.js, and FastAPI.",
      "Built & deployed AI chatbots, including a production document chatbot with LangChain and FAISS (10,000+ vectors) that cut manual document search by about 65% with answers in under 1 second.",
    ],
  },
  {
    when: "Dec 2023 — May 2024", role: "Intern", where: "Code Alpha",
    panel: "from-[#07131a] via-[#050a12] to-black",
    points: [
      "Built a Python/FastAPI Shopify store scraper, applying clean code principles and software development best practices.",
      "Collaborated through production-style code reviews and delivery timelines.",
    ],
  },
  {
    when: "Mar 2022 — Jun 2023", role: "Independent Full-Stack Development", where: "Independent",
    panel: "from-[#12071f] via-[#0a0614] to-black",
    points: [
      "Designed and built full-stack web applications across frontend, backend APIs, and databases.",
      "Built the foundation in React, Node.js, and Python that later production work stands on.",
    ],
  },
];
const projects = [
  {
    title: "RAG AI Document Chatbot", kind: "Production · Mehdi Technologies", date: "01 2025",
    desc: "An AI assistant that answers questions from company documents — 10,000+ FAISS vectors, ~65% less manual search, answers in under 1 second.",
    tech: "Python · LangChain · RAG · FAISS",
    url: "https://github.com/fahadhussainf786/Fullstack-Rag-AI-chatbot",
    panel: "from-[#4a0808] via-[#20060c] to-[#0a0205]", accent: "#ff3b30",
  },
  {
    title: "Multi-Portal Application", kind: "Production · Mehdi Technologies", date: "02 2025",
    desc: "Multiple user portals from one backend — 20+ REST endpoints secured with JWT authentication and role-based access control.",
    tech: "React · FastAPI · PostgreSQL · JWT / RBAC",
    url: "https://github.com/fahadhussainf786",
    panel: "from-[#0a2a3a] via-[#07131f] to-[#03080d]", accent: "#38bdf8",
  },
  {
    title: "WorkSphere Team Workspace", kind: "Personal project", date: "03 2025",
    desc: "A visual team project management platform — shared workspaces, tasks, and progress in one place.",
    tech: "Next.js · React · Tailwind CSS",
    url: "https://github.com/fahadhussainf786/Worksphere-team-management-webapp",
    panel: "from-[#2a1450] via-[#150a2e] to-[#070310]", accent: "#a78bfa",
  },
  {
    title: "Service Booking System", kind: "Personal project", date: "04 2025",
    desc: "A complete booking platform — React/Vite frontend, Express and MongoDB backend, JWT auth, and a no-double-booking check.",
    tech: "React · Vite · Express · MongoDB · JWT",
    url: "https://github.com/fahadhussainf786",
    panel: "from-[#3a2a08] via-[#1f1505] to-[#0d0802]", accent: "#fbbf24",
  },
  {
    title: "Shopify Store Scraper", kind: "Code Alpha", date: "05 2024",
    desc: "A Python/FastAPI service that scrapes Shopify store products and exports clean, structured data as CSV.",
    tech: "Python · FastAPI · CSV export",
    url: "https://github.com/fahadhussainf786/Shopify-store-scraper-webapp",
    panel: "from-[#0a3520] via-[#061f12] to-[#020d06]", accent: "#34d399",
  },
];
// Gallery: visual panels only (no text cards), dense around edges.
const galleryPanels = [
  { p: 0, left: "2%", top: "62%", w: "300px", r: -4 }, { p: 1, left: "70%", top: "66%", w: "290px", r: 3 },
  { p: 2, left: "8%", top: "84%", w: "250px", r: 2 }, { p: 3, left: "74%", top: "86%", w: "270px", r: -3 },
  { p: 4, left: "36%", top: "92%", w: "240px", r: 4 }, { p: 1, left: "58%", top: "46%", w: "220px", r: -2 },
  { p: 0, left: "20%", top: "42%", w: "215px", r: 3 }, { p: 2, left: "84%", top: "38%", w: "205px", r: -4 },
  { p: 3, left: "-2%", top: "30%", w: "210px", r: 3 }, { p: 4, left: "88%", top: "74%", w: "220px", r: 2 },
];
const railSections = [
  { id: "about", label: "About" }, { id: "projects", label: "Projects" },
  { id: "gallery", label: "Gallery" }, { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
const microLabel = "text-[11px] font-semibold uppercase tracking-[0.22em]";
const hairline = "border-white/[0.14]";
// Content inset so fixed counter/rail never overlap headings.
const inset = "px-5 md:px-10 lg:px-24";

// RollLink: letters roll up on hover (CSS only, duplicated letters).
function RollLink({ href, text, className = "", external = false }) {
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined}
      className={"group inline-flex overflow-hidden leading-none " + className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex">
        {text.split("").map((letter, i) => (
          <span key={i} className="relative block overflow-hidden">
            <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
              style={{ transitionDelay: i * 18 + "ms" }}>
              <span className="block">{letter === " " ? "\u00A0" : letter}</span>
              <span className="absolute left-0 top-full block">{letter === " " ? "\u00A0" : letter}</span>
            </span>
          </span>
        ))}
      </span>
    </a>
  );
}
// Chars: letter spans for stagger animation.
function Chars({ text, className = "" }) {
  return text.split("").map((letter, i) => (
    <span key={i} className={"inline-block " + className}>{letter}</span>
  ));
}
// VisualPanel: illustrated project visual (gradient + mock UI shapes).
// No fake screenshot, no card chrome — the image itself carries it.
function VisualPanel({ project, small = false }) {
  return (
    <div className={"relative h-full w-full overflow-hidden bg-gradient-to-br " + project.panel} aria-hidden="true">
      {/* Soft accent glow */}
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-30 blur-2xl" style={{ background: project.accent }} />
      {/* Mock browser window */}
      <div className="absolute inset-x-[9%] top-[13%] bottom-[10%] rounded-lg border border-white/15 bg-black/35 p-[4%]">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/30" /><span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
        </div>
        <div className="mt-[7%] h-2.5 w-3/5 rounded bg-white/50" />
        <div className="mt-2 h-2 w-2/5 rounded bg-white/25" />
        {/* Mock chart bars */}
        <div className="absolute bottom-[10%] left-[6%] right-[6%] flex h-[38%] items-end gap-[4%]">
          {[38, 62, 45, 80, 56, 92, 70].map((h, i) => (
            <div key={i} className="flex-1 rounded-t" style={{ height: h + "%", background: i === 5 ? project.accent : "rgba(255,255,255,0.22)" }} />
          ))}
        </div>
      </div>
      {/* Title mark inside the image only */}
      {!small && (
        <p className="absolute bottom-[4%] left-[9%] font-serif text-xl italic text-white/90 md:text-2xl">{project.title}</p>
      )}
    </div>
  );
}

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [openSkill, setOpenSkill] = useState(0);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showChrome, setShowChrome] = useState(false); // counter/rail after hero
  const [activeSection, setActiveSection] = useState("about");
  const [hoverJob, setHoverJob] = useState(null);
  const cursorRef = useRef(null), previewRef = useRef(null), cursorMove = useRef(null);
  const thumbRef = useRef(null), thumbMove = useRef(null), auroraRef = useRef(null);
  const project = projects[activeProject];

  // ---------- ALL GSAP ANIMATIONS ----------
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // PRELOADER: hold full name clean centered, then wipe to aurora.
      gsap.set(".hero-char", { yPercent: 115 });
      gsap.set(".hero-corner", { opacity: 0, y: 18 });
      const intro = gsap.timeline();
      intro.from(".pre-char", { yPercent: 115, duration: 0.7, ease: "power3.out", stagger: 0.035 }, 0);
      intro.to(".preloader", { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "power4.inOut" }, 1.15);
      intro.set(".preloader", { display: "none" });
      intro.to(".hero-char", { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.04 }, 1.3);
      intro.to(".hero-corner", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 }, 1.65);

      // PINNED HERO (desktop): corners fade, words split + dim,
      // single italic line revealed in the middle.
      mm.add("(min-width: 768px)", () => {
        gsap.set(".hero-final-line", { opacity: 0, y: 30, xPercent: -50, yPercent: -50 });
        const tl = gsap.timeline({ scrollTrigger: {
          trigger: ".hero-section", start: "top top", end: "+=240%",
          scrub: 0.6, pin: true, anticipatePin: 1 } });
        tl.to(".hero-corner", { opacity: 0, y: -20, duration: 0.25, ease: "none" }, 0);
        tl.to(".hero-word-left", { xPercent: -85, scale: 1.2, opacity: 0.55, duration: 1, ease: "none" }, 0);
        tl.to(".hero-word-right", { xPercent: 85, scale: 1.2, opacity: 0.55, duration: 1, ease: "none" }, 0);
        tl.to(".hero-aurora", { opacity: 0.4, duration: 1, ease: "none" }, 0);
        tl.to(".hero-final-line", { opacity: 1, y: 0, xPercent: -50, yPercent: -50, duration: 0.35, ease: "none" }, 0.6);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.set(".hero-final-line", { opacity: 0, xPercent: -50, yPercent: -50 });
        gsap.to(".hero-final-line", { opacity: 1, xPercent: -50, yPercent: -50, ease: "none",
          scrollTrigger: { trigger: ".hero-section", start: "top top", end: "55% top", scrub: 0.6 } });
      });

      // STATEMENT word reveal with small blur (statement blocks only).
      gsap.fromTo(".statement-word",
        { opacity: 0.15, y: 10, filter: "blur(6px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", ease: "none", stagger: 0.06,
          scrollTrigger: { trigger: ".statement", start: "top 85%", end: "bottom 40%", scrub: 0.6 } });

      // TEXT REVEAL EVERYWHERE: reversible scrub, slower range.
      // data-reveal="blur" adds blur 6->0 (statements only).
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) if (walker.currentNode.textContent.trim()) nodes.push(walker.currentNode);
        const words = [];
        nodes.forEach((node) => {
          const frag = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(" "));
            else {
              const s = document.createElement("span");
              s.className = "reveal-word inline-block"; s.textContent = part;
              frag.appendChild(s); words.push(s);
            }
          });
          node.parentNode.replaceChild(frag, node);
        });
        if (!words.length) return;
        const blur = el.getAttribute("data-reveal") === "blur";
        gsap.fromTo(words,
          blur ? { opacity: 0.12, y: 10, filter: "blur(6px)" } : { opacity: 0.12, y: 8 },
          { opacity: 1, y: 0, ...(blur ? { filter: "blur(0px)" } : {}),
            duration: 1, ease: "none", stagger: { amount: 0.8 },
            scrollTrigger: { trigger: el, start: "top 96%", end: "top 45%", scrub: 0.5 } });
      });

      // ABOUT PORTRAIT: motion blur -> sharp + slight parallax.
      gsap.fromTo(".about-portrait img",
        { yPercent: -5, filter: "grayscale(1) blur(8px)" },
        { yPercent: 5, filter: "grayscale(1) blur(0px)", ease: "none",
          scrollTrigger: { trigger: ".about-portrait", start: "top 95%", end: "bottom 30%", scrub: 0.6 } });

      // PROJECTS RED RIBBON: thick S-ribbon travels through titles
      // as you scroll (scrubbed, reversible, Projects section only).
      gsap.fromTo(".red-ribbon",
        { yPercent: -14, xPercent: -4 },
        { yPercent: 10, xPercent: 5, ease: "none",
          scrollTrigger: { trigger: ".projects-list", start: "top bottom", end: "bottom top", scrub: 0.6 } });

      // Project active state by scroll center-crossing.
      gsap.utils.toArray(".project-row").forEach((row, index) => {
        ScrollTrigger.create({ trigger: row, start: "top 55%", end: "bottom 45%",
          onEnter: () => setActiveProject(index), onEnterBack: () => setActiveProject(index) });
      });

      // GALLERY flight (desktop pin, mobile drift).
      mm.add("(min-width: 768px)", () => {
        const gtl = gsap.timeline({ scrollTrigger: {
          trigger: ".gallery-stage", start: "top top", end: "+=200%",
          scrub: 0.6, pin: true, anticipatePin: 1 } });
        gsap.utils.toArray(".gallery-panel").forEach((panel, i) => {
          gtl.fromTo(panel, { y: "55vh", scale: 0.85 },
            { y: "-80vh", scale: 1.05, ease: "none", duration: 1 }, i * 0.05);
        });
        gtl.fromTo(".gallery-word",
          { opacity: 0.15, y: 10, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", ease: "none", stagger: 0.08, duration: 0.6 }, 0.15);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray(".gallery-panel").forEach((panel, i) => {
          gsap.fromTo(panel, { y: 60 }, { y: -60 - i * 8, ease: "none",
            scrollTrigger: { trigger: ".gallery-stage", start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
        gsap.set(".gallery-word", { opacity: 1 });
      });

      // Red arrow before Experience slides in on scroll.
      gsap.fromTo(".exp-arrow", { xPercent: -30, opacity: 0.2 },
        { xPercent: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: ".exp-arrow", start: "top 95%", end: "top 45%", scrub: 0.6 } });

      // Rail: active section label follows scroll.
      railSections.forEach(({ id }) => {
        ScrollTrigger.create({ trigger: "#" + id, start: "top 55%", end: "bottom 45%",
          onEnter: () => setActiveSection(id), onEnterBack: () => setActiveSection(id) });
      });

      gsap.from(".footer-name", { yPercent: 24, opacity: 0.4, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-name", start: "top 98%" } });
    });
    // Cursor pill + experience thumbnail: quickTo lerped followers.
    if (cursorRef.current) {
      gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
      cursorMove.current = {
        x: gsap.quickTo(cursorRef.current, "x", { duration: 0.35, ease: "power3.out" }),
        y: gsap.quickTo(cursorRef.current, "y", { duration: 0.35, ease: "power3.out" }) };
    }
    if (thumbRef.current) {
      gsap.set(thumbRef.current, { xPercent: -50, yPercent: -115 });
      thumbMove.current = {
        x: gsap.quickTo(thumbRef.current, "x", { duration: 0.45, ease: "power3.out" }),
        y: gsap.quickTo(thumbRef.current, "y", { duration: 0.45, ease: "power3.out" }) };
    }
    return () => { ctx.revert(); mm.revert(); };
  }, []);

  // Scroll progress counter + show counter/rail only after hero.
  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
        setProgress((old) => (old === pct ? old : pct));
        setShowChrome(window.scrollY > window.innerHeight * 0.75);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // RED AURORA: black base + soft saturated red/orange blobs,
  // autonomous drift, mouse VELOCITY stirs (name never moves).
  useEffect(() => {
    const canvas = auroraRef.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, running = true, stirX = 0, stirY = 0, lastX = null, lastY = null;
    function resize() {
      canvas.width = Math.max(2, Math.floor(window.innerWidth / 4));
      canvas.height = Math.max(2, Math.floor(window.innerHeight / 4));
    }
    resize(); window.addEventListener("resize", resize);
    function onMouse(e) {
      if (lastX !== null) {
        stirX += Math.max(-14, Math.min(14, (e.clientX - lastX) * 0.08));
        stirY += Math.max(-10, Math.min(10, (e.clientY - lastY) * 0.08));
      }
      lastX = e.clientX; lastY = e.clientY;
    }
    window.addEventListener("mousemove", onMouse, { passive: true });
    const observer = new IntersectionObserver((en) => { running = en[0].isIntersecting; }, { threshold: 0.02 });
    observer.observe(canvas);
    const blobs = [
      { x: 0.24, y: 0.36, r: 0.42, color: "227,6,19", speed: 0.00021, phase: 0 },
      { x: 0.76, y: 0.26, r: 0.36, color: "255,77,0", speed: 0.00016, phase: 2.1 },
      { x: 0.58, y: 0.84, r: 0.40, color: "200,0,32", speed: 0.00026, phase: 4.2 },
      { x: 0.42, y: 0.62, r: 0.30, color: "255,45,45", speed: 0.00019, phase: 1.2 },
    ];
    function draw(time) {
      const w = canvas.width, h = canvas.height;
      c.fillStyle = "#050505"; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "lighter";
      blobs.forEach((b, i) => {
        const cx = b.x * w + Math.sin(time * b.speed + b.phase) * w * 0.13 + stirX * (i + 1) * 0.9;
        const cy = b.y * h + Math.cos(time * b.speed * 1.3 + b.phase) * h * 0.11 + stirY * (i + 1) * 0.7;
        const radius = b.r * Math.max(w, h) * (1 + Math.min(0.35, Math.abs(stirX) * 0.012));
        const g = c.createRadialGradient(cx, cy, 0, cx, cy, radius);
        g.addColorStop(0, "rgba(" + b.color + ",0.75)");
        g.addColorStop(0.55, "rgba(" + b.color + ",0.22)");
        g.addColorStop(1, "rgba(" + b.color + ",0)");
        c.fillStyle = g; c.beginPath();
        c.ellipse(cx, cy, radius * 1.3, radius * 0.72, 0.3, 0, Math.PI * 2); c.fill();
      });
      c.globalCompositeOperation = "source-over";
      stirX *= 0.94; stirY *= 0.94; // trails relax over seconds
    }
    if (reduced) draw(1200);
    else { const loop = (t) => { if (running) draw(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); observer.disconnect();
      window.removeEventListener("resize", resize); window.removeEventListener("mousemove", onMouse); };
  }, []);

  function handleJobMouse(e) {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (thumbMove.current) { thumbMove.current.x(e.clientX); thumbMove.current.y(e.clientY); }
  }
  function handlePreviewMouse(e) {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const rect = previewRef.current.getBoundingClientRect();
    if (cursorMove.current) {
      cursorMove.current.x(e.clientX - rect.left);
      cursorMove.current.y(e.clientY - rect.top);
    }
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { setCopied(false); }
  }

  return (
    <div className="bg-[#050505] text-neutral-200 antialiased selection:bg-[#E30613] selection:text-white">
      {/* PRELOADER: full name clean centered, then wipe reveals aurora */}
      <div className="preloader fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#050505]" aria-hidden="true">
        <p className="flex items-baseline gap-[0.25em] whitespace-nowrap text-5xl text-neutral-100 md:text-7xl">
          <span className="inline-block overflow-hidden pb-2"><Chars text="Fahad" className="pre-char" /></span>
          <span className="inline-block overflow-hidden pb-2 font-serif italic">
            <Chars text="Hussain" className="pre-char" />
            <span className="pre-char inline-block text-[#E30613]">.</span>
          </span>
        </p>
      </div>

      {/* NO fixed top nav. Counter + rail appear only after hero. */}
      <div className={"fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 text-neutral-500 transition-opacity duration-500 lg:block " + microLabel + (showChrome ? " opacity-100" : " opacity-0")} aria-hidden="true">
        ({String(progress).padStart(2, "0")})
      </div>
      <nav className={"fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-500 lg:flex " + (showChrome ? "opacity-100" : "pointer-events-none opacity-0")} aria-label="Sections">
        {railSections.map((s) => (
          <a key={s.id} href={"#" + s.id} className="group flex items-center gap-3">
            <span className={microLabel + " transition-opacity duration-300 " + (activeSection === s.id ? "text-neutral-100 opacity-100" : "opacity-0 group-hover:opacity-70")}>{s.label}</span>
            <span className={"block h-px transition-all duration-500 " + (activeSection === s.id ? "w-10 bg-white" : "w-5 bg-white/30 group-hover:bg-white/60")} />
          </a>
        ))}
      </nav>

      {/* ---------- HERO ---------- */}
      <section id="top" className="hero-section relative h-screen min-h-[620px] overflow-hidden">
        <canvas ref={auroraRef} className="hero-aurora absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-black/25" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
        {/* ONE quiet 2-line intro, top-left */}
        <p className="hero-corner absolute left-5 top-10 z-20 max-w-[300px] text-[15px] leading-6 text-white mix-blend-difference md:left-10 md:top-14">
          Software Engineer building <span className="font-serif italic text-[17px]">complete</span> web
          products — and <span className="font-serif italic text-[17px]">shipping</span> them to production.
        </p>
        {/* Single italic line revealed on pin exit */}
        <p className="hero-final-line pointer-events-none absolute left-1/2 top-[42%] z-10 w-[92vw] max-w-3xl text-center font-serif text-4xl italic leading-tight text-neutral-100 md:text-6xl">
          I build complete web products.
        </p>
        {/* Name: left-aligned, normal word gap, medium, full name fits */}
        <h1 className="pointer-events-none absolute left-5 right-5 bottom-[17vh] z-20 flex items-baseline justify-start gap-[0.28em] whitespace-nowrap text-[clamp(2.4rem,10.2vw,11.5rem)] font-medium leading-[0.92] tracking-[-0.035em] text-white mix-blend-difference md:left-10 md:right-10">
          <span className="hero-word-left inline-block overflow-hidden pb-[0.08em]"><Chars text="Fahad" className="hero-char" /></span>
          <span className="hero-word-right inline-block overflow-hidden pb-[0.08em] font-serif italic font-normal tracking-[-0.02em]">
            <Chars text="Hussain" className="hero-char" /><span className="hero-char inline-block">.</span>
          </span>
        </h1>
        {/* Hero bottom hairline bar = the only nav */}
        <div className="hero-corner absolute inset-x-5 bottom-6 z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/25 pt-5 text-white mix-blend-difference md:inset-x-10">
          <p className={microLabel + " font-bold"}>Open to work ↘</p>
          <div className={"flex items-center gap-3 font-bold " + microLabel}>
            <RollLink href={profile.github} text="GitHub" external /><span className="text-neutral-500">/</span>
            <RollLink href={profile.linkedin} text="LinkedIn" external /><span className="text-neutral-500">/</span>
            <RollLink href={"mailto:" + profile.email} text="Email" />
          </div>
          <nav className={"flex gap-8 font-bold " + microLabel}>
            <RollLink href="#projects" text="Work" />
            <RollLink href="#about" text="Info" />
            <RollLink href="#contact" text="Contact" />
          </nav>
        </div>
      </section>

      {/* ---------- ABOUT (statement + metrics row + portrait) ---------- */}
      <section id="about" className={inset + " py-24 md:py-36"}>
        <p className="statement max-w-6xl text-[32px] font-medium leading-[1.22] tracking-[-0.01em] text-neutral-100 md:text-[52px]">
          {statementWords.map((word, i) => (
            <span key={i} className={"statement-word inline-block " + (word.accent ? "font-serif italic font-normal" : "")}>
              {word.text}&nbsp;
            </span>
          ))}
        </p>
        {/* Metrics: minimal hairline row, no card chrome */}
        <div className="mt-16 grid gap-8 border-t border-white/[0.14] pt-8 sm:grid-cols-3">
          {highlights.map((item, i) => (
            <div key={i}>
              <p data-reveal className="text-4xl font-semibold tracking-tight text-neutral-100 md:text-5xl">{item.number}</p>
              <p data-reveal className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-300">{item.label}</p>
              <p data-reveal className="mt-1 text-sm leading-6 text-neutral-500">{item.sub}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-8 text-[17px] leading-8 text-neutral-400 lg:col-span-6">
            <p data-reveal>
              As the sole full-stack developer at Mehdi Technologies, I owned features
              end to end. A <strong className="text-neutral-100">Software Engineer</strong> building
              web applications — frontend interfaces, backend APIs, databases, and
              authentication. Mostly I build with{" "}
              <strong className="text-neutral-100">React, Next.js, Node.js, Express, Python, and FastAPI</strong> —
              and I&rsquo;m not attached to any particular stack.
            </p>
            <p data-reveal>
              The most important part of software development is understanding the problem
              and choosing the right tools to build{" "}
              <strong className="text-neutral-100">scalable, reliable solutions</strong>. That
              includes an AI document chatbot — 10,000+ FAISS vectors, about 65% less
              manual search, answers in under a second, in production.
            </p>
            <div className="pt-4">
              {strengths.map((item, i) => (
                <div key={i} className={"border-t py-6 " + hairline}>
                  <h3 data-reveal className="text-xl font-semibold text-neutral-100">{item.title}</h3>
                  <p data-reveal className="mt-1 leading-7">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Portrait: rectangle, ONE giant bottom-left radius, red bg,
              bleeding right/bottom, blur -> sharp on scroll */}
          <div className="relative lg:col-span-6 lg:-mr-24">
            <div className="about-portrait relative h-[520px] overflow-hidden rounded-bl-[300px] bg-[#c40010] md:h-[640px]">
              <img src={profile.photo} alt="Portrait of Fahad Hussain"
                className="h-[112%] w-full scale-110 object-cover contrast-125" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" aria-hidden="true" />
              <span className={microLabel + " absolute bottom-6 right-8 text-white/90"}>Fahad Hussain — 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="relative overflow-hidden py-10 md:py-16">
        <div className={inset + " grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20"}>
          {/* LEFT: title list with thick red S-ribbon winding through */}
          <div className="projects-list relative order-2 lg:order-1">
            <svg className="red-ribbon pointer-events-none absolute -left-[8%] top-0 z-0 h-[115%] w-[78%]"
              viewBox="0 0 600 1800" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 90 -60 C 520 240, 60 520, 330 820 C 580 1100, 80 1330, 420 1620 C 520 1710, 560 1800, 580 1900"
                fill="none" stroke="#E30613" strokeWidth="100" strokeLinecap="round" />
            </svg>
            <div className="relative z-10">
              {projects.map((item, index) => (
                <button key={index} onClick={() => setActiveProject(index)}
                  className={"project-row block w-full border-b py-7 text-left lg:flex lg:min-h-[38vh] lg:flex-col lg:justify-center " + hairline}>
                  <span className={"block text-[11vw] font-bold leading-[1.02] tracking-[-0.03em] transition-all duration-700 ease-out sm:text-6xl lg:text-7xl xl:text-[86px] " +
                    (index === activeProject
                      ? "translate-x-0 text-neutral-100 opacity-100"
                      : "translate-x-6 text-neutral-600 opacity-60 lg:translate-x-20")}>
                    {item.title}
                  </span>
                </button>
              ))}
              <p data-reveal className="mt-10 text-neutral-500">
                More code and experiments live on GitHub.{" "}
                <a href={profile.github} target="_blank" rel="noopener"
                  className="font-semibold text-neutral-100 underline decoration-[#E30613] underline-offset-4">
                  github.com/fahadhussainf786 →
                </a>
              </p>
            </div>
          </div>
          {/* RIGHT: bare preview image, date + PREVIEW above outside */}
          <div className="relative z-20 order-1 lg:order-2">
            <div className="sticky top-16">
              <div className={"mb-3 flex items-center justify-between text-neutral-500 " + microLabel}>
                <span>{project.date}</span><span>Preview</span>
              </div>
              <a ref={previewRef} href={project.url} target="_blank" rel="noopener"
                onMouseMove={handlePreviewMouse}
                className="group relative block aspect-[16/11] overflow-hidden"
                aria-label={project.title + " on GitHub"}>
                <div key={activeProject} className="preview-swap h-full w-full">
                  <VisualPanel project={project} />
                </div>
                <span ref={cursorRef}
                  className={"pointer-events-none absolute left-0 top-0 z-10 hidden rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"}
                  aria-hidden="true">See Project</span>
              </a>
              <p data-reveal className="mt-6 max-w-md leading-7 text-neutral-400">{project.desc}</p>
              <p data-reveal className="mt-2 text-sm text-neutral-500">{project.tech}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section id="gallery" className="gallery-stage relative h-screen min-h-[620px] overflow-hidden">
        <p className="absolute left-1/2 top-1/2 z-20 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 text-center text-[30px] font-medium leading-[1.25] text-neutral-100 md:text-[48px]">
          {["Selected", "work,", "in", "motion", "—", "production", "systems", "people", "actually", "use."].map((word, i) => (
            <span key={i} className={"gallery-word inline-block " + (i === 3 || i === 5 ? "font-serif italic font-normal" : "")}>
              {word}&nbsp;
            </span>
          ))}
        </p>
        {galleryPanels.map((panel, i) => (
          <div key={i} className="gallery-panel absolute z-10 aspect-[16/11] max-w-[62vw] overflow-hidden"
            style={{ left: panel.left, top: panel.top, width: panel.w, transform: "rotate(" + panel.r + "deg)" }}
            aria-hidden="true">
            <VisualPanel project={projects[panel.p]} small />
          </div>
        ))}
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className={inset + " py-24 md:py-36"}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-20 lg:self-start">
            <p data-reveal className={microLabel + " text-neutral-500"}>Skills</p>
            <h2 data-reveal="blur" className="mt-5 text-6xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-neutral-100 md:text-8xl">
              Tools I<br />
              <span className="font-serif italic font-normal normal-case tracking-normal">ship</span> with
            </h2>
            <p data-reveal="blur" className="mt-8 max-w-md text-lg leading-8 text-neutral-400">
              The tools I reach for to design, build, and ship complete
              products — frontend interfaces, backend APIs, databases,
              and production AI.
            </p>
            <RollLink href="#contact" text="Contact me ✦" className={"mt-10 font-bold text-neutral-100 " + microLabel} />
          </div>
          <div>
            {techGroups.map((group, index) => {
              const isOpen = openSkill === index;
              return (
                <div key={index} className={"border-t " + hairline}>
                  <button onClick={() => { setOpenSkill(isOpen ? -1 : index); setTimeout(() => ScrollTrigger.refresh(), 550); }}
                    aria-expanded={isOpen} className="flex w-full items-center justify-between py-7 text-left">
                    <span data-reveal className="text-3xl font-medium text-neutral-100 md:text-4xl">{group.title}</span>
                    <span className="text-4xl font-light text-neutral-400 transition-transform duration-300"
                      style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }} aria-hidden="true">+</span>
                  </button>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden">
                      <ul className="pb-8">
                        {group.skills.map((skill, i) => (
                          <li key={i} data-reveal className="py-1.5 text-lg text-neutral-400">{skill}</li>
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

      {/* ---------- EXPERIENCE ---------- */}
      <section id="experience" className={inset + " py-24 md:py-32"}>
        <div className="exp-arrow select-none text-[22vw] font-extrabold leading-none text-[#E30613] md:text-[180px]" aria-hidden="true">→</div>
        <h2 data-reveal className="mt-4 text-6xl font-medium tracking-[-0.03em] text-neutral-100 md:text-8xl">
          Work <span className="font-serif italic font-normal">experience</span>
        </h2>
        <div className="mt-14">
          {jobs.map((job, index) => (
            <article key={index}
              onMouseEnter={() => setHoverJob(index)} onMouseLeave={() => setHoverJob(null)}
              onMouseMove={handleJobMouse}
              className={"exp-row group relative border-t px-4 py-10 opacity-70 transition-opacity duration-300 hover:opacity-100 md:px-6 " + hairline}>
              <div className="relative z-10 grid gap-4 transition-colors duration-300 group-hover:text-black md:grid-cols-12 md:gap-8">
                <p data-reveal className="text-sm font-semibold text-neutral-500 transition-colors duration-300 group-hover:text-neutral-600 md:col-span-3">{job.when}</p>
                <div className="md:col-span-4">
                  <h3 data-reveal className="text-3xl font-medium tracking-[-0.01em] text-neutral-100 transition-colors duration-300 group-hover:text-black">{job.role}</h3>
                  <p data-reveal className="mt-1 font-medium text-neutral-400 transition-colors duration-300 group-hover:text-neutral-700">{job.where}</p>
                </div>
                <ul className="space-y-2 leading-7 text-neutral-400 transition-colors duration-300 group-hover:text-neutral-800 md:col-span-5">
                  {job.points.map((point, i) => <li key={i} data-reveal>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      {/* Cursor thumbnail (experience hover) */}
      <div ref={thumbRef}
        className={"pointer-events-none fixed left-0 top-0 z-40 hidden h-[190px] w-[280px] overflow-hidden shadow-2xl transition-opacity duration-200 lg:block " + (hoverJob === null ? "opacity-0" : "opacity-100")}
        aria-hidden="true">
        {hoverJob !== null && (
          <div className={"flex h-full flex-col justify-between bg-gradient-to-br p-5 " + jobs[hoverJob].panel}>
            <p className={microLabel + " text-neutral-400"}>{jobs[hoverJob].when}</p>
            <div>
              <p className="font-serif text-2xl italic text-neutral-100">{jobs[hoverJob].role}</p>
              <p className="mt-1 text-sm text-neutral-400">{jobs[hoverJob].where}</p>
            </div>
          </div>
        )}
      </div>

      {/* ---------- EDUCATION (table rows, no cards) ---------- */}
      <section id="education" className={inset + " py-24 md:py-32"}>
        <h2 data-reveal className="text-6xl font-medium tracking-[-0.03em] text-neutral-100 md:text-8xl">
          Education <span className="font-serif italic font-normal">&amp; next step</span>
        </h2>
        <div className="mt-14">
          {[
            { a: "2018 — 2022", b: "BS Software Engineering", c: "NUML Islamabad",
              d: "A software engineering foundation — data structures, databases, and system design — that shows up in how I structure production code today." },
            { a: "Currently", b: "Software Engineer roles", c: profile.title,
              d: "Open to Software Engineer roles — frontend, backend, or full-stack — on a team where I can own features end to end: React interfaces, Node.js and Python/FastAPI backends, REST APIs, PostgreSQL/MongoDB databases, and JWT/RBAC authentication." },
          ].map((row, i) => (
            <div key={i} className={"grid gap-4 border-t px-4 py-10 opacity-80 transition hover:opacity-100 md:grid-cols-12 md:gap-8 md:px-6 " + hairline}>
              <p data-reveal className="text-sm font-semibold text-neutral-500 md:col-span-3">{row.a}</p>
              <div className="md:col-span-4">
                <h3 data-reveal className="text-3xl font-medium text-neutral-100">{row.b}</h3>
                <p data-reveal className="mt-1 font-medium text-neutral-400">{row.c}</p>
              </div>
              <p data-reveal className="leading-7 text-neutral-400 md:col-span-5">{row.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CONTACT (light sheet) ---------- */}
      <section id="contact" className="px-3 pt-10 md:px-5">
        <div className="rounded-b-[48px] rounded-t-[28px] bg-[#f2f0eb] px-6 py-20 text-black md:px-14 md:py-28 lg:px-24">
          <p data-reveal className={microLabel + " text-neutral-500"}>Contact</p>
          <h2 data-reveal="blur" className="mt-8 max-w-5xl text-[13vw] font-medium leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Have a role in mind? Let&rsquo;s <span className="font-serif italic font-normal tracking-normal">talk</span>
          </h2>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-8 text-neutral-600">
            Open to Software Engineer roles — frontend, backend, or full-stack.
            Available to start with honest timelines and a clear plan.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a href={"mailto:" + profile.email + "?subject=Software%20Engineer%20opportunity"}
              className="break-all text-xl font-semibold text-black underline decoration-[#E30613] decoration-2 underline-offset-8 md:text-2xl">
              {profile.email}
            </a>
            <button onClick={copyEmail} className="text-sm font-semibold text-neutral-600 underline underline-offset-4 hover:text-black">
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
          <div className={"mt-14 flex flex-wrap gap-10 border-t border-black/10 pt-8 text-black " + microLabel}>
            <RollLink href={profile.github} text="GitHub" external />
            <RollLink href={profile.linkedin} text="LinkedIn" external />
            <RollLink href={"mailto:" + profile.email} text="Email" />
            <RollLink href="#top" text="Back to top ↑" />
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="relative overflow-hidden px-5 pt-16 md:px-10 lg:px-24">
        {/* Faded red dotted curves at the sides (abstract, original) */}
        <svg className="pointer-events-none absolute -left-10 top-0 h-full w-64 opacity-40" viewBox="0 0 200 500" preserveAspectRatio="none" aria-hidden="true">
          <path d="M180 0 C 40 140, 40 320, 180 500" fill="none" stroke="#E30613" strokeWidth="3" strokeDasharray="1 14" strokeLinecap="round" />
        </svg>
        <svg className="pointer-events-none absolute -right-10 top-0 h-full w-64 opacity-40" viewBox="0 0 200 500" preserveAspectRatio="none" aria-hidden="true">
          <path d="M20 0 C 160 140, 160 320, 20 500" fill="none" stroke="#E30613" strokeWidth="3" strokeDasharray="1 14" strokeLinecap="round" />
        </svg>
        <div className="relative flex flex-wrap items-start justify-between gap-10">
          <div className="font-bold leading-7 text-neutral-200">
            <a href={"mailto:" + profile.email} className="block hover:text-white">{profile.email}</a>
            <span data-reveal className="text-neutral-500">© {new Date().getFullYear()} {profile.name}</span>
          </div>
          <div className={"flex flex-col items-center gap-3 font-bold text-neutral-200 " + microLabel}>
            <RollLink href={profile.github} text="GitHub" external />
            <RollLink href={profile.linkedin} text="LinkedIn" external />
            <RollLink href={"mailto:" + profile.email} text="Email" />
          </div>
          <p data-reveal className={"font-bold text-neutral-500 " + microLabel}>{profile.title}</p>
        </div>
        <p className="footer-name relative mt-12 translate-y-[18%] whitespace-nowrap text-center text-[11.5vw] font-medium leading-none tracking-[-0.04em] text-neutral-100" aria-hidden="true">
          Fahad <span className="font-serif italic font-normal tracking-normal">Hussain</span>
          <span className="text-[#E30613]">.</span>
        </p>
      </footer>
    </div>
  );
}
