// ============================================================
// Fahad Hussain — Portfolio (Next.js + Tailwind CSS, simple code)
// ============================================================
// This ONE file contains the whole page: data + design + small logic.
// To change any text on the website, edit the DATA lists below.
// To change colors/spacing, edit the Tailwind classes in the JSX below.
// Tailwind class examples: bg-navy = navy background, text-xl = big text,
// p-4 = padding, flex = row layout, rounded-full = fully round corners.
// ============================================================

// "use client" tells Next.js this page runs in the browser.
// We need it because we use useState (clicking project buttons changes state).
"use client";

// Import useState and useEffect from React.
// useState remembers a value that can change (example: selected project).
// useEffect runs code after the page appears (we use it for GSAP animations).
import { useEffect, useState } from "react";

// Import GSAP: a small animation library. It moves/fades elements smoothly.
import gsap from "gsap";
// Import ScrollTrigger: a GSAP plugin that starts animations on scroll.
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ------------------------------------------------------------
// DATA: edit your content here. No need to touch the design below.
// ------------------------------------------------------------

// Your basic profile information, used in the header, hero, and contact.
const profile = {
  // Your full name.
  name: "Fahad Hussain",
  // Your master title, used everywhere on the page.
  title: "Software Engineer | Full-Stack Developer",
  // Short skills line shown under the big heading.
  skillsLine: "React · Next.js · Node.js · Python · FastAPI",
  // Your small professional photo (your GitHub profile picture).
  photo: "https://avatars.githubusercontent.com/u/47312826?v=4",
  // Your application email address.
  email: "fahadhussainfh07@gmail.com",
  // Link to your GitHub profile.
  github: "https://github.com/fahadhussainf786",
  // Link to your LinkedIn profile.
  linkedin: "https://www.linkedin.com/in/fahad-hussain-5a6669170",
};

// Three big proof cards shown under the hero (like clean stat cards).
// Only true numbers: 1.5+ years, 5+ production apps, ~65% faster search.
// The 10,000+ vectors and 20+ endpoints proof stays in About/Projects below.
const highlights = [
  // Card 1: experience. number = big text, label = uppercase title, sub = small grey line.
  { number: "1.5+", label: "Years of Experience", sub: "Full-stack development" },
  // Card 2: production web applications built and maintained at Mehdi Technologies.
  { number: "5+", label: "Web Applications", sub: "Built and maintained in production" },
  // Card 3: RAG chatbot result, with the under-1-second answer time in the sub line.
  { number: "~65%", label: "Faster Document Search", sub: "Production RAG chatbot, answers under 1 second" },
];

// "What I bring to a team" list in the About section.
const strengths = [
  // Each item: a bold title, then one simple sentence.
  { title: "End-to-end ownership", text: "Interface, APIs, database, and deployment-ready code — one developer, whole feature." },
  { title: "Production AI / RAG", text: "Chunking, embeddings, vector search, and LLM pipelines that run in production, not just demos." },
  { title: "Secure APIs", text: "REST design with JWT authentication and role-based access control (RBAC)." },
  { title: "Solid data layer", text: "PostgreSQL, MongoDB, and Supabase — modelled for the product, not just the prototype." },
];

// Tech Stack: 4 groups. Each group has a title and a list of skill names.
const techGroups = [
  // Group 1: main development skills.
  { title: "Full Stack Development", skills: ["React", "Next.js", "JavaScript", "Node.js", "Express.js", "Python", "FastAPI", "Vite", "Tailwind CSS", "HTML", "CSS"] },
  // Group 2: AI skills.
  { title: "AI Engineering & Tools", skills: ["LangChain", "RAG", "FAISS", "LLMs", "Embeddings", "LLM Pipelines"] },
  // Group 3: databases.
  { title: "Databases", skills: ["PostgreSQL", "MongoDB", "Supabase", "SQL"] },
  // Group 4: tools and authentication.
  { title: "Tools & Auth", skills: ["Git", "GitHub", "GitHub Actions", "JWT", "RBAC", "REST APIs", "Railway", "Vercel"] },
];

// Work experience: newest job first.
const jobs = [
  {
    // Date range shown on the left.
    when: "Nov 2025 — May 2026",
    // Job title.
    role: "Full-Stack Developer",
    // Company name and city.
    where: "Mehdi Technologies · Islamabad",
    // Bullet points. Each string becomes one bullet line.
    points: [
      "Sole full-stack developer, owning production features end to end — frontend, backend APIs, and database.",
      "Developed and maintained 5+ web applications using React, Next.js, Node.js, Express.js, and FastAPI.",
      "Built & deployed AI chatbots, including a production document chatbot with LangChain and FAISS (10,000+ vectors) that cut manual document search by about 65% with answers in under 1 second.",
    ],
  },
  {
    // Date range for the internship.
    when: "Dec 2023 — May 2024",
    // Job title.
    role: "Intern",
    // Company name.
    where: "Code Alpha",
    // Bullet points for this job.
    points: [
      "Built a Python/FastAPI Shopify store scraper, applying clean code principles and software development best practices.",
      "Collaborated through production-style code reviews and delivery timelines.",
    ],
  },
  {
    // Date range for independent work.
    when: "Mar 2022 — Jun 2023",
    // Job title.
    role: "Independent Full-Stack Development",
    // Where this work was done.
    where: "Independent",
    // Bullet points for this period.
    points: [
      "Designed and built full-stack web applications across frontend, backend APIs, and databases.",
      "Built the foundation in React, Node.js, and Python that later production work stands on.",
    ],
  },
];

