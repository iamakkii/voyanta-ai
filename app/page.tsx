"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Destination {
  city: string;
  country: string;
  tag: string;
  temp: string;
  gradient: string;
  accent: string;
  coords: string;
}

interface Feature {
  icon: string;
  title: string;
  desc: string;
}

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const DESTINATIONS: Destination[] = [
  {
    city: "Kyoto",
    country: "Japan",
    tag: "Cultural Immersion",
    temp: "18°C",
    gradient: "from-rose-950/80 via-amber-900/40 to-transparent",
    accent: "#f59e0b",
    coords: "35.0116° N, 135.7681° E",
  },
  {
    city: "Santorini",
    country: "Greece",
    tag: "Island Escape",
    temp: "24°C",
    gradient: "from-blue-950/80 via-indigo-900/40 to-transparent",
    accent: "#6366f1",
    coords: "36.3932° N, 25.4615° E",
  },
  {
    city: "Marrakech",
    country: "Morocco",
    tag: "Desert Discovery",
    temp: "29°C",
    gradient: "from-orange-950/80 via-rose-900/40 to-transparent",
    accent: "#f97316",
    coords: "31.6295° N, 7.9811° W",
  },
  {
    city: "Patagonia",
    country: "Argentina",
    tag: "Wild Frontier",
    temp: "8°C",
    gradient: "from-emerald-950/80 via-teal-900/40 to-transparent",
    accent: "#10b981",
    coords: "51.6230° S, 69.2168° W",
  },
];

const FEATURES: Feature[] = [
  {
    icon: "✦",
    title: "Hyper-Personalized Routes",
    desc: "Our AI maps every preference — pace, cuisine, culture — into a journey that feels written just for you.",
  },
  {
    icon: "◈",
    title: "Real-Time Intelligence",
    desc: "Weather shifts, crowd forecasts, local events — Voyanta adapts your itinerary as the world changes around you.",
  },
  {
    icon: "⬡",
    title: "Hidden Gem Curation",
    desc: "Skip the queues. We surface experiences loved by locals and missed by guidebooks.",
  },
  {
    icon: "◉",
    title: "Concierge-Level Booking",
    desc: "From boutique ryokans to private transfers — every reservation handled in a single, seamless flow.",
  },
  {
    icon: "⟡",
    title: "Narrative Storytelling",
    desc: "Receive a beautifully written travelogue of your trip, ready to share or keep as a lasting memoir.",
  },
  {
    icon: "⊛",
    title: "Carbon-Aware Planning",
    desc: "Every route is scored for environmental impact. Travel further, tread lighter.",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Voyanta didn't just plan our honeymoon — it understood us. Every detail felt intentional, intimate, impossibly perfect.",
    author: "Amélie Fontaine",
    role: "Architect · Paris",
    avatar: "AF",
  },
  {
    quote:
      "I've used every travel app on the market. Nothing comes close to the depth of Voyanta's recommendations. It thinks like a seasoned traveler.",
    author: "James Okafor",
    role: "Photographer · Lagos",
    avatar: "JO",
  },
  {
    quote:
      "Three weeks in Southeast Asia, zero stress. Voyanta handled everything — and surfaced places I'd never have found alone.",
    author: "Priya Mehta",
    role: "Founder · Bangalore",
    avatar: "PM",
  },
];

const STATS = [
  { value: "2.4M+", label: "Journeys crafted" },
  { value: "190+", label: "Countries covered" },
  { value: "98%", label: "Satisfaction rate" },
  { value: "4.2s", label: "Avg. itinerary time" },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function FloatingOrb({
  size,
  color,
  delay,
  x,
  y,
}: {
  size: number;
  color: string;
  delay: number;
  x: string;
  y: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        filter: "blur(80px)",
        left: x,
        top: y,
        opacity: 0,
      }}
      animate={{
        opacity: [0, 0.15, 0.08, 0.15],
        scale: [1, 1.15, 0.95, 1.1],
        x: [0, 30, -20, 10, 0],
        y: [0, -20, 30, -10, 0],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function NoiseTexture() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "256px",
      }}
    />
  );
}

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
    >
      {target}
      {suffix}
    </motion.span>
  );
}

