"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Track = "development" | "design" | "engineering";

const tracks: { key: "all" | Track; label: string }[] = [
  { key: "all", label: "All" },
  { key: "development", label: "Development" },
  { key: "design", label: "Design" },
  { key: "engineering", label: "Engineering" },
];

type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  image?: string; // add a screenshot to /public and set the path to replace the text card
  href: string;
  external: boolean;
  linkLabel?: string;
  tags: string[];
  track: Track;
};

const projects: Project[] = [
  {
    title: "Adaptive Line Balancing & Bottleneck Detection",
    category: "Development · Computer Vision",
    year: "2024–2026",
    description:
      "Master's thesis system. A Flask API uses OpenCV and MediaPipe to measure work-station cycle times from video, and a Laravel/Livewire dashboard shows Yamazumi charts, reports, and line-balancing simulations. Deployed with Docker on Railway.",
    image: "/work-analyze.png",
    href: "#contact",
    external: false,
    tags: ["Flask", "OpenCV", "MediaPipe", "Laravel", "Livewire"],
    track: "development",
  },
  {
    title: "Keuangan Keluarga",
    category: "Development · Web App (PWA)",
    year: "2026",
    description:
      "A family finance app that replaced a shared spreadsheet. Responsive Material 3 interface, dashboard charts, searchable transaction table, Excel/CSV import and export, and yearly reports. Data lives in Google Sheets through Apps Script.",
    href: "#contact",
    external: false,
    tags: ["Next.js", "Apps Script", "Google Sheets", "PWA"],
    track: "development",
  },
  {
    title: "This Portfolio Website",
    category: "Development · Design",
    year: "2026",
    description:
      "Editorial single-page site designed and built from scratch: animated hero, scroll-reveal text, and automatic deploys on every push.",
    href: "https://github.com/FatahillahAM/personal-website",
    external: true,
    linkLabel: "View source on GitHub",
    tags: ["Next.js 16", "React 19", "Tailwind v4", "Vercel"],
    track: "development",
  },
  {
    title: "Company Profile BEM UNDIP 2020",
    category: "Design · Videography",
    year: "2020",
    description:
      "Shot and edited the official company profile video for BEM Universitas Diponegoro: concept, footage, and post-production.",
    image: "/work-comprof.png",
    href: "https://www.youtube.com/watch?v=wkwx5XyAEk8",
    external: true,
    linkLabel: "Watch on YouTube",
    tags: ["Videography", "Editing", "Motion"],
    track: "design",
  },
  {
    title: "HUT RI 81 × Fukuryo Logo",
    category: "Design · Identity",
    year: "2026",
    description:
      "A fusion logo made for the company's Independence Day activities, combining the national anniversary mark with the Fukuryo brand.",
    href: "#contact",
    external: false,
    tags: ["Logo", "Identity", "Photoshop"],
    track: "design",
  },
  {
    title: "CNC Machining Line",
    category: "Engineering · Automation",
    year: "2021",
    description:
      "Ran and maintained CNC machines for bus body manufacturing at CV. Laksana Carroserie, covering machine control, precision measuring, and routine servicing.",
    image: "/work-cnc.jpg",
    href: "#contact",
    external: false,
    tags: ["CNC", "Maintenance"],
    track: "engineering",
  },
  {
    title: "SolidWorks Part & Assembly Design",
    category: "Engineering · CAD / CAM",
    year: "2022",
    description:
      "Modelling, assemblies, and manufacturing drawings, including a practice aircraft engine model, built during automation engineering coursework at Universitas Diponegoro.",
    image: "/work-solidworks.jpg",
    href: "#contact",
    external: false,
    tags: ["SolidWorks", "CAD/CAM"],
    track: "engineering",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={cardRef}
      href={project.href}
      {...(project.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group block transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${(index % 2) * 120}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-muted aspect-[4/3] mb-6">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-8 transition-transform duration-700 group-hover:scale-[1.02]">
            <span className="font-mono text-xs text-muted-foreground">{project.category}</span>
            <span className="font-display text-4xl lg:text-5xl leading-tight tracking-tight text-foreground/80">
              {project.title}
            </span>
          </div>
        )}
        <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-background/90 backdrop-blur flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>

      {/* Meta */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl lg:text-3xl font-display mb-1 group-hover:translate-x-1 transition-transform duration-500">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {project.category} · {project.year}
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 border border-foreground/15 rounded-full text-foreground/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl">
        {project.description}
      </p>
      {project.external && (
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-mono text-foreground/80 group-hover:text-foreground transition-colors">
          {project.linkLabel ?? "Open"}
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </a>
  );
}

export function WorkSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [active, setActive] = useState<"all" | Track>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const shown = projects.filter((p) => active === "all" || p.track === active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="relative py-24 lg:py-32 border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Selected Work
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Projects I&apos;m
              <br />
              proud of.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            A selection of recent work across web development, design, and
            engineering. More available on request.
          </p>
        </div>

        {/* Track filter */}
        <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter projects">
          {tracks.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={`text-sm font-mono px-4 py-2 rounded-full border transition-colors ${
                active === t.key
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/15 text-foreground/70 hover:bg-foreground/5"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {shown.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