// Projects: shown one at a time with Previous / Next buttons.
const projects = [
  {
    // Project name.
    title: "RAG AI Document Chatbot",
    // Small label above the title.
    kind: "Production · Mehdi Technologies",
    // Short description on the card.
    desc: "An AI assistant that answers questions from company documents — 10,000+ FAISS vectors, ~65% less manual search, answers in under 1 second.",
    // Long description shown when "See Details" is clicked.
    details: "Documents are split into 512-token chunks, embedded, and indexed in FAISS with 10,000+ vectors. LangChain connects retrieval and generation so every answer is grounded in the source material. In production it cut manual document search time by about 65%, with answers returned in under 1 second.",
    // Tech line shown on the card.
    tech: "Python · LangChain · RAG · FAISS · Embeddings · LLM pipelines",
    // Project link (real GitHub repo).
    url: "https://github.com/fahadhussainf786/Fullstack-Rag-AI-chatbot",
    // Button text: this link opens the project repo on GitHub.
    linkLabel: "View on GitHub ↗",
    // Card header color (Tailwind gradient classes).
    color: "from-blue-700 to-navy",
  },
  {
    // Project name.
    title: "Multi-Portal Application",
    // Small label above the title.
    kind: "Production · Mehdi Technologies",
    // Short description on the card.
    desc: "Multiple user portals from one backend — 20+ REST endpoints secured with JWT authentication and role-based access control.",
    // Long description for See Details.
    details: "A platform serving multiple user portals from one backend. It exposes 20+ REST endpoints secured with JWT authentication and role-based access control (RBAC), backed by a PostgreSQL data model designed around each portal's permissions, so every role sees exactly what it should — nothing more.",
    // Tech line on the card.
    tech: "React · FastAPI · PostgreSQL · REST APIs · JWT / RBAC",
    // Project link (GitHub profile; no public repo for this one).
    url: "https://github.com/fahadhussainf786",
    // Button text: this project has no public repo, so say so honestly.
    linkLabel: "GitHub profile ↗",
    // Card header color.
    color: "from-teal-700 to-navy",
  },
  {
    // Project name.
    title: "WorkSphere Team Workspace",
    // Small label above the title.
    kind: "Personal project",
    // Short description on the card.
    desc: "A visual team project management platform — shared workspaces, tasks, and progress in one place.",
    // Long description for See Details.
    details: "WorkSphere is a team workspace web application for organising work together: teams create workspaces, break work into tasks, and track progress in one shared place. Built with Next.js, React, and Tailwind CSS.",
    // Tech line on the card.
    tech: "Next.js · React · Tailwind CSS · Workspaces · Task management",
    // Visit Site link (real GitHub repo).
    url: "https://github.com/fahadhussainf786/Worksphere-team-management-webapp",
    // Button text: this link opens the project repo on GitHub.
    linkLabel: "View on GitHub ↗",
    // Card header color.
    color: "from-violet-700 to-navy",
  },
  {
    // Project name.
    title: "Service Booking System",
    // Small label above the title.
    kind: "Personal project",
    // Short description on the card.
    desc: "A complete booking platform — React/Vite frontend, Express and MongoDB backend, JWT auth, and a no-double-booking check.",
    // Long description for See Details.
    details: "A complete booking platform built end to end: a React/Vite frontend, an Express and MongoDB backend, and JWT authentication. The services and bookings API includes a no-double-booking check, so two customers can never claim the same slot — the rule is enforced in the API, not just the interface.",
    // Tech line on the card.
    tech: "React · Vite · Express · MongoDB · JWT",
    // Visit Site link (GitHub profile).
    url: "https://github.com/fahadhussainf786",
    // Button text: this project has no public repo, so say so honestly.
    linkLabel: "GitHub profile ↗",
    // Card header color.
    color: "from-amber-600 to-navy",
  },
  {
    // Project name.
    title: "Shopify Store Scraper",
    // Small label above the title.
    kind: "Code Alpha",
    // Short description on the card.
    desc: "A Python/FastAPI service that scrapes Shopify store products and exports clean, structured data as CSV.",
    // Long description for See Details.
    details: "A Python/FastAPI service that scrapes Shopify store data and serves it back as clean, structured responses — turning messy storefront pages into product data other tools can use, with CSV export for spreadsheets and analysis.",
    // Tech line on the card.
    tech: "Python · FastAPI · REST APIs · CSV export",
    // Visit Site link (real GitHub repo).
    url: "https://github.com/fahadhussainf786/Shopify-store-scraper-webapp",
    // Button text: this link opens the project repo on GitHub.
    linkLabel: "View on GitHub ↗",
    // Card header color.
    color: "from-green-700 to-navy",
  },
];

// ------------------------------------------------------------
// PAGE COMPONENT: everything the visitor sees.
// ------------------------------------------------------------

