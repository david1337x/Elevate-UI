import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Twitter, Mail, Disc } from "lucide-react";

const navLinks = ["About", "Services", "Work", "Process", "Skills", "Testimonials", "Contact"];
const socialLinks = [
  { icon: Github, href: "https://github.com/david1337x", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/Dav1dnShepherd", label: "Twitter" },
  { icon: Disc, href: "https://open.spotify.com/user/31we6i5vkmdkbzpccajge54nt5wa?si=c93f99e547c44aff", label: "Spotify" },
  { icon: Mail, href: "mailto:contact@dav1337.com", label: "Mail" },
];

export function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <footer ref={sectionRef} className="relative overflow-hidden pt-32 pb-12" data-testid="footer">
      <div className="absolute inset-0 bg-[#040407]" />

      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.8) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Massive brand name */}
        <div className="overflow-hidden mb-16">
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="text-[clamp(60px,14vw,180px)] font-black leading-none tracking-[-0.04em] text-transparent select-none"
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.08)",
                background: "linear-gradient(135deg, rgba(124,58,237,0.4) 0%, rgba(6,182,212,0.2) 50%, rgba(16,185,129,0.1) 100%)",
                WebkitBackgroundClip: "text",
              }}
            >
              ALEX CHEN
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5"
        >
          {/* Nav links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                data-testid={`footer-link-${link.toLowerCase()}`}
                className="text-xs text-white/30 hover:text-white/70 transition-colors uppercase tracking-widest font-mono"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social & copyright */}
          <div className="flex items-center gap-6">
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  data-testid={`footer-social-${s.label.toLowerCase()}`}
                  className="text-white/25 hover:text-white/70 transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
            <span className="text-xs text-white/20 font-mono">
              © 2026 Alex Chen
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
