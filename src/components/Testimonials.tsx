import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CPO at Nexus Finance",
    company: "Nexus Finance",
    avatar: "SM",
    avatarColor: "#7c3aed",
    rating: 5,
    text: "Alex doesn't just design screens — he architects experiences. The Nexus redesign wasn't just beautiful, it fundamentally changed how our users think about personal finance. Our retention metrics moved in ways we didn't think were possible.",
  },
  {
    name: "David Park",
    role: "CEO & Co-founder",
    company: "Aurora Health",
    avatar: "DP",
    avatarColor: "#06b6d4",
    rating: 5,
    text: "Working with Alex was the single best product decision we made in year one. He has this rare ability to hold user empathy and business strategy simultaneously. The Aurora app got featured by Apple within three months of launch.",
  },
  {
    name: "Yuki Tanaka",
    role: "Head of Design",
    company: "Prism AI",
    avatar: "YT",
    avatarColor: "#10b981",
    rating: 5,
    text: "Alex brought a level of craft and creative ambition that genuinely raised our entire team's bar. He challenged every assumption, pushed every boundary, and delivered a design system that will scale with us for years.",
  },
  {
    name: "Marcus Webb",
    role: "VP Product",
    company: "Orbit CMS",
    avatar: "MW",
    avatarColor: "#f59e0b",
    rating: 5,
    text: "I've worked with dozens of designers. Alex is operating at a different level entirely. The Orbit redesign halved our onboarding time and gave us a design language we're proud to show any enterprise customer.",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="testimonials" ref={sectionRef} className="py-32 relative overflow-hidden" data-testid="testimonials-section">
      <div className="absolute inset-0 bg-[#060609]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-950/20 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-violet-500" />
            <span className="text-violet-400 text-sm font-mono uppercase tracking-widest">Testimonials</span>
            <div className="w-8 h-[1px] bg-violet-500" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            Trusted by
            <br />
            <span className="text-gradient">builders & dreamers</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Large decorative quote */}
          <div className="absolute -top-8 left-8 text-[120px] font-black text-violet-500/10 leading-none select-none font-display">"</div>

          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/10 to-transparent" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[active].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Star size={16} className="text-amber-400 fill-amber-400" />
                    </motion.div>
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-8">
                  "{testimonials[active].text}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                    style={{ background: `${testimonials[active].avatarColor}40`, border: `1px solid ${testimonials[active].avatarColor}50` }}
                  >
                    {testimonials[active].avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonials[active].name}</div>
                    <div className="text-sm text-white/50">{testimonials[active].role} · {testimonials[active].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  data-testid={`testimonial-dot-${i}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-violet-500" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                data-testid="testimonial-prev"
                onClick={prev}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                data-testid="testimonial-next"
                onClick={next}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