// Home is the main component. Next.js shows it at the "/" address.
export default function Home() {
  // current = index (0,1,2...) of the project shown in the carousel.
  // setCurrent = function to change it. Start at 0 = first project.
  const [current, setCurrent] = useState(0);
  // showDetails = true/false: is the long project description open?
  const [showDetails, setShowDetails] = useState(false);
  // copied = true for 2 seconds after the Copy email button is clicked.
  const [copied, setCopied] = useState(false);

  // project = the currently selected project object from the list above.
  const project = projects[current];

  // ------------------------------------------------------------
  // GSAP ANIMATIONS: a different gentle style for each section.
  // Content is visible by default. GSAP only adds movement in the
  // browser, so if JavaScript fails, everything still shows.
  // ------------------------------------------------------------
  // useEffect runs once after the page first appears on screen.
  useEffect(() => {
    // Check the visitor's device setting for reduced motion.
    // If they asked for less animation, we skip GSAP completely.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // If reduced motion is on, stop here. Page stays clean and still.
    if (reduceMotion) return;

    // Register ScrollTrigger so GSAP knows how to watch scrolling.
    gsap.registerPlugin(ScrollTrigger);

    // gsap.context collects all animations so we can clean them up later.
    const ctx = gsap.context(() => {
      // HERO: profile card + heading fade up gently, one after the other.
      // gsap.from = animate FROM these values TO the normal position.
      gsap.from(".gs-hero", {
        // Start fully transparent.
        opacity: 0,
        // Start 28px lower, then rise into place.
        y: 28,
        // Each animation lasts 0.9 seconds.
        duration: 0.9,
        // ease-out style: fast start, soft landing. No bounce.
        ease: "power3.out",
        // Wait 0.15s between the two hero pieces (stagger effect).
        stagger: 0.15,
      });

      // METRIC CARDS: slide up one by one when scrolled into view.
      gsap.from(".gs-metric", {
        // Start transparent.
        opacity: 0,
        // Start 36px lower.
        y: 36,
        // Slightly smaller at start, grows to normal size.
        scale: 0.97,
        // Duration in seconds.
        duration: 0.8,
        // Soft landing ease.
        ease: "power3.out",
        // Cards appear one after another, 0.15s apart.
        stagger: 0.15,
        // ScrollTrigger: start when card top reaches 88% of screen height.
        scrollTrigger: { trigger: ".gs-metric", start: "top 88%" },
      });

      // SECTION HEADINGS: simple fade-up, same calm style everywhere.
      // toArray turns all heading elements into a list we can loop over.
      gsap.utils.toArray(".gs-heading").forEach((heading) => {
        // Animate this one heading.
        gsap.from(heading, {
          // Start transparent.
          opacity: 0,
          // Start 24px lower.
          y: 24,
          // Duration in seconds.
          duration: 0.8,
          // Soft landing ease.
          ease: "power3.out",
          // Start when this heading scrolls near the bottom of the screen.
          scrollTrigger: { trigger: heading, start: "top 90%" },
        });
      });

      // ABOUT LEFT: text slides in from the left.
      gsap.from(".gs-about", {
        // Start transparent.
        opacity: 0,
        // Start 40px to the left.
        x: -40,
        // Duration in seconds.
        duration: 0.9,
        // Soft landing ease.
        ease: "power3.out",
        // Start when the About text scrolls into view.
        scrollTrigger: { trigger: ".gs-about", start: "top 85%" },
      });

      // ABOUT RIGHT: strengths list slides in from the right (different side).
      gsap.from(".gs-about-right", {
        // Start transparent.
        opacity: 0,
        // Start 40px to the right.
        x: 40,
        // Duration in seconds.
        duration: 0.9,
        // Soft landing ease.
        ease: "power3.out",
        // Start when the strengths list scrolls into view.
        scrollTrigger: { trigger: ".gs-about-right", start: "top 85%" },
      });

      // TECH STACK PANEL: whole dark panel fades up first.
      gsap.from(".gs-panel", {
        // Start transparent.
        opacity: 0,
        // Start 32px lower.
        y: 32,
        // Duration in seconds.
        duration: 0.9,
        // Soft landing ease.
        ease: "power3.out",
        // Start when the panel scrolls into view.
        scrollTrigger: { trigger: ".gs-panel", start: "top 85%" },
      });

      // TECH TILES: small tiles pop in with a quick stagger (different style).
      gsap.from(".gs-tech", {
        // Start transparent.
        opacity: 0,
        // Start at 85% size, grow to 100%.
        scale: 0.85,
        // Short duration because tiles are small.
        duration: 0.45,
        // Soft landing ease.
        ease: "power2.out",
        // Tiny 0.03s gap between tiles creates a wave effect.
        stagger: 0.03,
        // Start when the panel scrolls into view.
        scrollTrigger: { trigger: ".gs-panel", start: "top 80%" },
      });

      // EXPERIENCE JOBS: alternate sides — job 1 from left, job 2 from right, job 3 left.
      gsap.utils.toArray(".gs-job").forEach((job, index) => {
        // Animate this one job row.
        gsap.from(job, {
          // Start transparent.
          opacity: 0,
          // Even index (0,2) from left (-36), odd index (1) from right (+36).
          x: index % 2 === 0 ? -36 : 36,
          // Duration in seconds.
          duration: 0.85,
          // Soft landing ease.
          ease: "power3.out",
          // Start when this job scrolls into view.
          scrollTrigger: { trigger: job, start: "top 88%" },
        });
      });

      // PROJECT CARD: fade and rise when the Projects section appears.
      gsap.from("#project-card", {
        // Start transparent.
        opacity: 0,
        // Start 40px lower.
        y: 40,
        // Duration in seconds.
        duration: 0.9,
        // Soft landing ease.
        ease: "power3.out",
        // Start when the card scrolls into view.
        scrollTrigger: { trigger: "#project-card", start: "top 85%" },
      });

      // EDUCATION: degree card + next-step text fade up one after the other.
      gsap.from(".gs-edu", {
        // Start transparent.
        opacity: 0,
        // Start 32px lower.
        y: 32,
        // Duration in seconds.
        duration: 0.85,
        // Soft landing ease.
        ease: "power3.out",
        // Second block follows 0.15s after the first.
        stagger: 0.15,
        // Start when the first education block scrolls into view.
        scrollTrigger: { trigger: ".gs-edu", start: "top 88%" },
      });

      // CONTACT BOX: gentle scale-up, a calm final section style.
      gsap.from(".gs-contact", {
        // Start transparent.
        opacity: 0,
        // Start at 97% size, grow to full size.
        scale: 0.97,
        // Start slightly lower too.
        y: 24,
        // Duration in seconds.
        duration: 0.9,
        // Soft landing ease.
        ease: "power3.out",
        // Start when the contact box scrolls into view.
        scrollTrigger: { trigger: ".gs-contact", start: "top 88%" },
      });
    });

    // Cleanup: when the page component is removed, undo all animations.
    // This stops duplicate animations if the page re-renders.
    return () => ctx.revert();
  }, []); // Empty list [] means: run this effect only once, on first load.

  // PROJECT CHANGE ANIMATION: runs every time "current" project changes.
  useEffect(() => {
    // Respect reduced-motion setting here too.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Find the project card element by its id.
    const card = document.getElementById("project-card");
    // If the card is not on screen yet, do nothing.
    if (!card) return;
    // fromTo = animate FROM first values TO second values.
    gsap.fromTo(
      // The element to animate.
      card,
      // Start: slightly transparent and 18px to the right.
      { opacity: 0.35, x: 18 },
      // End: fully visible in normal place, 0.45 seconds, soft ease.
      { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [current]); // [current] means: re-run whenever the selected project changes.

  // This function runs when the "Next" arrow is clicked.
  function nextProject() {
    // Move to the next index. "% projects.length" wraps back to 0 at the end.
    // Example: current 4, length 5 -> (4 + 1) % 5 = 0 (first project again).
    setCurrent((current + 1) % projects.length);
    // Close the details text when changing project.
    setShowDetails(false);
  }

  // This function runs when the "Previous" arrow is clicked.
  function prevProject() {
    // Move back one. Adding length first keeps the number positive.
    // Example: current 0 -> (0 - 1 + 5) % 5 = 4 (last project).
    setCurrent((current - 1 + projects.length) % projects.length);
    // Close the details text when changing project.
    setShowDetails(false);
  }

  // This function runs when a dot under the carousel is clicked.
  // "index" is the number of the dot that was clicked.
  function goToProject(index) {
    // Show the project with that index.
    setCurrent(index);
    // Close the details text when changing project.
    setShowDetails(false);
  }

  // This function runs when "Copy email" is clicked.
  async function copyEmail() {
    // "try" means: attempt this, and if it fails, run the "catch" part.
    try {
      // Ask the browser to copy the email text to the clipboard.
      // "await" means wait until copying is finished.
      await navigator.clipboard.writeText(profile.email);
      // Show "Copied" on the button.
      setCopied(true);
      // After 2000 milliseconds (2 seconds), change the button back.
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // If copying failed (old browser), do nothing. Email is visible anyway.
      setCopied(false);
    }
  }

  // Everything inside return (...) is JSX: HTML-like code React renders.
  // className is used instead of class (class is a reserved word in JavaScript).
  return (
    // Outer wrapper div for the whole page.
    <div>
      {/* ---------- HEADER: top bar, stays visible while scrolling ---------- */}
      {/* sticky top-0 = sticks to top. z-10 = stays above other content. */}
      {/* border-b = bottom border line. bg-white/90 = slightly see-through white. */}
      {/* backdrop-blur = blur effect behind the header. */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        {/* Inner container: max-w-5xl = max width, mx-auto = center it, px-5 = side padding. */}
        {/* flex = row layout. items-center = vertical center. justify-between = spread apart. */}
        {/* py-3 = top/bottom padding. */}
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          {/* Left side: photo + name. href="#top" scrolls to page top. */}
          <a href="#top" className="flex items-center gap-3">
            {/* Small round photo. h-10 w-10 = 40px size. rounded-full = circle. */}
            {/* object-cover = crop photo to fill the circle without stretching. */}
            <img src={profile.photo} alt="Fahad Hussain" className="h-10 w-10 rounded-full object-cover" />
            {/* Name in bold navy text. */}
            <span className="font-bold text-navy">{profile.name}</span>
          </a>
          {/* Middle navigation links. hidden on small phones, flex row on md screens and up. */}
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            {/* Each link scrolls to a section id further down the page. */}
            <a href="#about" className="transition hover:text-accent">About</a>
            <a href="#skills" className="transition hover:text-accent">Skills</a>
            <a href="#experience" className="transition hover:text-accent">Experience</a>
            <a href="#projects" className="transition hover:text-accent">Projects</a>
            <a href="#education" className="transition hover:text-accent">Education</a>
          </nav>
          {/* Right side: Contact button. bg-navy = navy background, text-white = white text. */}
          {/* rounded-full = pill shape. px-4 py-2 = padding. hover:bg-accent = blue on hover. */}
          <a href="#contact" className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent">
            Contact
          </a>
        </div>
      </header>

      {/* ---------- HERO: first big section ---------- */}
      {/* id="top" is the target of the logo link. fade-up = our CSS animation. */}
      <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16">
        {/* Grid: 1 column on phone, 3 columns on large screens (lg:grid-cols-3). */}
        {/* gap-10 = space between columns. */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Left column: profile card. lg:col-span-1 = takes 1 of 3 columns. */}
          <aside className="gs-hero rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm">
            {/* Photo, name, title in a row. */}
            <div className="flex items-center gap-4">
              {/* Bigger round photo: h-20 w-20 = 80px. */}
              <img src={profile.photo} alt="Portrait of Fahad Hussain" className="h-20 w-20 rounded-full object-cover" />
              {/* Name and title stacked vertically. */}
              <div>
                {/* Name, bold navy. */}
                <p className="text-lg font-bold text-navy">{profile.name}</p>
                {/* Title, smaller grey text. */}
                <p className="text-sm text-slate-500">{profile.title}</p>
              </div>
            </div>
            {/* Status rows. mt-6 = margin top. space-y-3 = vertical gap between rows. */}
            <div className="mt-6 space-y-3 text-sm">
              {/* Row 1: status. flex justify-between = label left, value right. */}
              <div className="flex justify-between border-b border-slate-100 pb-3">
                {/* Label in grey. */}
                <span className="text-slate-400">Status</span>
                {/* Value with a green dot. items-center = align dot and text. */}
                <span className="flex items-center gap-2 font-semibold text-navy">
                  {/* Green dot: h-2 w-2 size, rounded-full circle, bg-green-500 color. */}
                  <span className="h-2 w-2 rounded-full bg-green-500"></span>
                  Open to work
                </span>
              </div>
              {/* Row 2: degree. */}
              <div className="flex justify-between">
                {/* Label in grey. */}
                <span className="text-slate-400">Degree</span>
                {/* Value in bold navy. */}
                <span className="font-semibold text-navy">BS Software Eng.</span>
              </div>
            </div>
            {/* Profile links row: GitHub, LinkedIn, Email. */}
            {/* mt-6 margin top, flex row, gap-2 spacing, text-sm small text. */}
            <div className="mt-6 flex gap-2 text-sm font-semibold">
              {/* GitHub link. target="_blank" opens a new tab. rel protects the page. */}
              <a href={profile.github} target="_blank" rel="noopener" className="rounded-full border border-slate-300 px-3 py-1 transition hover:border-accent hover:text-accent">GitHub</a>
              {/* LinkedIn link, same style. */}
              <a href={profile.linkedin} target="_blank" rel="noopener" className="rounded-full border border-slate-300 px-3 py-1 transition hover:border-accent hover:text-accent">LinkedIn</a>
              {/* Email link. mailto: opens the visitor's email app. */}
              <a href={"mailto:" + profile.email} className="rounded-full border border-slate-300 px-3 py-1 transition hover:border-accent hover:text-accent">Email</a>
            </div>
          </aside>

          {/* Right area: big heading. lg:col-span-2 = takes 2 of 3 columns. */}
          <div className="gs-hero lg:col-span-2">
            {/* Small label above heading. tracking-widest = wide letter spacing. */}
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Fahad Hussain — Portfolio</p>
            {/* Main heading. font-serif = elegant font. text-5xl/6xl = very big. */}
            {/* leading-tight = tight line spacing. text-navy = navy color. */}
            <h1 className="mt-4 font-serif text-5xl leading-tight text-navy md:text-6xl">
              Software Engineer <span className="text-accent">|</span> Full-Stack Developer
            </h1>
            {/* Skills line under heading. */}
            <p className="mt-4 text-lg font-medium text-slate-500">{profile.skillsLine}</p>
            {/* Intro paragraph. max-w-2xl limits width so lines stay readable. */}
            <p className="mt-5 max-w-2xl text-[17px] leading-8 text-slate-600">
              I&rsquo;m a Software Engineer building web applications end to end — frontend interfaces,
              backend APIs, databases, and authentication — and shipping production features that hold up in real use.
            </p>
            {/* Buttons row. mt-8 margin top, flex row, gap-3 spacing. */}
            <div className="mt-8 flex flex-wrap gap-3">
              {/* Solid navy button linking to projects. */}
              <a href="#projects" className="rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-accent">View my work →</a>
              {/* Outline button linking to contact. */}
              <a href="#contact" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-navy transition hover:border-accent hover:text-accent">Get in touch</a>
            </div>
          </div>
        </div>

        {/* Proof cards row: 1 column on phone, 3 clean cards on medium screens and up. */}
        {/* mt-16 = margin top. gap-5 = space between cards. */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {/* .map loops over the highlights list and creates one card per item. */}
          {highlights.map((item, index) => (
            // key helps React track list items. gs-metric is the GSAP animation hook.
            // rounded-3xl = soft round corners. bg-slate-50 = very light grey card.
            // border-slate-200/70 = soft light border. p-8 = comfortable inner padding.
            <div key={index} className="gs-metric rounded-3xl border border-slate-200/70 bg-slate-50 p-8">
              {/* Big bold number, like the reference card style but our true number. */}
              <p className="text-5xl font-extrabold tracking-tight text-navy">{item.number}</p>
              {/* Uppercase label under the number. tracking-wide = spaced letters. */}
              <p className="mt-3 text-sm font-bold uppercase tracking-wide text-navy">{item.label}</p>
              {/* Small grey sub line explaining the number in simple words. */}
              <p className="mt-1.5 text-sm leading-6 text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      {/* id="about" is the target of the About nav link. bg-soft = light background. */}
      <section id="about" className="bg-soft">
        {/* Centered container with vertical padding py-20. */}
        <div className="mx-auto max-w-5xl px-6 py-24">
          {/* Small section label: number + name. */}
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">01 — Profile</p>
          {/* Section heading. */}
          <h2 className="gs-heading mt-3 font-serif text-4xl text-navy md:text-5xl">About Me</h2>
          {/* Lead line under heading. */}
          <p className="mt-3 text-xl text-slate-500">Building products end to end.</p>
          {/* Two columns on large screens: text left, strengths right. */}
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            {/* Left column: paragraphs. space-y-5 = gap between paragraphs. */}
            <div className="space-y-5 text-[17px] leading-8 text-slate-600">
              {/* Serif lead paragraph. */}
              <p className="font-serif text-2xl leading-snug text-navy">
                I build complete web products — from the first screen users see
                to the APIs and database behind it — and ship them to production.
              </p>
              {/* Normal paragraph. <strong> makes words bold. */}
              <p>
                As the sole full-stack developer at Mehdi Technologies, I owned features
                end to end. A <strong>Software Engineer</strong> building web applications — frontend
                interfaces, backend APIs, databases, and authentication. I have worked with a variety
                of technologies, but mostly I build with <strong>React, Node.js, Express, Python, and FastAPI</strong> —
                and I&rsquo;m not attached to any particular stack.
              </p>
              {/* Normal paragraph. */}
              <p>
                The most important part of software development is understanding the problem and
                choosing the right tools to build <strong>scalable, reliable solutions</strong>. That includes
                an AI document chatbot that answers in under a second, in production.
              </p>
            </div>
            {/* Right column: strengths list. gs-about-right slides in from the right. */}
            <div className="gs-about-right">
              {/* Small heading above the list. */}
              <h3 className="text-lg font-bold text-navy">What I bring to a team</h3>
              {/* Numbered list. mt-5 margin top, space-y-5 gaps. */}
              <ol className="mt-5 space-y-5">
                {/* Loop over strengths. index + 1 gives numbers 1,2,3,4. */}
                {strengths.map((item, index) => (
                  // One list row: number circle + text. flex row, gap-4 spacing.
                  <li key={index} className="flex gap-4">
                    {/* Number circle: fixed size, navy bg, white number, centered. */}
                    {/* shrink-0 stops the circle from squashing on small screens. */}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    {/* Title bold navy, then normal text after it. */}
                    <p className="leading-8 text-slate-600">
                      <strong className="text-navy">{item.title}. </strong>
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TECH STACK ---------- */}
      {/* id="skills" is the target of the Skills nav link. */}
      <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
        {/* Small section label. */}
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">02 — Skills</p>
        {/* Giant heading, like the old design but simple. */}
        <h2 className="gs-heading mt-3 font-serif text-5xl tracking-tight text-navy md:text-7xl">
          TECH <span className="text-accent">STACK</span>
        </h2>
        {/* Lead sentence under heading. */}
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-500">
          The tools I reach for to design, build, and ship complete products — frontend interfaces,
          backend APIs, databases, and production AI.
        </p>
        {/* Dark navy panel holding the 4 skill groups. rounded-3xl = big round corners. */}
        <div className="gs-panel mt-12 rounded-3xl bg-navy p-8 md:p-10">
          {/* Grid: 1 column phone, 2 columns small screens, 4 columns large. */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Loop over the 4 tech groups. */}
            {techGroups.map((group, groupIndex) => (
              // One group column.
              <div key={groupIndex}>
                {/* Group title in white. */}
                <h3 className="font-bold text-white">{group.title}</h3>
                {/* Thin blue line under title: h-0.5 height, w-10 width. */}
                <div className="mt-3 h-0.5 w-10 bg-accent"></div>
                {/* Skill tiles: 2 per row. mt-5 margin top, gap-2 spacing. */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {/* Loop over skill names inside this group. */}
                  {group.skills.map((skill, skillIndex) => (
                    // One tile: light border, centered small white text.
                    // hover:border-accent = border turns blue on mouse hover.
                    // transition = animate the color change smoothly.
                    <div
                      key={skillIndex}
                      className="gs-tech rounded-xl border border-white/15 px-2 py-3 text-center text-xs font-semibold uppercase tracking-wide text-white transition hover:border-accent hover:text-blue-300"
                    >
                      {/* The skill name text. */}
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      {/* id="experience" is the target of the Experience nav link. bg-soft background. */}
      <section id="experience" className="bg-soft">
        {/* Centered container. */}
        <div className="mx-auto max-w-5xl px-6 py-24">
          {/* Small section label. */}
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">03 — Experience</p>
          {/* Section heading. */}
          <h2 className="gs-heading mt-3 font-serif text-4xl text-navy md:text-5xl">Work experience.</h2>
          {/* Jobs list. mt-12 margin top, space-y-12 big gaps between jobs. */}
          <div className="mt-12 space-y-12">
            {/* Loop over jobs. */}
            {jobs.map((job, jobIndex) => (
              // One job: date column + content column on medium screens and up.
              // md:grid-cols-4 = 4 columns; date takes 1, content takes 3.
              <article key={jobIndex} className="gs-job grid gap-4 border-b border-slate-200 pb-12 md:grid-cols-4">
                {/* Date text, small and grey, semibold. */}
                <p className="text-sm font-semibold text-slate-400">{job.when}</p>
                {/* Job content takes the other 3 columns. */}
                <div className="md:col-span-3">
                  {/* Job title. */}
                  <h3 className="text-2xl font-bold text-navy">{job.role}</h3>
                  {/* Company line in blue. */}
                  <p className="mt-1 font-medium text-accent">{job.where}</p>
                  {/* Bullet list. list-disc = bullet dots. pl-5 = left padding for dots. */}
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-8 text-slate-600">
                    {/* Loop over bullet points of this job. */}
                    {job.points.map((point, pointIndex) => (
                      // One bullet line.
                      <li key={pointIndex}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      {/* id="projects" is the target of the Projects nav link and hero button. */}
      <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
        {/* Small section label. */}
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">04 — Projects</p>
        {/* Section heading with italic blue word. */}
        <h2 className="gs-heading mt-3 font-serif text-4xl text-navy md:text-5xl">
          My <em className="text-accent">Projects</em>
        </h2>
        {/* Lead sentence. */}
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-500">
          Real systems, real constraints — production AI, secure multi-portal platforms,
          and complete full-stack builds. Use the arrows or dots to browse.
        </p>

        {/* Carousel row: Previous button, project card, Next button. */}
        {/* items-stretch = buttons same height as card. gap-3 spacing. */}
        <div className="mt-10 flex items-stretch gap-3">
          {/* Previous button. onClick runs prevProject when clicked. */}
          {/* aria-label helps screen readers describe the button. */}
          <button
            onClick={prevProject}
            aria-label="Previous project"
            className="w-11 shrink-0 rounded-full border border-slate-300 text-2xl text-navy transition hover:border-accent hover:text-accent"
          >
            ‹
          </button>

          {/* Project card. flex-1 = takes all remaining width. */}
          {/* overflow-hidden = header color stays inside rounded corners. */}
          {/* shadow-sm = soft shadow. transition + hover:shadow-md = shadow grows on hover. */}
          <article id="project-card" className="flex-1 overflow-hidden rounded-3xl border border-slate-200 shadow-sm transition hover:shadow-md">
            {/* Card header: gradient color area. bg-gradient-to-r = left-to-right gradient. */}
            {/* project.color adds the two gradient colors, e.g. from-blue-700 to-navy. */}
            <div className={"bg-gradient-to-r p-8 " + project.color}>
              {/* Small kind label in light blue-white. */}
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">{project.kind}</p>
              {/* Project title in big white serif. */}
              <h3 className="mt-2 font-serif text-3xl text-white md:text-4xl">{project.title}</h3>
              {/* Counter like "1 / 5". current + 1 because counting starts at 0 in code. */}
              <p className="mt-3 text-sm text-blue-200">{current + 1} / {projects.length}</p>
            </div>
            {/* Card body with white background. */}
            <div className="p-8">
              {/* Short description. */}
              <p className="text-[17px] leading-8 text-slate-600">{project.desc}</p>
              {/* Tech line, small grey. */}
              <p className="mt-4 text-sm font-medium text-slate-400">{project.tech}</p>

              {/* Details text: only shown when showDetails is true. */}
              {/* This is a condition: showDetails && (...) means "if true, show this". */}
              {showDetails && (
                // Long description in a light box.
                <p className="mt-5 rounded-2xl bg-soft p-5 leading-8 text-slate-600">
                  {project.details}
                </p>
              )}

              {/* Buttons row. flex-wrap allows wrapping on small phones. */}
              <div className="mt-7 flex flex-wrap gap-3">
                {/* Project link: opens GitHub in a new tab. Text comes from linkLabel. */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full bg-navy px-5 py-2.5 font-semibold text-white transition hover:bg-accent"
                >
                  {project.linkLabel}
                </a>
                {/* See Details button: toggles showDetails true/false. */}
                {/* !showDetails means "the opposite of current value". */}
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="rounded-full border border-slate-300 px-5 py-2.5 font-semibold text-navy transition hover:border-accent hover:text-accent"
                >
                  {/* Button text changes depending on state. */}
                  {/* condition ? textIfTrue : textIfFalse */}
                  {showDetails ? "Hide Details" : "See Details"}
                </button>
              </div>
            </div>
          </article>

          {/* Next button. onClick runs nextProject when clicked. */}
          <button
            onClick={nextProject}
            aria-label="Next project"
            className="w-11 shrink-0 rounded-full border border-slate-300 text-2xl text-navy transition hover:border-accent hover:text-accent"
          >
            ›
          </button>
        </div>

        {/* Dots row under carousel, centered. */}
        <div className="mt-6 flex justify-center gap-2">
          {/* Loop over projects to create one dot per project. */}
          {/* We only need the index, so the item is named _item (unused). */}
          {projects.map((_item, index) => (
            // One dot button. Clicking jumps to that project.
            // Active dot is wider (w-8) and blue; others are small grey circles.
            <button
              key={index}
              onClick={() => goToProject(index)}
              aria-label={"Go to project " + (index + 1)}
              className={
                "h-2.5 rounded-full transition-all " +
                (index === current ? "w-8 bg-accent" : "w-2.5 bg-slate-300 hover:bg-slate-400")
              }
            ></button>
          ))}
        </div>

        {/* Link to full GitHub profile, centered. */}
        <p className="mt-10 text-center text-slate-500">
          More code and experiments live on GitHub.{" "}
          {/* {" "} adds a space between text and link. */}
          <a href={profile.github} target="_blank" rel="noopener" className="font-semibold text-accent hover:underline">
            github.com/fahadhussainf786 →
          </a>
        </p>
      </section>

      {/* ---------- EDUCATION ---------- */}
      {/* id="education" is the target of the Education nav link. */}
      <section id="education" className="bg-soft">
        {/* Centered container. */}
        <div className="mx-auto max-w-5xl px-6 py-24">
          {/* Small section label. */}
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">05 — Education</p>
          {/* Section heading. */}
          <h2 className="gs-heading mt-3 font-serif text-4xl text-navy md:text-5xl">Education &amp; next step.</h2>
          {/* Two columns on large screens. */}
          <div className="mt-10 grid gap-12 lg:grid-cols-2">
            {/* Left: degree card. */}
            <div className="gs-edu rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
              {/* Small label. */}
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">Education</p>
              {/* Degree name. */}
              <h3 className="mt-3 text-2xl font-bold text-navy">BS Software Engineering</h3>
              {/* University name. */}
              <p className="mt-1 font-medium text-accent">NUML Islamabad</p>
              {/* Years. */}
              <p className="mt-1 text-sm text-slate-400">2018 — 2022</p>
              {/* Short description. */}
              <p className="mt-5 leading-8 text-slate-600">
                A software engineering foundation — data structures, databases, and system design —
                that shows up in how I structure production code today.
              </p>
            </div>
            {/* Right: currently looking for. gs-edu animates it with the degree card. */}
            <div className="gs-edu">
              {/* Small label. */}
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">Currently looking for</p>
              {/* Big line. */}
              <h3 className="mt-3 font-serif text-3xl text-navy">Software Engineer roles</h3>
              {/* Title line. */}
              <p className="mt-2 font-semibold text-slate-500">{profile.title}</p>
              {/* Description paragraph. */}
              <p className="mt-5 text-[17px] leading-8 text-slate-600">
                Open to Software Engineer roles — frontend, backend, or full-stack — on a team
                where I can own features end to end: React interfaces, Node.js and Python/FastAPI
                backends, REST APIs, PostgreSQL/MongoDB databases, and JWT/RBAC authentication —
                and keep growing as a <strong>Software Engineer</strong> who ships reliable products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      {/* id="contact" is the target of Contact links. */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        {/* Big navy contact box. text-center centers everything inside. */}
        <div className="gs-contact rounded-3xl bg-navy px-6 py-16 text-center md:py-20">
          {/* Small label. */}
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">06 — Contact</p>
          {/* Heading with italic blue word. */}
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
            Let&rsquo;s build something <em className="text-blue-300">reliable.</em>
          </h2>
          {/* Paragraph. mx-auto centers the block, max-w-2xl limits width. */}
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">
            Open to Software Engineer roles — frontend, backend, or full-stack.
            My inbox is open — I&rsquo;ll get back to you with honest timelines and a clear plan.
          </p>
          {/* Buttons row, centered, wraps on phones. */}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {/* Email button: white background, navy text. */}
            {/* ?subject= pre-fills the email subject line. */}
            <a
              href={"mailto:" + profile.email + "?subject=Software%20Engineer%20opportunity"}
              className="rounded-full bg-white px-6 py-3 font-semibold text-navy transition hover:bg-blue-100"
            >
              Email me →
            </a>
            {/* LinkedIn outline button. */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-white"
            >
              Connect on LinkedIn
            </a>
            {/* GitHub outline button. */}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-white"
            >
              View GitHub
            </a>
          </div>
          {/* Email text + copy button row. */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-blue-100">
            {/* The email address as plain text. */}
            <span>{profile.email}</span>
            {/* Copy button runs copyEmail function on click. */}
            <button
              onClick={copyEmail}
              className="rounded-full border border-white/40 px-4 py-1.5 text-sm font-semibold text-white transition hover:border-white"
            >
              {/* Text changes to "Copied ✓" for 2 seconds after click. */}
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      {/* Top border line separates footer from contact section. */}
      <footer className="border-t border-slate-200">
        {/* Footer row: wraps on phones, spread apart on bigger screens. */}
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-slate-500">
          {/* Copyright. new Date().getFullYear() gives current year automatically. */}
          <span>© {new Date().getFullYear()} {profile.name}</span>
          {/* Title in small capital letters. tracking-widest = wide spacing. */}
          <span className="font-semibold uppercase tracking-widest">Software Engineer | Full-Stack Developer</span>
          {/* Back to top link. */}
          <a href="#top" className="font-semibold text-accent hover:underline">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
