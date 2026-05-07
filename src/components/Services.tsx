import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Target, Package, Globe, Code2, Smartphone, Zap, Star } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "UI Design",
    desc: "Pixel-perfect interfaces that feel as good as they look — crafted with intention and precision.",
    color: "violet",
    gradient: "from-violet-500/20 via-violet-600/10 to-transparent",
    border: "border-violet-500/30",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Target,
    title: "UX Strategy",
    desc: "Research-driven flows that convert, retain, and delight. Every decision backed by data.",
    color: "cyan",
    gradient: "from-cyan-500/20 via-cyan-600/10 to-transparent",
    border: "border-cyan-500/30",
    glow: "shadow-cyan-500/20",
  },
  {
    icon: Package,
    title: "Product Design",
    desc: "End-to-end product thinking — from zero to launch and beyond. Strategy meets execution.",
    color: "emerald",
    gradient: "from-emerald-500/20 via-emerald-600/10 to-transparent",
    border: "border-emerald-500/30",
    glow: "shadow-emerald-500/20",
  },
  {
    icon: Globe,
    title: "Web Experience",
    desc: "Award-worthy websites that push the boundaries of what browsers can render beautifully.",
    color: "violet",
    gradient: "from-violet-500/20 via-pink-600/10 to-transparent",
    border: "border-violet-500/30",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Code2,
    title: "SaaS Design Systems",
    desc: "Scalable component libraries and design tokens that keep your product consistent as it grows.",
    color: "cyan",
    gradient: "from-cyan-500/20 via-blue-600/10 to-transparent",
    border: "border-cyan-500/30",
    glow: "shadow-cyan-500/20",
  },
  {
    icon: Smartphone,
    title: "Mobile App Design",
    desc: "Native-feeling mobile experiences with delightful micro-interactions across iOS and Android.",
    color: "emerald",
    gradient: "from-emerald-500/20 via-teal-600/10 to-transparent",
    border: "border-emerald-500/30",
    glow: "shadow-emerald-500/20",
  },
  {
    icon: Zap,
    title: "Interaction Design",
    desc: "Motion and animation systems that make your product feel alive. 60fps obsession guaranteed.",
    color: "violet",
    gradient: "from-violet-500/20 via-indigo-600/10 to-transparent",
    border: "border-violet-500/30",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Star,
    title: "Creative Direction",
    desc: "Brand identity, visual language, and creative oversight that elevates everything it touches.",
    color: "cyan",
    gradient: "from-cyan-500/20 via-sky-600/10 to-transparent",
    border: "border-cyan-500/30",
    glow: "shadow-cyan-500/20",
  },
];

function ServiceCard({ service, index, inView }: { service: typeof services[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`service-card-${index}`}
      className={`group relative glass-panel rounded-3xl p-6 border ${service.border} overflow-hidden cursor-default transition-all duration-500 ${
        hovered ? `shadow-xl ${service.glow}` : ""
      }`}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Animated border glow */}
      <motion.div
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        className={`absolute inset-0 rounded-3xl border ${service.border} opacity-0`}
        style={{ boxShadow: `inset 0 0 40px rgba(124,58,237,0.1)` }}
      />

      {/* Subtle particle dots */}
      <div className="absolute top-4 right-4 flex gap-1">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`w-1 h-1 rounded-full ${service.color === "violet" ? "bg-violet-400" : service.color === "cyan" ? "bg-cyan-400" : "bg-emerald-400"}`}
            animate={hovered ? { opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] } : { opacity: 0.3 }}
            transition={{ duration: 1.2, delay: i * 0.2, repeat: hovered ? Infinity : 0 }}
          />
        ))}
      </div>

      {/* Icon */}
      <div className="relative z-10 mb-6">
        <motion.div
          animate={hovered ? { y: -4, scale: 1.1 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`w-12 h-12 rounded-2xl ${
            service.color === "violet"
              ? "bg-violet-500/20 text-violet-400"
              : service.color === "cyan"
              ? "bg-cyan-500/20 text-cyan-400"
              : "bg-emerald-500/20 text-emerald-400"
          } flex items-center justify-center`}
        >
          <service.icon size={22} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300">{service.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed">{service.desc}</p>
      </div>

      {/* Bottom arrow indicator */}
      <motion.div
        animate={hovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0 }}
        className="absolute bottom-6 right-6 text-white/30 text-lg"
      >
        →
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="services-section">
      <div className="absolute inset-0 bg-[#060609]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-950/20 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-cyan-500" />
            <span className="text-cyan-400 text-sm font-mono uppercase tracking-widest">Services</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            What I bring
            <br />
            <span className="text-gradient">to the table</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
