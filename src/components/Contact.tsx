import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  MapPin,
  Github,
  Twitter,
  Disc,
  Dribbble,
  Calendar,
} from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/david1337x", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/Dav1dnShepherd", label: "Twitter" },
  { icon: Disc, href: "https://open.spotify.com/user/31we6i5vkmdkbzpccajge54nt5wa?si=c93f99e547c44aff", label: "Spotify" },
  { icon: Mail, href: "mailto:contact@dav1337.com", label: "Mail" },
];

function FloatingInput({
  label,
  type = "text",
  name,
  multiline = false,
}: {
  label: string;
  type?: string;
  name: string;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const isActive = focused || value.length > 0;

  return (
    <div className="relative group">
      <motion.label
        animate={
          isActive
            ? { y: -24, scale: 0.82, color: "rgba(167,139,250,1)" }
            : { y: 0, scale: 1, color: "rgba(255,255,255,0.4)" }
        }
        className="absolute left-4 top-4 text-sm pointer-events-none origin-left font-medium"
        style={{ transformOrigin: "left center" }}
      >
        {label}
      </motion.label>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/20 transition-all duration-300 pointer-events-none" />
      <motion.div
        animate={
          focused ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }
        }
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full origin-left"
      />
      {focused && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: "0 0 30px rgba(124,58,237,0.15)" }}
        />
      )}

      {multiline ? (
        <textarea
          name={name}
          data-testid={`input-${name}`}
          rows={4}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-white/5 rounded-2xl px-4 pt-7 pb-4 text-white text-sm outline-none resize-none transition-all duration-200"
        />
      ) : (
        <input
          type={type}
          name={name}
          data-testid={`input-${name}`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-white/5 rounded-2xl px-4 pt-7 pb-4 text-white text-sm outline-none transition-all duration-200"
        />
      )}
    </div>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const project = formData.get("project");
    const message = formData.get("message");

    try {
      await fetch("https://discord.com/api/webhooks/1502056646283624508/St2bs5l4_wK2_6v8lX3af5mruVIJdet2AM50YQohz4u6M8RPKYs-QvGG2yOogOdgEDwx", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          embeds: [
            {
              title: "New Portfolio Contact",
              color: 0x8b5cf6,
              fields: [
                {
                  name: "Name",
                  value: String(name),
                  inline: true,
                },
                {
                  name: "Email",
                  value: String(email),
                  inline: true,
                },
                {
                  name: "Project",
                  value: String(project),
                },
                {
                  name: "Message",
                  value: String(message),
                },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });

      setSubmitted(true);
      form.reset();

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
      data-testid="contact-section"
    >
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-950/20 rounded-full blur-[140px]" />

      <div className="relative container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-violet-500" />
            <span className="text-violet-400 text-sm font-mono uppercase tracking-widest">
              Contact
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            Let's build
            <br />
            <span className="text-gradient">something great</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Availability indicator */}
            <div className="glass-panel rounded-2xl p-5 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
                </span>
                <span className="text-emerald-400 font-semibold text-sm">
                  Available for Projects
                </span>
              </div>
              <p className="text-white/50 text-sm">
                Currently accepting new clients for Q3 2026. Limited spots
                available.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                  <Mail size={16} className="text-violet-400" />
                </div>
                <span className="text-sm">contact@dav1337.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center">
                  <MapPin size={16} className="text-cyan-400" />
                </div>
                <span className="text-sm">Greater Noida, India</span>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-3 font-mono">
                Find me online
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    data-testid={`contact-social-${s.label.toLowerCase()}`}
                    className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
                    aria-label={s.label}
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Schedule CTA */}
            <a
              href="#"
              data-testid="schedule-call-btn"
              className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20 text-white transition-all duration-200 group"
            >
              <Calendar
                size={18}
                className="text-violet-400 group-hover:scale-110 transition-transform"
              />
              <div>
                <div className="text-sm font-semibold">Schedule a Call</div>
                <div className="text-xs text-white/40">
                  30 min intro session
                </div>
              </div>
            </a>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-testid="contact-form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FloatingInput label="Your Name" name="name" />
                <FloatingInput
                  label="Email Address"
                  type="email"
                  name="email"
                />
              </div>
              <FloatingInput label="Project Type" name="project" />
              <FloatingInput
                label="Tell me about your project..."
                name="message"
                multiline
              />

              <motion.button
                type="submit"
                data-testid="button-submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-sm transition-all duration-300 relative overflow-hidden group"
              >
                <motion.span
                  animate={
                    submitted ? { y: -30, opacity: 0 } : { y: 0, opacity: 1 }
                  }
                  className="block"
                >
                  Send Message
                </motion.span>
                {submitted && (
                  <motion.span
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center text-white"
                  >
                    Message Sent!
                  </motion.span>
                )}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
