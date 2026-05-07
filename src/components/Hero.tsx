import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Twitter, Mail, Disc, } from "lucide-react";
import gsap from "gsap";

const socialLinks = [
  { icon: Github, href: "https://github.com/david1337x", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/Dav1dnShepherd", label: "Twitter" },
  { icon: Disc, href: "https://open.spotify.com/user/31we6i5vkmdkbzpccajge54nt5wa?si=c93f99e547c44aff", label: "Spotify" },
  { icon: Mail, href: "mailto:contact@dav1337.com", label: "Mail" },
];

function FloatingOrb({ delay, size, x, y, color }: { delay: number; size: number; x: string; y: string; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, left: x, top: y, background: color, filter: `blur(${size * 0.4}px)` }}
      animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 6 + delay, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function FloatingUICard({ x, y, delay, children }: { x: string; y: string; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      className="absolute hidden xl:block pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -14, 0] }}
      transition={{ opacity: { duration: 0.8, delay }, y: { duration: 5, delay, repeat: Infinity, ease: "easeInOut" } }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const chars = headingRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { y: 120, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.04, duration: 0.9, ease: "power4.out", delay: 0.2 }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const nameChars = "ALEX".split("");
  const chenChars = "CHEN".split("");

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080810]"
    >
      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.6) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Mouse-tracking glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(700px circle at ${mousePos.x}% ${mousePos.y}%, rgba(124,58,237,0.1), transparent 50%)`,
          transition: "background 0.15s ease",
        }}
      />

      {/* Floating orbs - aurora effect */}
      <FloatingOrb delay={0} size={400} x="60%" y="5%" color="radial-gradient(circle, rgba(124,58,237,0.4), transparent 70%)" />
      <FloatingOrb delay={2} size={350} x="70%" y="40%" color="radial-gradient(circle, rgba(6,182,212,0.3), transparent 70%)" />
      <FloatingOrb delay={1} size={300} x="10%" y="60%" color="radial-gradient(circle, rgba(124,58,237,0.25), transparent 70%)" />
      <FloatingOrb delay={3} size={250} x="50%" y="70%" color="radial-gradient(circle, rgba(16,185,129,0.2), transparent 70%)" />

      {/* Animated geometric shapes replacing 3D */}
      <div className="absolute right-16 top-1/4 hidden lg:block pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="relative w-64 h-64"
        >
          <div className="absolute inset-0 rounded-full border border-violet-500/20" />
          <div className="absolute inset-8 rounded-full border border-cyan-500/15" />
          <div className="absolute inset-16 rounded-full border border-violet-500/20" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <motion.div
              key={angle}
              className="absolute w-2 h-2 rounded-full bg-violet-400"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateX(100px) translateY(-50%)`,
              }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
              transition={{ duration: 2, delay: angle / 120, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </div>

      {/* Second geometric element */}
      <div className="absolute right-32 bottom-1/4 hidden xl:block pointer-events-none">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="w-40 h-40 relative"
        >
          {[0, 45, 90, 135].map((angle) => (
            <div
              key={angle}
              className="absolute inset-0 rounded-sm border border-cyan-500/25"
              style={{ transform: `rotate(${angle}deg)` }}
            />
          ))}
        </motion.div>
      </div>

      {/* Floating holographic UI cards */}
      <FloatingUICard x="calc(100% - 320px)" y="30%" delay={0.8}>
        <div className="glass-panel rounded-2xl p-4 w-52 glow-primary">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/60 font-mono">project_status</span>
          </div>
          <div className="text-sm font-semibold text-white">Nexus Dashboard</div>
          <div className="text-xs text-violet-400 mt-1">98% complete</div>
          <div className="mt-2 h-1 rounded-full bg-white/10">
            <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
          </div>
        </div>
      </FloatingUICard>

      <FloatingUICard x="calc(100% - 260px)" y="62%" delay={1.4}>
        <div className="glass-panel rounded-2xl p-4 w-44">
          <div className="text-xs text-white/50 font-mono mb-1">satisfaction</div>
          <div className="text-3xl font-bold text-gradient">99%</div>
          <div className="text-xs text-white/40 mt-1">client rating</div>
        </div>
      </FloatingUICard>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-24 pb-16 max-w-5xl">

        {/* Availability badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
          data-testid="availability-badge"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-sm text-white/70">Available for new projects</span>
        </motion.div>

        {/* Name with GSAP split text */}
        <div ref={headingRef} className="overflow-hidden mb-2">
          <div className="flex gap-0">
            {nameChars.map((char, i) => (
              <span
                key={i}
                className="char inline-block text-[clamp(72px,12vw,160px)] font-black leading-[0.85] tracking-[-0.04em] text-white"
                style={{ opacity: 0 }}
              >
                {char}
              </span>
            ))}
          </div>
          <div className="flex gap-0">
            {chenChars.map((char, i) => (
              <span
                key={i}
                className="char inline-block text-[clamp(72px,12vw,160px)] font-black leading-[0.85] tracking-[-0.04em] text-gradient"
                style={{ opacity: 0 }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-base md:text-xl font-light text-white/40 tracking-[0.2em] mb-5 uppercase font-display"
          data-testid="hero-subtitle"
        >
          UI/UX Designer & Digital Experience Architect
        </motion.p>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="text-base md:text-lg text-white/55 max-w-xl leading-relaxed mb-10"
        >
          Crafting premium digital experiences where technology meets art.
          Specialized in transforming complex ideas into interfaces that feel inevitable.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-wrap gap-4 mb-14"
        >
          <a
            href="#work"
            data-testid="cta-view-projects"
            className="group relative px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 overflow-hidden"
            style={{ boxShadow: "0 0 40px rgba(124,58,237,0.4)" }}
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#contact"
            data-testid="cta-book-call"
            className="px-8 py-4 rounded-full glass-panel text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300 border border-white/20"
          >
            Book a Call
          </a>
        </motion.div>

        {/* Social dock */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex items-center gap-3"
        >
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              data-testid={`social-${social.label.toLowerCase()}`}
              whileHover={{ y: -3, scale: 1.1 }}
              transition={{ duration: 0.15 }}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors duration-200"
              aria-label={social.label}
            >
              <social.icon size={15} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        data-testid="scroll-indicator"
      >
        <span className="text-xs text-white/25 tracking-widest uppercase font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-white/25" />
        </motion.div>
      </motion.div>
    </section>
  );
}
