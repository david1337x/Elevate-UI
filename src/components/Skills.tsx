import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiFigma, SiFramer, SiSketch, SiAffinityphoto, SiAffinitydesigner,
  SiBlender, SiWebflow, SiNotion, SiReact, SiTailwindcss
} from "react-icons/si";

const tools = [
  { name: "Figma", icon: SiFigma, color: "#F24E1E", x: 50, y: 50 },
  { name: "Framer", icon: SiFramer, color: "#0055FF", x: 20, y: 20 },
  { name: "Sketch", icon: SiSketch, color: "#F7B500", x: 80, y: 25 },
  { name: "Affinity Photo", icon: SiAffinityphoto, color: "#4E90E2", x: 10, y: 65 },
  { name: "Affinity Designer", icon: SiAffinitydesigner, color: "#1B72BE", x: 90, y: 60 },
  { name: "Blender", icon: SiBlender, color: "#F5792A", x: 35, y: 80 },
  { name: "Webflow", icon: SiWebflow, color: "#4353FF", x: 65, y: 82 },
  { name: "Notion", icon: SiNotion, color: "#ffffff", x: 15, y: 40 },
  { name: "React", icon: SiReact, color: "#61DAFB", x: 85, y: 42 },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", x: 50, y: 15 },
];

const connections = [
  [0, 1], [0, 2], [0, 3], [0, 5], [0, 6], [0, 8],
  [1, 3], [1, 7], [2, 4], [2, 9], [3, 7], [4, 6],
  [5, 6], [7, 9], [8, 9], [4, 8],
];

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="skills-section">
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-violet-950/20 rounded-full blur-[140px]" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-violet-500" />
            <span className="text-violet-400 text-sm font-mono uppercase tracking-widest">Toolkit</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            Tools of
            <br />
            <span className="text-gradient">the craft</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Constellation visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-square max-w-[500px] mx-auto"
          >
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {connections.map(([a, b], i) => (
                <motion.line
                  key={i}
                  x1={`${tools[a].x}%`} y1={`${tools[a].y}%`}
                  x2={`${tools[b].x}%`} y2={`${tools[b].y}%`}
                  stroke="rgba(124,58,237,0.25)"
                  strokeWidth="0.3"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.5, delay: 0.3 + i * 0.06 }}
                />
              ))}
            </svg>

            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.3, zIndex: 10 }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-default"
                style={{ left: `${tool.x}%`, top: `${tool.y}%` }}
                data-testid={`skill-${tool.name.toLowerCase()}`}
              >
                {/* Pulsing glow ring */}
                <motion.div
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                  className="absolute inset-0 rounded-full"
                  style={{ background: `${tool.color}40`, filter: "blur(8px)" }}
                />
                <div
                  className="relative w-12 h-12 rounded-2xl glass-panel flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-all duration-300"
                  style={{ boxShadow: `0 0 20px ${tool.color}30` }}
                >
                  <tool.icon size={20} style={{ color: tool.color }} />
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded-lg bg-white/10 backdrop-blur-md text-xs text-white/80 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {tool.name}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tool list */}
          <div className="grid grid-cols-2 gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3 rounded-2xl glass-panel border border-white/5 hover:border-white/10 transition-all duration-200 group cursor-default"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${tool.color}15`, border: `1px solid ${tool.color}30` }}
                >
                  <tool.icon size={16} style={{ color: tool.color }} />
                </div>
                <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
