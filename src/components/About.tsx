import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Awards Won" },
];

const philosophyCards = [
  {
    title: "My Philosophy",
    desc: "Design is not decoration — it is function made beautiful. Every pixel must earn its place.",
    color: "from-violet-500/20 to-transparent",
    border: "border-violet-500/20",
  },
  {
    title: "Design Approach",
    desc: "Systems over screens. I design ecosystems of reusable patterns that scale with intent.",
    color: "from-cyan-500/20 to-transparent",
    border: "border-cyan-500/20",
  },
  {
    title: "Creative Process",
    desc: "Research, empathize, prototype, refine. Repeat until the obvious answer reveals itself.",
    color: "from-emerald-500/20 to-transparent",
    border: "border-emerald-500/20",
  },
  {
    title: "Problem Solving",
    desc: "The best interface is no interface. Reduce friction until the user forgets they're using software.",
    color: "from-violet-500/20 to-transparent",
    border: "border-violet-500/20",
  },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = (target / duration) * step;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="about-section">
      {/* Background */}
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-950/20 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-violet-500" />
            <span className="text-violet-400 text-sm font-mono uppercase tracking-widest">About</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            The story
            <br />
            <span className="text-gradient">behind the work</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {/* Profile card - large */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-1 glass-panel rounded-3xl p-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-3xl font-black text-white mb-6 group-hover:scale-105 transition-transform">
              AC
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Alex Chen</h3>
            <p className="text-white/50 text-sm mb-4">Based in San Francisco, CA</p>
            <p className="text-white/70 text-sm leading-relaxed">
              Senior UI/UX designer specializing in premium digital experiences for startups and Fortune 500 companies alike. Obsessed with the space between design and engineering.
            </p>
            <div className="mt-6 flex gap-2">
              <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs border border-violet-500/20">Product Design</span>
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs border border-cyan-500/20">SaaS</span>
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-2 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="glass-panel rounded-3xl p-6 relative overflow-hidden group hover:bg-white/5 transition-all duration-300"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  {inView ? <CountUp target={stat.value} suffix={stat.suffix} /> : `0${stat.suffix}`}
                </div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Philosophy cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {philosophyCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass-panel rounded-3xl p-6 border ${card.border} relative overflow-hidden cursor-default`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-50`} />
              <div className="relative z-10">
                <h4 className="text-sm font-bold text-white mb-3 tracking-wide">{card.title}</h4>
                <p className="text-white/55 text-sm leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
