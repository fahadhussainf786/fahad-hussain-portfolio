// Project detail page, same for every project.
// Left: title, simple description, tech pills, Visit button.
// Right: small pictures column; scrolling/clicking changes big picture.
"use client";
import { use, useState } from "react";
import { worksphereImage, worksphereGallery } from "../../worksphere-image";

// All projects data for detail pages.
const projects = {
  "rag-ai-document-chatbot": {
    title: "RAG AI Document Chatbot",
    desc: "Private document Q&A over PDFs and text files using semantic chunking, embeddings, and top-K similarity search; about 85% answer relevance in internal tests.",
    tech: ["Python", "React", "FastAPI", "LangChain", "FAISS"],
    visit: "https://github.com/fahadhussainf786/Fullstack-Rag-AI-chatbot",
    panel: "from-[#1a0505] via-[#12060a] to-black",
    features: ["10,000+ FAISS vectors", "About 65% less manual search", "Answers in under 1 second"],
  },
  "multi-portal-dashboard": {
    title: "Multi-Portal Blogs & Jobs Dashboard",
    desc: "Role-based admin dashboard with CRUD across blogs, jobs, applicants, and content, with input validation and optimized SQL queries.",
    tech: ["React", "FastAPI", "PostgreSQL", "Supabase", "JWT/RBAC"],
    visit: "https://github.com/fahadhussainf786",
    panel: "from-[#07131a] via-[#050a12] to-black",
    features: ["20+ REST endpoints", "JWT authentication", "Role-based access control"],
  },
  worksphere: {
    title: "WorkSphere",
    desc: "Team workspace platform for organising workspaces, projects, and assigned tasks with visual progress tracking. Teams break work into tasks and track progress in one shared place.",
    tech: ["Next.js", "Laravel", "MySQL", "Tailwind CSS"],
    visit: "https://worksphere-ruddy-three.vercel.app",
    github: "https://github.com/fahadhussainf786/Worksphere-team-management-webapp",
    panel: "from-[#12071f] via-[#0a0614] to-black",
    features: ["Workspaces, projects and tasks in one shared place", "Visual board with drag-and-drop task cards", "Owner / admin roles with an admin panel", "Explore live project — sample workspace, no signup needed", "Dark and light mode"],
    images: [{ label: "Project board", src: worksphereImage }, ...worksphereGallery],
  },
  "shopify-store-scraper": {
    title: "Shopify Store Scraper",
    desc: "Automated extraction of product catalogs, variants, and third-party app data into Supabase, with CSV export for competitor research.",
    tech: ["Python", "FastAPI", "Supabase"],
    visit: "https://github.com/fahadhussainf786/Shopify-store-scraper-webapp",
    panel: "from-[#06150c] via-[#050f09] to-black",
    features: ["Product catalog extraction", "Variant and app data", "CSV export for research"],
  },
  "maxfit-backend": {
    title: "Maxfit Fitness Application Backend",
    desc: "REST API backend for a fitness platform modelling dynamic health data for 10+ metric types in MongoDB, with SQL reporting queries.",
    tech: ["Python", "FastAPI", "MongoDB", "SQL"],
    visit: "https://github.com/fahadhussainf786/Maxfit-ai-application-backend",
    panel: "from-[#171106] via-[#100a05] to-black",
    features: ["Dynamic health-data models", "10+ metric types", "SQL reporting queries"],
  },
};

export default function ProjectDetailPage({ params }) {
  // Find project by slug in the URL.
  const { slug } = use(params);
  const project = projects[slug] || projects.worksphere;
  // Pictures: real screenshots if available, else feature panels.
  const pictures = project.images || project.features.map((label) => ({ label, src: null }));
  // Which picture is big right now.
  const [active, setActive] = useState(0);
  const current = pictures[active];

  return (
    <main className="h-screen overflow-hidden bg-[#050505] px-5 py-6 text-neutral-100 md:px-16 md:py-8">
      <a href="/#projects" className="text-sm font-bold uppercase tracking-wide text-neutral-300 hover:text-white">↖ Back</a>

      <div className="mt-10 grid gap-10 lg:grid-cols-[42%_58%] lg:gap-10">
        {/* LEFT: simple description like reference. */}
        <div>
          <h1 className="text-6xl font-extrabold leading-[0.95] tracking-[-0.03em] md:text-[72px]">
            {project.title} <span className="align-top text-lg font-semibold text-neutral-400">2026</span>
          </h1>
          <p className="mt-10 max-w-[520px] text-[17px] leading-[1.5] text-neutral-400">{project.desc}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span key={item} className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-300">{item}</span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={project.visit} target="_blank" rel="noopener" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:border-white/60">Visit →</a>
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white hover:border-white/60">GitHub →</a>
            ) : null}
          </div>
          <ul className="mt-8 space-y-2 text-sm text-neutral-400">
            {project.features.map((item) => (
              <li key={item} className="flex gap-3"><span className="text-[#E30613]">—</span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        {/* RIGHT: small pictures column + big picture. */}
        <div className="flex gap-4">
          {/* Small pictures: scrollable column, click changes big picture. */}
          <div className="flex max-h-[72vh] w-28 shrink-0 flex-col gap-2 overflow-y-auto pr-1 md:w-[140px]">
            {pictures.map((shot, index) => (
              <button key={shot.label} onClick={() => setActive(index)} className={"overflow-hidden border " + (index === active ? "border-white" : "border-white/15 opacity-60 hover:opacity-100")}>
                {shot.src ? (
                  <img src={shot.src} alt={shot.label} className="aspect-[4/3] w-full object-cover object-left-top" />
                ) : (
                  <span className={"flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br p-2 text-center text-[10px] font-semibold text-neutral-200 " + project.panel}>{shot.label}</span>
                )}
              </button>
            ))}
          </div>
          {/* Big picture. */}
          <div className="min-w-0 flex-1">
            {current.src ? (
              <img src={current.src} alt={current.label} className="max-h-[72vh] w-full object-contain border border-white/10 [transform:perspective(1400px)_rotateY(-3deg)]" />
            ) : (
              <div className={"flex aspect-[4/3] w-full items-center justify-center border border-white/10 bg-gradient-to-br p-10 text-center [transform:perspective(1400px)_rotateY(-3deg)] " + project.panel}>
                <p className="font-serif text-4xl italic text-neutral-100">{current.label}</p>
              </div>
            )}
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-neutral-500">{current.label}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
