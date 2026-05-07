import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Clock, User } from "lucide-react";

const projects = [
  {
    name: "Nexus Finance",
    tagline: "Next-gen banking dashboard",
    description: "Redesigned the core banking experience for 2M+ users. Reduced task completion time by 47% through intelligent data hierarchy and predictive UI patterns.",
    role: "Lead Product Designer",
    duration: "6 months",
    tools: ["Figma", "Framer", "React"],
    impact: "47% faster task completion",
    color: "#7c3aed",
    accent: "#a855f7",
    gradient: "from-violet-900/60 via-violet-800/20 to-transparent",
    tag: "Fintech",
    results: ["2M+ users", "47% efficiency gain", "4.9 App Store rating"],
  },
  {
    name: "Aurora Health",
    tagline: "AI-powered wellness platform",
    description: "Built a holistic health tracking ecosystem combining wearable data, AI coaching, and telehealth into a single, cohesive experience that feels like magic.",
    role: "UX Lead & Creative Director",
    duration: "8 months",
    tools: ["Figma", "Lottie", "iOS"],
    impact: "3x user engagement",
    color: "#06b6d4",
    accent: "#22d3ee",
    gradient: "from-cyan-900/60 via-cyan-800/20 to-transparent",
    tag: "Health Tech",
    results: ["3x engagement", "200K downloads", "Featured by Apple"],
  },
  {
    name: "Orbit CMS",
    tagline: "Content management, reimagined",
    description: "Reimagined how enterprise content teams collaborate. Real-time editing, AI-assisted writing, and a design system that scales from solo blogs to global media companies.",
    role: "Senior Product Designer",
    duration: "10 months",
    tools: ["Figma", "Webflow", "Notion"],
    impact: "60% reduction in onboarding",
    color: "#10b981",
    accent: "#34d399",
    gradient: "from-emerald-900/60 via-emerald-800/20 to-transparent",
    tag: "SaaS",
    results: ["60% faster onboarding", "500+ teams", "$4M ARR"],
  },
  {
    name: "Prism AI",
    tagline: "Creative intelligence platform",
    description: "Designed the entire product language for an AI creative suite — from the model training interface to the output gallery. Balancing power and approachability at scale.",
    role: "Principal Designer",
    duration: "12 months",
    tools: ["Figma", "Framer", "Three.js"],
    impact: "Industry-leading NPS of 72",
    color: "#f59e0b",
    accent: "#fbbf24",
    gradient: "from-amber-900/60 via-amber-800/20 to-transparent",
    tag: "AI Product",
    results: ["NPS of 72", "Series B funded", "Awwwards nominee"],
  },
];

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      data-testid={`project-card-${index}`}
      className="group relative glass-panel rounded-3xl overflow-hidden cursor-default"
    >
      {/* Mouse-follow spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
        style={{
          background: `radial-gradient(400px circle at ${spotlight.x}% ${spotlight.y}%, ${project.color}25, transparent 60%)`,
        }}
      />

      {/* Gradient header area */}
      <div className={`relative h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        {/* Animated background grid for header */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(${project.color}50 1px, transparent 1px), linear-gradient(90deg, ${project.color}50 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Floating mockup shapes */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-36">
            {/* Simulated UI mockup */}
            <div
              className="absolute inset-0 rounded-2xl border opacity-40 group-hover:opacity-70 transition-opacity duration-500"
              style={{ borderColor: project.color, background: `${project.color}15` }}
            />
            <div className="absolute top-4 left-4 right-4 space-y-2">
              <div className="h-2 rounded-full w-24 opacity-40" style={{ background: project.accent }} />
              <div className="h-1.5 rounded-full w-32 bg-white/20" />
              <div className="h-1.5 rounded-full w-20 bg-white/15" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              <div className="h-8 flex-1 rounded-xl opacity-30" style={{ background: project.color }} />
              <div className="h-8 w-16 rounded-xl bg-white/10" />
            </div>
          </div>
        </div>

        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium border"
            style={{ color: project.accent, borderColor: `${project.color}40`, background: `${project.color}20` }}
          >
            {project.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-white mb-1">{project.name}</h3>
          <p className="text-sm font-medium" style={{ color: project.accent }}>{project.tagline}</p>
        </div>

        <p className="text-white/55 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5 text-xs text-white/40">
          <span className="flex items-center gap-1">
            <User size={12} />
            {project.role}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {project.duration}
          </span>
        </div>

        {/* Results */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.results.map((result) => (
            <span key={result} className="px-2.5 py-1 rounded-lg bg-white/5 text-white/60 text-xs border border-white/8">
              {result}
            </span>
          ))}
        </div>

        {/* Tools */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="px-2.5 py-1 rounded-md text-xs text-white/40 bg-white/5">
                {tool}
              </span>
            ))}
          </div>
          <a
            href="#"
            data-testid={`project-link-${index}`}
            className="flex items-center gap-1.5 text-xs font-medium transition-all duration-200 group/btn"
            style={{ color: project.accent }}
          >
            View Project
            <ExternalLink size={12} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="work" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="work-section">
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-violet-950/20 rounded-full blur-[140px] -translate-y-1/2" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-violet-500" />
            <span className="text-violet-400 text-sm font-mono uppercase tracking-widest">Case Studies</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            Selected
            <br />
            <span className="text-gradient">works</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
