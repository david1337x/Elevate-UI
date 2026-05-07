import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  { num: "01", title: "Research", desc: "Deep dive into user psychology, market context, and competitive landscape to find the unspoken opportunity.", color: "#7c3aed" },
  { num: "02", title: "Discovery", desc: "Stakeholder interviews, user testing, and data synthesis. The truth lives in the gaps between what people say and do.", color: "#8b5cf6" },
  { num: "03", title: "Wireframing", desc: "Low-fidelity structure that prioritizes flow over form. Speed and iteration before commitment.", color: "#06b6d4" },
  { num: "04", title: "UX Mapping", desc: "End-to-end journey architecture — every touchpoint, edge case, and emotional beat mapped and stress-tested.", color: "#0891b2" },
  { num: "05", title: "Prototyping", desc: "High-fidelity interactive prototypes that feel like the real product. Framer, not static slides.", color: "#10b981" },
  { num: "06", title: "UI Design", desc: "Where the system comes alive. Precise, pixel-perfect, and built on a scalable design language.", color: "#059669" },
  { num: "07", title: "Testing", desc: "Usability sessions, A/B tests, and analytics feedback loops. Design doesn't stop at handoff.", color: "#f59e0b" },
  { num: "08", title: "Launch", desc: "Coordinated delivery with engineering, then continuous iteration informed by real-world behavior.", color: "#d97706" },
];

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="process" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="process-section">
      <div className="absolute inset-0 bg-[#060609]" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-emerald-950/20 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-emerald-500" />
            <span className="text-emerald-400 text-sm font-mono uppercase tracking-widest">Process</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            How great
            <br />
            <span className="text-gradient">work gets made</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[27px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-amber-500/20 hidden md:block" />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-testid={`process-step-${i}`}
                className="group flex gap-6 md:gap-10 items-start relative"
              >
                {/* Node */}
                <div className="relative flex-shrink-0 z-10">
                  <motion.div
                    animate={inView ? {
                      boxShadow: [`0 0 0px ${step.color}00`, `0 0 20px ${step.color}60`, `0 0 0px ${step.color}00`],
                    } : {}}
                    transition={{ duration: 2, delay: i * 0.15, repeat: Infinity, repeatDelay: 1 }}
                    className="w-14 h-14 rounded-full glass-panel border flex items-center justify-center font-mono text-sm font-bold transition-all duration-300 group-hover:scale-110"
                    style={{
                      borderColor: `${step.color}50`,
                      color: step.color,
                    }}
                  >
                    {step.num}
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 glass-panel rounded-2xl p-5 border border-white/5 group-hover:border-white/10 transition-all duration-300 relative overflow-hidden"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-500 group-hover:opacity-100 opacity-50"
                    style={{ background: `linear-gradient(to bottom, ${step.color}, transparent)` }}
                  />
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
