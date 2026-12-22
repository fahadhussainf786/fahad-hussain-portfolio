// WorkSphere project detail page.
// Simple layout like the reference: back link, big title,
// short description, tech pills, buttons, screenshot gallery.
import { worksphereImage, worksphereGallery } from "../../worksphere-image";

// Browser tab title for this page only.
export const metadata = {
  title: "WorkSphere — Fahad Hussain",
  description: "Visual team project management platform built with Next.js, Laravel and MySQL.",
};

// Tech pills shown under the description.
const tech = ["Next.js", "Laravel", "MySQL", "Tailwind CSS"];

// What the project does, in simple lines.
const features = [
  "Workspaces, projects and tasks in one shared place",
  "Visual board with drag-and-drop task cards",
  "Owner / admin roles with an admin panel",
  "Explore live project — sample workspace, no signup needed",
  "Dark and light mode",
];

export default function WorkSpherePage() {
  return (
    <main className="min-h-screen bg-[#050505] px-5 py-10 text-neutral-100 md:px-10 md:py-14">
      {/* Back to portfolio projects. */}
      <a href="/#projects" className="text-sm font-bold uppercase tracking-wide text-neutral-300 hover:text-white">
        ↖ Back
      </a>

      {/* Title + year, like the reference picture. */}
      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-6xl font-extrabold leading-[0.95] tracking-[-0.02em] md:text-7xl">
            WorkSphere <span className="align-top text-lg font-semibold text-neutral-400">2026</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-8 text-neutral-400">
            Team workspace platform for organising workspaces, projects, and
            assigned tasks with visual progress tracking. Teams break work
            into tasks and track progress in one shared place.
          </p>

          {/* Tech pills. */}
          <div className="mt-8 flex flex-wrap gap-2">
            {tech.map((item) => (
              <span key={item} className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-300">
                {item}
              </span>
            ))}
          </div>

          {/* Buttons: live site first, code second. */}
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="https://worksphere-ruddy-three.vercel.app" target="_blank" rel="noopener" className="rounded-full bg-[#E30613] px-6 py-3 font-semibold text-white hover:bg-[#b90510]">
              Explore live project ↗
            </a>
            <a href="https://github.com/fahadhussainf786/Worksphere-team-management-webapp" target="_blank" rel="noopener" className="rounded-full border border-white/25 px-6 py-3 font-semibold text-neutral-100 hover:border-white/60">
              View on GitHub ↗
            </a>
          </div>

          {/* Simple feature list. */}
          <ul className="mt-12 space-y-3 text-neutral-400">
            {features.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-[#E30613]">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main picture: project board. */}
        <div>
          <img src={worksphereImage} alt="WorkSphere project board" className="w-full rounded-[18px] border border-white/10" />
        </div>
      </div>

      {/* Gallery: more real screenshots, full width rows. */}
      <section className="mt-20 space-y-10">
        {worksphereGallery.map((shot) => (
          <figure key={shot.label}>
            <img src={shot.src} alt={shot.label} className="w-full rounded-[18px] border border-white/10" />
            <figcaption className="mt-3 text-sm uppercase tracking-[0.18em] text-neutral-500">{shot.label}</figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
