import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import * as Lucide from "lucide-react";

// ─── ICON SAFETY HANDLER ──────────────────────────────────────────────────────
const SafeIcon = ({ name, size = 20, color = "currentColor", fill = "none", ...props }) => {
  const IconComponent = Lucide[name] || Lucide[`${name}Icon`] || Lucide.Star;
  return <IconComponent size={size} color={color} fill={fill} {...props} />;
};

// ─── THEME CONFIGURATION ──────────────────────────────────────────────────────
const C = {
  bg: "#FEFAE0",
  olive: "#606C38",
  oliveLight: "#7a8a47",
  oliveDark: "#4a5229",
  card: "#EECE9F",
  cardDark: "#ddb87a",
  silver: "#C0C0C0",
  silverDark: "#999",
  white: "#fff",
  text: "#2a2a2a",
};

// ─── ANIMATION WRAPPER ────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0, 
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0 
    },
    visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <motion.div ref={ref} variants={variants} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

function SectionTitle({ label, title, subtitle, light = false }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "64px" }}>
      <FadeIn>
        <span style={{ color: light ? C.silver : C.olive, fontFamily: "'Playfair Display', serif", letterSpacing: "0.18em", fontSize: "0.78rem", textTransform: "uppercase" }}>
          {label}
        </span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: light ? C.white : C.oliveDark, fontWeight: 700, marginTop: 8, lineHeight: 1.15 }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{ color: light ? C.silver : C.silverDark, maxWidth: 560, margin: "14px auto 0", lineHeight: 1.7, fontSize: "1rem" }}>
            {subtitle}
          </p>
        )}
        <div style={{ width: 52, height: 3, background: light ? C.silver : C.olive, margin: "18px auto 0", borderRadius: 2 }} />
      </FadeIn>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(96,108,56,0.97)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", transition: "0.4s", padding: "0 28px" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 75 }}>
        <a href="#" style={{ fontFamily: "'Playfair Display', serif", color: C.white, fontWeight: 800, fontSize: "1.3rem", textDecoration: "none" }}>
          <span style={{ color: C.card }}>M.</span> Uzain
        </a>
        <div style={{ display: "flex", gap: 15 }}>
          {["About", "Skills", "Education", "Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: C.white, textDecoration: "none", fontSize: "0.85rem", fontWeight: 500 }}>{l}</a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
const ROLES = ["Embroidery Artist", "Shopify Expert", "Video Editor", "Meta Ads Strategist"];

function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % ROLES.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ 
      position: "relative", // Zaroori hai taake absolute background iske andar rahay
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      padding: "0 28px",
      overflow: "hidden", // Extra image bahar na nikalay
      backgroundColor: C.olive // Fallback color agar image load na ho
    }}>
      
      {/* ─── BACKGROUND BANNER IMAGE ─── */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: "url('/client.png')", // Public folder wali image
        backgroundSize: "cover",
        backgroundPosition: "center",
        zIndex: 1,
        filter: "brightness(0.5) contrast(1.1)" // Image ko dark kiya taake text nazar aaye
      }} />

      {/* ─── DARK OVERLAY (For Professional Look) ─── */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)",
        zIndex: 2
      }} />

      {/* ─── CONTENT AREA ─── */}
      <div style={{ position: "relative", zIndex: 3, width: "100%" }}>
        <FadeIn>
          <h1 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: "clamp(3.5rem, 9vw, 6.5rem)", 
            color: C.white, 
            fontWeight: 800, 
            lineHeight: 1,
            textShadow: "2px 2px 10px rgba(0,0,0,0.5)" // Text ko mazeed prominent karne ke liye
          }}>
            Muhammad <br /><span style={{ color: C.card }}>Uzain</span>
          </h1>
          <div style={{ height: 60, display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
            <div style={{ width: 50, height: 2, background: C.card }} />
            <AnimatePresence mode="wait">
              <motion.span 
                key={idx} 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                exit={{ y: -20, opacity: 0 }} 
                style={{ 
                  fontSize: "2rem", 
                  color: C.silver, 
                  fontStyle: "italic", 
                  fontFamily: "'Playfair Display', serif" 
                }}
              >
                {ROLES[idx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── ABOUT (Now in English) ───────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ background: C.bg, padding: "120px 28px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60, alignItems: "center" }}>
        <FadeIn direction="right">
          <div style={{ 
            width: "100%", 
            height: 480, 
            background: C.oliveDark, 
            borderRadius: 40, 
            boxShadow: "20px 20px 0px #EECE9F",
            overflow: "hidden" // Yeh zaroori hai taake pic corners se bahar na nikle
          }}>
            <img 
              src="/client.jpeg" 
              alt="Muhammad Uzain" 
              style={{ 
                width: "100%", 
                height: "100%", 
                objectFit: "cover", 
                objectPosition: "center" 
              }} 
            />
          </div>
        </FadeIn>
        <FadeIn direction="left">
          <SectionTitle label="Profile" title="Creative Visionary & Business Strategist" />
          <p style={{ color: C.text, fontSize: "1.15rem", lineHeight: 1.8 }}>
            I am Muhammad Uzain, a multifaceted creator blending traditional artisan skills with modern digital expertise. Carrying forward a 15-year legacy of **Al Nisa Collection**, I specialize in transforming local heritage into global brands.
          </p>
          <p style={{ color: C.text, fontSize: "1.15rem", lineHeight: 1.8, marginTop: 20 }}>
            With a deep background in embroidery artistry and a sharp focus on E-commerce growth, I provide a comprehensive business bundle. From Shopify store architecture to high-conversion Meta Ads and premium video production, I help businesses scale with a professional and aesthetic edge.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ─── SKILLS (Hover Tags) ──────────────────────────────────────────────────────
function Skills() {
  const skillSets = [
    { cat: "Artisan Craft", items: ["Embroidery Artist", "Fabric Styling", "Pattern Design"] },
    { cat: "E-Commerce", items: ["Shopify Store Design", "Meta Ads", "Sales Strategy"] },
    { cat: "Creative Tools", items: ["Canva Pro", "CapCut", "Adobe Premiere Pro"] }
  ];

  return (
    <section id="skills" style={{ background: "#f9f7e8", padding: "100px 28px" }}>
      <SectionTitle label="Expertise" title="Skills & Masteries" />
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 30 }}>
        {skillSets.map((s, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div style={{ background: C.white, padding: 40, borderRadius: 30, boxShadow: "0 10px 40px rgba(0,0,0,0.03)" }}>
              <h3 style={{ color: C.olive, marginBottom: 25, fontFamily: "'Playfair Display', serif" }}>{s.cat}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {s.items.map((item, j) => (
                  <motion.span 
                    key={j}
                    whileHover={{ scale: 1.1, backgroundColor: C.olive, color: C.white }}
                    style={{ padding: "8px 16px", background: "rgba(96,108,56,0.1)", borderRadius: 50, fontSize: "0.85rem", fontWeight: 600, color: C.olive, cursor: "default", transition: "0.2s" }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── EDUCATION (Detailed) ─────────────────────────────────────────────────────
function Education() {
  const data = [
    { 
      title: "University of the Punjab (PU)", 
      detail: "(Bachelor of Business Administration In Progress)", 
      year: "Present" 
    },
    { 
      title: "Government Graduate College of Science", 
      detail: "Intermediate", 
      year: "2024" 
    },
    { 
      title: "Lahore Grammar School (LGS)", 
      detail: "Matriculation", 
      year: "2022" 
    }
  ];

  return (
    <section id="education" style={{ background: C.olive, padding: "120px 28px", color: C.white }}>
      <SectionTitle light label="Academic" title="Education Journey" />
      <div style={{ maxWidth: 800, margin: "0 auto", borderLeft: `2px solid ${C.card}`, paddingLeft: 40 }}>
        {data.map((e, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div style={{ marginBottom: 50, position: "relative" }}>
              {/* Timeline Dot */}
              <div style={{ 
                position: "absolute", 
                left: -51, 
                top: 10, 
                width: 20, 
                height: 20, 
                background: C.card, 
                borderRadius: "50%",
                border: `4px solid ${C.olive}` 
              }} />
              
              <span style={{ color: C.card, fontWeight: 700, fontSize: "0.9rem" }}>
                {e.year}
              </span>
              
              <h3 style={{ 
                fontSize: "1.7rem", 
                marginTop: 5, 
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700 
              }}>
                {e.title}
              </h3>
              
              <p style={{ 
                color: C.silver, 
                fontSize: "1.1rem", 
                marginTop: 4,
                fontWeight: 500 
              }}>
                {e.detail}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── CONTACT (Updated Icons) ──────────────────────────────────────────────────
function Contact() {
  const contacts = [
    { 
      icon: "Phone", 
      label: "Phone & WhatsApp", 
      value: "0328 9499483", 
      href: "https://wa.me/923289499483" // Direct WhatsApp chat link
    },
    { 
      icon: "Mail", 
      label: "Official Email", 
      value: "muhammaduzain46@gmail.com", 
      href: "mailto:muhammaduzain46@gmail.com" 
    },
    { 
      icon: "Instagram", 
      label: "Instagram", 
      value: "@alnisacollection_", 
      href: "https://www.instagram.com/alnisacollection_" 
    },
    { 
      icon: "Video", // TikTok ke liye Video icon professional lagta hai
      label: "TikTok", 
      value: "Al Nisa Collection", 
      href: "https://www.tiktok.com/@al.nisa.collectio?_r=1&_t=ZS-961PWIzYi1c" 
    }
  ];

  return (
    <section id="contact" style={{ background: C.bg, padding: "120px 28px" }}>
      <SectionTitle label="Get In Touch" title="Connect with Uzain" />
      <div style={{ 
        maxWidth: 900, 
        margin: "0 auto", 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
        gap: 20 
      }}>
        {contacts.map((c, i) => (
          <motion.a 
            key={i} 
            href={c.href} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ y: -10, backgroundColor: C.white, boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}
            style={{ 
              padding: "30px", 
              borderRadius: 25, 
              background: "rgba(0,0,0,0.02)", 
              textDecoration: "none", 
              transition: "0.3s" 
            }}
          >
            <div style={{ 
              background: C.olive, 
              color: C.white, 
              width: 45, 
              height: 45, 
              borderRadius: 12, 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              marginBottom: 20 
            }}>
              <SafeIcon name={c.icon} size={22} />
            </div>
            <div style={{ 
              color: C.oliveDark, 
              fontWeight: 700, 
              fontSize: "0.8rem", 
              textTransform: "uppercase" 
            }}>
              {c.label}
            </div>
            <div style={{ 
              color: C.text, 
              fontSize: "1rem", 
              marginTop: 5, 
              wordBreak: "break-all" 
            }}>
              {c.value}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education />
      <Contact />
      <footer style={{ background: C.oliveDark, color: "white", padding: "40px", textAlign: "center" }}>
        © 2026 Al Nisa Collection | Developed for Muhammad Uzain
      </footer>
    </div>
  );
}