function DestinationCard({
  dest,
  index,
}: {
  dest: Destination;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  const BG_IMAGES = [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
  ];

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl cursor-pointer flex-shrink-0"
      style={{ width: 280, height: 380 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGES[index]})` }}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Top badge */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
        <span
          className="text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full"
          style={{
            background: `${dest.accent}25`,
            border: `1px solid ${dest.accent}50`,
            color: dest.accent,
          }}
        >
          {dest.tag}
        </span>
        <span className="text-xs text-white/60 font-mono">{dest.temp}</span>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <motion.div
          animate={{ y: hovered ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-[10px] font-mono text-white/40 mb-1 tracking-widest uppercase">
            {dest.coords}
          </p>
          <h3 className="text-3xl font-bold text-white leading-none tracking-tight">
            {dest.city}
          </h3>
          <p className="text-sm text-white/50 mt-1">{dest.country}</p>
        </motion.div>

        <AnimatePresence>
          {hovered && (
            <motion.button
              className="mt-4 w-full py-2.5 rounded-xl text-xs font-semibold tracking-widest uppercase"
              style={{
                background: `linear-gradient(135deg, ${dest.accent}20, ${dest.accent}10)`,
                border: `1px solid ${dest.accent}40`,
                color: dest.accent,
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              Plan this journey →
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative p-6 rounded-2xl group"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{
        background: "rgba(212,175,55,0.04)",
        borderColor: "rgba(212,175,55,0.2)",
        transition: { duration: 0.3 },
      }}
    >
      <motion.div
        className="text-2xl mb-4"
        animate={{ rotate: hovered ? 15 : 0, scale: hovered ? 1.2 : 1 }}
        transition={{ duration: 0.3 }}
        style={{ color: "#d4af37" }}
      >
        {feature.icon}
      </motion.div>
      <h3 className="text-sm font-semibold text-white/90 mb-2 tracking-wide">
        {feature.title}
      </h3>
      <p className="text-xs text-white/40 leading-relaxed">{feature.desc}</p>

      {/* Corner accent */}
      <motion.div
        className="absolute top-0 right-0 w-12 h-12 rounded-tr-2xl overflow-hidden"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="absolute -top-1 -right-1 w-full h-full"
          style={{
            background: "linear-gradient(225deg, rgba(212,175,55,0.2) 0%, transparent 70%)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div
        className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(5,5,15,0.85)"
            : "rgba(5,5,15,0.4)",
          backdropFilter: "blur(20px)",
          border: scrolled
            ? "1px solid rgba(212,175,55,0.15)"
            : "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs"
            style={{
              background: "linear-gradient(135deg, #d4af37, #b8963e)",
              boxShadow: "0 0 20px rgba(212,175,55,0.4)",
            }}
          >
            ✦
          </div>
          <span
            className="text-sm font-bold tracking-wider"
            style={{
              background: "linear-gradient(90deg, #d4af37, #f0d060)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            VOYANTA
          </span>
          <span
            className="text-[9px] tracking-[0.3em] text-white/30 uppercase ml-0.5 mt-0.5 font-medium"
          >
            AI
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "Destinations", "Pricing", "About"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs text-white/50 hover:text-white/90 transition-colors duration-200 tracking-wider uppercase font-medium"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          className="px-5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase"
          style={{
            background: "linear-gradient(135deg, #d4af37, #b8963e)",
            color: "#0a0a0f",
          }}
          whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(212,175,55,0.4)" }}
          whileTap={{ scale: 0.97 }}
        >
          Get Started
        </motion.button>
      </div>
    </motion.nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [aiInput, setAiInput] = useState("");
  const placeholders = [
    "10 days in Japan, obsessed with ceramics and silent temples…",
    "Honeymoon in the Maldives, budget is no object…",
    "Solo trek through Patagonia, love wild camping…",
    "Family trip to Italy, kids aged 6 and 9…",
  ];
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % placeholders.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Orbs */}
      <FloatingOrb size={600} color="radial-gradient(circle, #d4af37 0%, transparent 70%)" delay={0} x="60%" y="-10%" />
      <FloatingOrb size={400} color="radial-gradient(circle, #6366f1 0%, transparent 70%)" delay={3} x="-5%" y="30%" />
      <FloatingOrb size={350} color="radial-gradient(circle, #f59e0b 0%, transparent 70%)" delay={6} x="75%" y="60%" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center"
        style={{ y, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full"
          style={{
            background: "rgba(212,175,55,0.08)",
            border: "1px solid rgba(212,175,55,0.2)",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] text-amber-400/80 tracking-[0.25em] uppercase font-semibold">
            Powered by Voyanta Intelligence
          </span>
          <span className="text-[11px] text-white/20 tracking-wide">v2.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-bold leading-[0.95] tracking-tight mb-6"
          style={{
            fontSize: "clamp(3.5rem, 9vw, 7.5rem)",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-white">Every journey,</span>
          <span
            className="block"
            style={{
              background: "linear-gradient(135deg, #d4af37 0%, #f0d060 40%, #b8963e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            written for you.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-white/40 text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Voyanta AI crafts bespoke travel itineraries that think like your most well-traveled friend — and remember everything you love.
        </motion.p>

        {/* AI Input */}
        <motion.div
          className="relative max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <div
            className="flex items-center gap-3 p-2 pl-5 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,175,55,0.25)",
              boxShadow: "0 0 40px rgba(212,175,55,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <span className="text-amber-400/60 text-sm">✦</span>
            <input
              className="flex-1 bg-transparent text-sm text-white/70 outline-none placeholder-white/20"
              placeholder={placeholders[placeholderIdx]}
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
            />
            <motion.button
              className="px-6 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #d4af37, #b8963e)",
                color: "#0a0a0f",
              }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(212,175,55,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              Plan Trip
            </motion.button>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {["🇯🇵 Japan 10 days", "🏖️ Maldives escape", "🏔️ Alpine adventure", "🌍 Africa safari"].map((chip) => (
              <motion.button
                key={chip}
                className="px-3 py-1.5 rounded-full text-[11px] text-white/40 hover:text-white/70 transition-colors"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                whileHover={{ borderColor: "rgba(212,175,55,0.3)", scale: 1.03 }}
                onClick={() => setAiInput(chip)}
              >
                {chip}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[10px] text-white/20 tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}

// ─── Stats ─────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section className="py-20 px-6 relative">
      <div
        className="max-w-5xl mx-auto rounded-3xl px-8 py-12"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(212,175,55,0.12)",
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div
                className="text-3xl md:text-4xl font-bold mb-2 tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #d4af37, #f0d060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                <AnimatedCounter target={stat.value} />
              </div>
              <p className="text-xs text-white/30 tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Destinations ──────────────────────────────────────────────────────────────
function Destinations() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-3 font-semibold">
              ✦ Trending Now
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Where will you go<br />
              <span
                style={{
                  background: "linear-gradient(135deg, #d4af37, #f0d060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                next?
              </span>
            </h2>
          </motion.div>
          <motion.a
            href="#"
            className="hidden md:flex items-center gap-2 text-xs text-white/30 hover:text-amber-400/70 transition-colors tracking-widest uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            View all 190+ destinations
            <span>→</span>
          </motion.a>
        </div>

        {/* Cards */}
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {DESTINATIONS.map((dest, i) => (
            <DestinationCard key={dest.city} dest={dest} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  return (
    <section className="py-24 px-6 relative">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-4 font-semibold">
            ✦ The Voyanta Edge
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Intelligence built for<br />
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              the discerning traveler.
            </span>
          </h2>
          <p className="text-white/30 text-sm max-w-xl mx-auto leading-relaxed">
            Six years of training on millions of travel experiences, distilled into a planning system that finally gets what you actually want.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Tell us everything",
      desc: "Describe your dream trip in plain language. Passions, phobias, budget, travel style — the more you share, the more precise we get.",
    },
    {
      num: "02",
      title: "AI builds your blueprint",
      desc: "Voyanta synthesizes your preferences with real-time data across 40M+ data points to generate a day-by-day itinerary in under 5 seconds.",
    },
    {
      num: "03",
      title: "Refine & personalize",
      desc: "Chat with your itinerary. Swap a restaurant, extend a city, add a day hike — changes cascade intelligently across your whole journey.",
    },
    {
      num: "04",
      title: "Book everything instantly",
      desc: "From flights to villa rentals to restaurant tables — we handle every booking in a single checkout with live availability.",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-4 font-semibold">
            ✦ How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            From idea to itinerary<br />
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              in four steps.
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative p-8 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                borderColor: "rgba(212,175,55,0.15)",
                background: "rgba(212,175,55,0.025)",
                transition: { duration: 0.3 },
              }}
            >
              {/* Step number */}
              <span
                className="absolute top-6 right-6 text-5xl font-bold opacity-[0.06]"
                style={{ color: "#d4af37" }}
              >
                {step.num}
              </span>

              <div
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-5 text-xs font-bold"
                style={{
                  background: "rgba(212,175,55,0.1)",
                  border: "1px solid rgba(212,175,55,0.2)",
                  color: "#d4af37",
                }}
              >
                {step.num}
              </div>

              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-xs text-white/35 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <FloatingOrb size={500} color="radial-gradient(circle, #6366f1 0%, transparent 70%)" delay={0} x="80%" y="20%" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-4 font-semibold">
            ✦ Traveler Stories
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">
            Journeys remembered.
          </h2>
        </motion.div>

        {/* Quote */}
        <div className="relative h-40 mb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div
                  className="text-3xl font-bold text-white/10 mb-3 leading-none"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  "
                </div>
                <p className="text-base md:text-xl text-white/70 leading-relaxed font-light italic max-w-2xl">
                  {TESTIMONIALS[active].quote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Author */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`author-${active}`}
            className="flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
              style={{
                background: "linear-gradient(135deg, #d4af37, #b8963e)",
                color: "#0a0a0f",
              }}
            >
              {TESTIMONIALS[active].avatar}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-white/80">{TESTIMONIALS[active].author}</p>
              <p className="text-xs text-white/30">{TESTIMONIALS[active].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300"
              style={{
                width: i === active ? 24 : 6,
                height: 6,
                borderRadius: 3,
                background: i === active ? "#d4af37" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: "Explorer",
      price: "$0",
      period: "forever",
      desc: "Perfect for your first trip with Voyanta",
      features: ["3 itineraries/month", "5 destinations", "Basic booking", "Email support"],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Voyager",
      price: "$19",
      period: "per month",
      desc: "For the frequent and curious traveler",
      features: [
        "Unlimited itineraries",
        "190+ destinations",
        "Full booking suite",
        "Real-time adaptations",
        "Travel narrative exports",
        "Priority support",
      ],
      cta: "Start 14-day Trial",
      highlighted: true,
    },
    {
      name: "Luminary",
      price: "$79",
      period: "per month",
      desc: "For those who travel as a way of life",
      features: [
        "Everything in Voyager",
        "Dedicated AI concierge",
        "Private villa & yacht access",
        "Carbon offset program",
        "White-glove onboarding",
        "24/7 phone support",
      ],
      cta: "Contact Us",
      highlighted: false,
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-4 font-semibold">
            ✦ Pricing
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Travel more, spend{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              smarter.
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className="relative p-6 rounded-2xl overflow-hidden"
              style={{
                background: plan.highlighted
                  ? "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.04))"
                  : "rgba(255,255,255,0.03)",
                border: plan.highlighted
                  ? "1px solid rgba(212,175,55,0.35)"
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: plan.highlighted
                  ? "0 0 60px rgba(212,175,55,0.08)"
                  : "none",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {plan.highlighted && (
                <div
                  className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(212,175,55,0.15)",
                    color: "#d4af37",
                    border: "1px solid rgba(212,175,55,0.3)",
                  }}
                >
                  Most Popular
                </div>
              )}

              <p className="text-xs text-white/40 tracking-widest uppercase mb-1">{plan.name}</p>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-xs text-white/30 mb-2">/{plan.period}</span>
              </div>
              <p className="text-xs text-white/30 mb-6 leading-relaxed">{plan.desc}</p>

              <div className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <span style={{ color: "#d4af37" }} className="text-xs">✦</span>
                    <span className="text-xs text-white/50">{f}</span>
                  </div>
                ))}
              </div>

              <motion.button
                className="w-full py-3 rounded-xl text-xs font-bold tracking-widest uppercase"
                style={
                  plan.highlighted
                    ? {
                        background: "linear-gradient(135deg, #d4af37, #b8963e)",
                        color: "#0a0a0f",
                      }
                    : {
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "rgba(255,255,255,0.6)",
                      }
                }
                whileHover={{
                  scale: 1.02,
                  boxShadow: plan.highlighted
                    ? "0 0 30px rgba(212,175,55,0.4)"
                    : "0 0 20px rgba(255,255,255,0.05)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <FloatingOrb size={600} color="radial-gradient(circle, #d4af37 0%, transparent 70%)" delay={0} x="30%" y="20%" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] text-amber-400/60 tracking-[0.3em] uppercase mb-6 font-semibold">
            ✦ Begin Your Journey
          </p>
          <h2
            className="font-bold leading-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            <span className="text-white">Your next great adventure</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #d4af37, #f0d060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              is waiting for you.
            </span>
          </h2>
          <p className="text-white/35 text-sm max-w-lg mx-auto leading-relaxed mb-12">
            Join 2.4 million travelers who've discovered the world through Voyanta. Your first itinerary is free — no card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              className="px-10 py-4 rounded-2xl text-sm font-bold tracking-wider"
              style={{
                background: "linear-gradient(135deg, #d4af37, #b8963e)",
                color: "#0a0a0f",
                boxShadow: "0 0 40px rgba(212,175,55,0.3)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 60px rgba(212,175,55,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              Start for Free →
            </motion.button>
            <motion.button
              className="px-10 py-4 rounded-2xl text-sm font-medium"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.5)",
              }}
              whileHover={{
                borderColor: "rgba(212,175,55,0.25)",
                color: "rgba(255,255,255,0.8)",
                scale: 1.02,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Watch a demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      className="border-t px-6 py-16"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-16">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
                style={{
                  background: "linear-gradient(135deg, #d4af37, #b8963e)",
                  boxShadow: "0 0 20px rgba(212,175,55,0.3)",
                }}
              >
                ✦
              </div>
              <span
                className="font-bold tracking-wider text-sm"
                style={{
                  background: "linear-gradient(90deg, #d4af37, #f0d060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                VOYANTA AI
              </span>
            </div>
            <p className="text-xs text-white/25 leading-relaxed">
              The world's most intelligent travel planning platform. Built for those who believe the journey is everything.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: "Product",
              links: ["Features", "Destinations", "Pricing", "Roadmap"],
            },
            {
              title: "Company",
              links: ["About", "Blog", "Careers", "Press"],
            },
            {
              title: "Legal",
              links: ["Privacy", "Terms", "Cookies", "Contact"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-semibold text-white/40 tracking-[0.2em] uppercase mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-white/25 hover:text-white/60 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs text-white/15">
            © 2025 Voyanta AI, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "Instagram", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-white/20 hover:text-white/50 transition-colors tracking-wider uppercase"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main
      className="min-h-screen selection:bg-amber-400/20 selection:text-amber-200"
      style={{
        background: "#05050f",
        color: "white",
        fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        
        * { box-sizing: border-box; }
        
        h1, h2, h3 {
          font-family: 'DM Serif Display', Georgia, serif;
        }
        
        ::-webkit-scrollbar { width: 0; background: transparent; }
        
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>

      <NoiseTexture />
      <Navbar />
      <Hero />
      <Stats />
      <Destinations />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}