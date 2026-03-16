import { useState, useEffect, useRef } from "react";

/* ── tiny motion shim (no framer-motion needed in sandbox) ── */
function Motion({ children, initial, animate, transition, className, style, delay = 0 }) {
  const [vis, setVis] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setVis(true), (delay || 0) * 1000); io.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);
  const s = vis
    ? { opacity: 1, transform: "translateY(0px) scale(1)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`, ...style }
    : { opacity: 0, transform: "translateY(28px) scale(0.98)", ...style };
  return <div ref={ref} className={className} style={s}>{children}</div>;
}

const NAV = ["Projects", "Skills", "About", "Contact"];

const PROJECTS = [
  {
    num: "01",
    title: "SmartShelfX – AI-Powered Inventory",
    desc: "A full-stack inventory management system that uses AI-based forecasting (ARIMA models) to predict product demand and automate purchase order workflows.",
    tech: ["Angular", "Spring Boot", "FastAPI", "MySQL", "TypeScript", "JWT"],
    github: "https://github.com/sangeethaimmaculate/smartshelfx",
    tag: "Full-Stack AI",
    media: {
      screenshots: [
        "https://placehold.co/1000x560/E8E6E1/0A0A0A?text=Dashboard+Overview",
        "https://placehold.co/1000x560/E8E6E1/0A0A0A?text=Demand+Forecasting"
      ],
      video: "https://placehold.co/1000x560/E8E6E1/0A0A0A?text=Video+Demo"
    }
  },
  {
    num: "02",
    title: "AI-Powered Task Management",
    desc: "A responsive web application to create, manage, and track tasks with AI-assisted progress updates and intelligent categorisation.",
    tech: ["React", "Node.js", "MongoDB", "JavaScript"],
    github: "https://github.com/sangeethaimmaculate/task-management",
    tag: "Web App",
    media: {
      screenshots: ["https://placehold.co/1000x560/FAFAF8/0A0A0A?text=Task+Board"],
      video: "https://placehold.co/1000x560/FAFAF8/0A0A0A?text=Task+Management+Demo"
    }
  },
  {
    num: "03",
    title: "Expense Tracker",
    desc: "A clean, intuitive application to record and track daily expenses with category breakdowns and visual summaries.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sangeethaimmaculate/expense-tracker",
    tag: "Utility",
    media: {
      screenshots: ["https://placehold.co/1000x560/FAFAF8/0A0A0A?text=Expense+Tracker+Design"],
      video: "https://placehold.co/1000x560/FAFAF8/0A0A0A?text=Expense+Demo"
    }
  },
];

const SKILLS_LANG = [
  { name: "HTML", icon: "⬡" },
  { name: "CSS", icon: "◈" },
  { name: "JavaScript", icon: "⟨⟩" },
  { name: "Python", icon: "∿" },
];
const SKILLS_TOOLS = [
  { name: "React", icon: "⊛" },
  { name: "Git", icon: "⌥" },
  { name: "MongoDB", icon: "◉" },
];

const TIMELINE = [
  {
    year: "2022–26",
    title: "B.E Computer Science & Engineering",
    place: "Christ the King Engineering College",
    detail: "CGPA 7.89",
    type: "edu",
  },
  {
    year: "2022",
    title: "HSC (12th Grade)",
    place: "Bethlehem Girls Higher Secondary School",
    detail: "78%",
    type: "edu",
  },
  {
    year: "Aug 2024",
    title: "Web Development Intern",
    place: "Nxtlogic Software Solutions",
    detail: "HTML · CSS · Frontend fundamentals",
    type: "work",
  },
  {
    year: "Mar 2024",
    title: "Physics & Data Analytics Intern",
    place: "Cosmic Ray Laboratory, TIFR",
    detail: "Radiation detectors · Scientific data analysis",
    type: "work",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [hoverBig, setHoverBig] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const ids = ["home", ...NAV.map(n => n.toLowerCase())];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 120) { setActive(ids[i]); break; }
      }
    };
    const onMouse = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMouse); };
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div style={{ fontFamily: "'Roboto', sans-serif", background: "#FAFAF8", color: "#0A0A0A", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600&family=Montserrat:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #FAFAF8; }
        ::-webkit-scrollbar-thumb { background: #0A0A0A; }

        .cursor-dot {
          position: fixed; top: 0; left: 0; width: 10px; height: 10px;
          border-radius: 50%; background: #0A0A0A; pointer-events: none;
          transform: translate(-50%,-50%); z-index: 9999;
          transition: width 0.25s, height 0.25s, background 0.25s;
        }
        .cursor-dot.big { width: 48px; height: 48px; background: rgba(10,10,10,0.08); mix-blend-mode: multiply; }
        .cursor-ring {
          position: fixed; top: 0; left: 0; width: 40px; height: 40px;
          border-radius: 50%; border: 1px solid rgba(10,10,10,0.25); pointer-events: none;
          transform: translate(-50%,-50%); z-index: 9998;
          transition: transform 0.1s linear, width 0.25s, height 0.25s;
        }

        /* NAV */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 0 clamp(1.5rem, 5vw, 4rem);
          height: 72px; display: flex; align-items: center; justify-content: space-between;
          transition: background 0.4s, border-bottom 0.4s;
        }
        nav.scrolled { background: rgba(250,250,248,0.92); backdrop-filter: blur(16px); border-bottom: 1px solid rgba(10,10,10,0.08); }
        .nav-logo { font-family: 'Roboto', sans-serif; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; }
        .nav-links { display: flex; align-items: center; gap: 0.25rem; list-style: none; }
        .nav-link {
          padding: 0.5rem 1rem; font-family: 'Roboto', sans-serif; font-size: 0.72rem;
          font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
          color: rgba(10,10,10,0.45); transition: color 0.2s; border-radius: 100px;
        }
        .nav-link:hover, .nav-link.active { color: #0A0A0A; }
        .hire-btn {
          padding: 0.55rem 1.5rem; background: #0A0A0A; color: #FAFAF8;
          border: none; border-radius: 100px; font-family: 'Roboto', sans-serif;
          font-size: 0.72rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
          cursor: pointer; transition: all 0.25s;
        }
        .hire-btn:hover { background: #2A2A2A; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; }
        .hamburger span { display: block; width: 22px; height: 1.5px; background: #0A0A0A; transition: all 0.3s; }
        .mobile-nav {
          display: none; position: fixed; inset: 0; background: #FAFAF8; z-index: 99;
          flex-direction: column; align-items: center; justify-content: center; gap: 2rem;
        }
        .mobile-nav.open { display: flex; }
        .mobile-nav-item {
          font-family: 'Montserrat', sans-serif; font-size: clamp(2.5rem, 8vw, 4rem); font-weight: 700;
          cursor: pointer; color: rgba(10,10,10,0.15); transition: color 0.2s;
        }
        .mobile-nav-item:hover { color: #0A0A0A; }

        /* SECTIONS */
        section { padding: clamp(6.5rem, 10vw, 10rem) clamp(1.5rem, 5vw, 4rem); max-width: 1280px; margin: 0 auto; }

        /* HERO */
        #home { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding-top: 7rem; position: relative; max-width: 100%; }
        .hero-wrap { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.5rem, 5vw, 4rem); }
        .hero-eyebrow { font-family: 'Roboto', sans-serif; font-size: 0.75rem; font-weight: 400; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(10,10,10,0.45); margin-bottom: 1.75rem; display: flex; align-items: center; gap: 1rem; }
        .eyebrow-line { width: 40px; height: 1px; background: rgba(10,10,10,0.25); }
        .hero-name { font-family: 'Montserrat', sans-serif; font-size: clamp(1.25rem, 3vw, 2rem); font-weight: 400; font-style: italic; color: rgba(10,10,10,0.5); margin-bottom: 0.5rem; }
        .hero-title-wrap { position: relative; margin-bottom: 2rem; }
        .hero-ghost { position: absolute; inset: 0; display: flex; align-items: center; pointer-events: none; user-select: none; }
        .hero-ghost-text {
          font-family: 'Montserrat', sans-serif; font-size: clamp(4.5rem, 15vw, 13rem);
          font-weight: 800; line-height: 1; letter-spacing: -0.03em;
          color: transparent; -webkit-text-stroke: 1px rgba(10,10,10,0.07);
          white-space: nowrap;
        }
        .hero-heading {
          font-family: 'Montserrat', sans-serif; font-size: clamp(4rem, 14vw, 12rem);
          font-weight: 900; line-height: 0.9; letter-spacing: -0.03em;
          position: relative; z-index: 1;
        }
        .hero-heading em { font-style: italic; color: rgba(10,10,10,0.28); }
        .hero-sub { font-family: 'Roboto', sans-serif; font-size: clamp(0.95rem, 1.5vw, 1.1rem); font-weight: 300; color: rgba(10,10,10,0.5); line-height: 1.8; max-width: 480px; margin-bottom: 2.5rem; }
        .hero-bottom { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 2rem; }
        .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
        .btn-blk { padding: 0.85rem 2.25rem; background: #0A0A0A; color: #FAFAF8; border: none; border-radius: 100px; font-family: 'Roboto', sans-serif; font-size: 0.78rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-blk:hover { background: #2A2A2A; transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.18); }
        .btn-ghost { padding: 0.85rem 2.25rem; background: transparent; color: #0A0A0A; border: 1.5px solid rgba(10,10,10,0.2); border-radius: 100px; font-family: 'Roboto', sans-serif; font-size: 0.78rem; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-ghost:hover { border-color: #0A0A0A; transform: translateY(-2px); }
        .hero-avatar-wrap { position: relative; }
        .hero-avatar {
          width: clamp(120px, 18vw, 200px); height: clamp(120px, 18vw, 200px);
          border-radius: 50%; overflow: hidden; border: 2px solid rgba(10,10,10,0.1);
          background: #E8E6E1; display: flex; align-items: center; justify-content: center;
          font-size: clamp(3rem, 6vw, 5rem); position: relative;
        }
        .hero-avatar::before { content: ''; position: absolute; inset: -8px; border-radius: 50%; border: 1px dashed rgba(10,10,10,0.12); animation: spin 20s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .scroll-hint { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 0.5rem; font-family: 'Roboto', sans-serif; font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(10,10,10,0.3); }
        .scroll-line { width: 1px; height: 48px; background: linear-gradient(to bottom, rgba(10,10,10,0.25), transparent); animation: scrollPulse 2s ease-in-out infinite; }
        @keyframes scrollPulse { 0%,100%{opacity:1;transform:scaleY(1)} 50%{opacity:0.4;transform:scaleY(0.7)} }

        /* DIVIDER */
        .divider { border: none; border-top: 1px solid rgba(10,10,10,0.08); margin: 0 clamp(1.5rem, 5vw, 4rem); }

        /* SECTION LABELS */
        .sec-index { font-family: 'Roboto', sans-serif; font-size: 0.68rem; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(10,10,10,0.35); margin-bottom: 0.75rem; }
        .sec-title { font-family: 'Montserrat', sans-serif; font-size: clamp(2.75rem, 6vw, 4.5rem); font-weight: 800; line-height: 1.1; letter-spacing: -0.02em; margin-bottom: 0.25rem; }
        .sec-title em { font-style: italic; font-weight: 400; color: rgba(10,10,10,0.4); }
        .sec-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 4rem; flex-wrap: wrap; gap: 1.5rem; }
        .sec-note { font-family: 'Roboto', sans-serif; font-size: 0.78rem; color: rgba(10,10,10,0.4); max-width: 280px; line-height: 1.8; }

        /* PROJECTS */
        .projects-list { display: flex; flex-direction: column; gap: 2rem; background: transparent; }
        .project-card {
          background: #FFFFFF; padding: 3rem clamp(1.5rem, 4vw, 3.5rem);
          display: flex; flex-direction: column;
          gap: 1.5rem; align-items: flex-start; border-radius: 20px;
          border: 1px solid rgba(10,10,10,0.08);
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card:hover { transform: translateY(-8px) scale(1.01); box-shadow: 0 24px 48px rgba(0,0,0,0.08); }
        .proj-body { width: 100%; }
        .proj-title { font-family: 'Montserrat', sans-serif; font-size: clamp(1.6rem, 4vw, 2.5rem); font-weight: 800; letter-spacing: -0.02em; margin-bottom: 1rem; line-height: 1.2; }
        .proj-desc { font-family: 'Roboto', sans-serif; font-size: 1rem; color: rgba(10,10,10,0.7); line-height: 1.8; margin-bottom: 1.5rem; max-width: 800px; }
        .proj-tech { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 2rem; }
        .tech-pill { font-family: 'Roboto', sans-serif; font-size: 0.68rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.3rem 0.8rem; border: 1px solid rgba(10,10,10,0.15); border-radius: 100px; color: rgba(10,10,10,0.55); transition: all 0.2s; }
        .tech-pill:hover { border-color: #0A0A0A; color: #0A0A0A; }
        .proj-links { display: flex; gap: 0.75rem; flex-wrap: wrap; }
        .proj-link-btn { 
          padding: 0.6rem 1.25rem; font-family: 'Roboto', sans-serif; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.05em; border-radius: 100px; cursor: pointer; transition: all 0.2s; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; 
        }
        .proj-link-btn svg { width: 16px; height: 16px; }
        .proj-link-btn.dark { background: #0A0A0A; color: #FAFAF8; border: none; }
        .proj-link-btn.dark:hover { background: #2A2A2A; transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.15); }
        .proj-link-btn.light { background: transparent; color: #0A0A0A; border: 1px solid rgba(10,10,10,0.2); }
        .proj-link-btn.light:hover { border-color: #0A0A0A; transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.06); }
        .proj-link-btn.media { background: transparent; color: #2A2A2A; border: 1px dashed rgba(10,10,10,0.3); }
        .proj-link-btn.media:hover { border-style: solid; border-color: #0A0A0A; transform: translateY(-2px); }

        /* MODAL */
        .modal-overlay {
          position: fixed; inset: 0; background: rgba(10,10,10,0.85); backdrop-filter: blur(6px);
          z-index: 99999; display: flex; align-items: center; justify-content: center;
          padding: 2rem; opacity: 0; animation: fadeIn 0.3s forwards;
        }
        @keyframes fadeIn { to { opacity: 1; } }
        .modal-content {
          background: #FAFAF8; width: 100%; max-width: 900px; max-height: 90vh;
          border-radius: 16px; overflow: hidden; position: relative;
          box-shadow: 0 24px 48px rgba(0,0,0,0.2); transform: translateY(20px);
          animation: slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards;
          display: flex; flex-direction: column;
        }
        @keyframes slideUp { to { transform: translateY(0); } }
        .modal-header { padding: 1.5rem 2rem; border-bottom: 1px solid rgba(10,10,10,0.08); display: flex; justify-content: space-between; align-items: center; }
        .modal-title { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 1.5rem; }
        .modal-close { cursor: pointer; font-size: 1.5rem; line-height: 1; opacity: 0.5; transition: opacity 0.2s; background: none; border: none; padding: 0.5rem; }
        .modal-close:hover { opacity: 1; }
        .modal-body { padding: 2rem; overflow-y: auto; display: flex; flex-direction: column; gap: 2rem; }
        .modal-media-wrap { border-radius: 8px; overflow: hidden; border: 1px solid rgba(10,10,10,0.08); background: #E8E6E1; }
        .modal-media-wrap img { width: 100%; display: block; object-fit: cover; }
        .modal-section-title { font-family: 'Roboto', sans-serif; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.75rem; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(10,10,10,0.5); }
        .modal-actions { display: flex; gap: 1rem; padding-top: 1rem; border-top: 1px solid rgba(10,10,10,0.08); }
        .proj-arrow { font-size: 1.5rem; color: rgba(10,10,10,0.2); transition: transform 0.3s; padding-top: 0.5rem; }

        /* SKILLS */
        .skills-wrap { }
        .skills-cat-label { font-family: 'Roboto', sans-serif; font-size: 0.7rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(10,10,10,0.35); margin-bottom: 1rem; display: flex; align-items: center; gap: 1rem; }
        .skills-cat-label::after { content: ''; flex: 1; height: 1px; background: rgba(10,10,10,0.08); }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 1px; background: rgba(10,10,10,0.08); margin-bottom: 1.5rem; }
        .skill-cell {
          background: #FAFAF8; padding: 2.25rem 1.5rem;
          display: flex; flex-direction: column; align-items: center; gap: 0.75rem;
          transition: background 0.2s; cursor: default;
        }
        .skill-cell:hover { background: #0A0A0A; }
        .skill-cell:hover .skill-icon-txt { color: #FAFAF8; }
        .skill-cell:hover .skill-name { color: #FAFAF8; }
        .skill-icon-txt { font-size: 1.5rem; color: rgba(10,10,10,0.35); transition: color 0.2s; font-family: 'Roboto', sans-serif; }
        .skill-name { font-family: 'Roboto', sans-serif; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.08em; color: rgba(10,10,10,0.65); transition: color 0.2s; }

        /* ABOUT */
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
        .about-intro { font-family: 'Montserrat', sans-serif; font-size: clamp(1.1rem, 2vw, 1.4rem); font-weight: 400; line-height: 1.8; color: rgba(10,10,10,0.7); margin-bottom: 2rem; }
        .about-intro em { font-style: italic; }
        .about-meta { display: flex; flex-direction: column; gap: 0.75rem; }
        .meta-row { display: flex; gap: 1.5rem; align-items: baseline; }
        .meta-label { font-family: 'Roboto', sans-serif; font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(10,10,10,0.3); width: 80px; flex-shrink: 0; }
        .meta-val { font-family: 'Roboto', sans-serif; font-size: 0.95rem; color: rgba(10,10,10,0.65); }
        .timeline-wrap { display: flex; flex-direction: column; }
        .tl-item { display: grid; grid-template-columns: 90px 1fr; gap: 2rem; padding: 1.75rem 0; border-bottom: 1px solid rgba(10,10,10,0.08); }
        .tl-item:first-child { border-top: 1px solid rgba(10,10,10,0.08); }
        .tl-year { font-family: 'Roboto', sans-serif; font-size: 0.7rem; letter-spacing: 0.1em; color: rgba(10,10,10,0.35); padding-top: 0.15rem; }
        .tl-type-badge { display: inline-block; font-family: 'Roboto', sans-serif; font-size: 0.6rem; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.15rem 0.5rem; border-radius: 100px; margin-bottom: 0.4rem; }
        .tl-type-badge.edu { background: rgba(10,10,10,0.06); color: rgba(10,10,10,0.45); }
        .tl-type-badge.work { background: #0A0A0A; color: #FAFAF8; }
        .tl-title { font-family: 'Montserrat', sans-serif; font-size: 1rem; font-weight: 700; margin-bottom: 0.2rem; }
        .tl-place { font-family: 'Roboto', sans-serif; font-size: 0.78rem; color: rgba(10,10,10,0.45); margin-bottom: 0.2rem; }
        .tl-detail { font-family: 'Roboto', sans-serif; font-size: 0.72rem; color: rgba(10,10,10,0.3); }

        /* CONTACT */
        .contact-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 5rem; align-items: start; }
        .contact-info-list { display: flex; flex-direction: column; gap: 0; }
        .contact-row { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 0; border-bottom: 1px solid rgba(10,10,10,0.08); }
        .contact-row:first-child { border-top: 1px solid rgba(10,10,10,0.08); }
        .contact-label { font-family: 'Roboto', sans-serif; font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(10,10,10,0.35); }
        .contact-val { font-family: 'Roboto', sans-serif; font-size: 0.95rem; color: rgba(10,10,10,0.7); text-decoration: none; transition: color 0.2s; }
        .contact-val:hover { color: #0A0A0A; }
        .form-group { display: flex; flex-direction: column; gap: 1rem; }
        .form-field { position: relative; }
        .form-label { font-family: 'Roboto', sans-serif; font-size: 0.65rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(10,10,10,0.4); display: block; margin-bottom: 0.5rem; }
        .form-input {
          width: 100%; padding: 0.9rem 0; background: transparent;
          border: none; border-bottom: 1px solid rgba(10,10,10,0.15);
          font-family: 'Montserrat', sans-serif; font-size: 1rem; color: #0A0A0A;
          outline: none; transition: border-color 0.2s;
        }
        .form-input:focus { border-bottom-color: #0A0A0A; }
        .form-input::placeholder { color: rgba(10,10,10,0.25); font-style: italic; }
        textarea.form-input { resize: none; min-height: 100px; }
        .send-btn { width: 100%; padding: 1rem; background: #0A0A0A; color: #FAFAF8; border: none; border-radius: 0; font-family: 'Roboto', sans-serif; font-size: 0.8rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; margin-top: 0.5rem; }
        .send-btn:hover { background: #1A1A1A; }
        .success-msg { font-family: 'Roboto', sans-serif; font-size: 0.95rem; color: rgba(10,10,10,0.5); text-align: center; padding: 1rem; border: 1px solid rgba(10,10,10,0.1); }

        /* FOOTER */
        footer { border-top: 1px solid rgba(10,10,10,0.08); padding: 2rem clamp(1.5rem, 5vw, 4rem); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; max-width: 1280px; margin: 0 auto; }
        .footer-copy { font-family: 'Roboto', sans-serif; font-size: 0.72rem; color: rgba(10,10,10,0.3); letter-spacing: 0.05em; }
        .footer-links { display: flex; gap: 2rem; }
        .footer-link { font-family: 'Roboto', sans-serif; font-size: 0.72rem; color: rgba(10,10,10,0.3); text-decoration: none; letter-spacing: 0.08em; text-transform: uppercase; transition: color 0.2s; }
        .footer-link:hover { color: #0A0A0A; }

        @media (max-width: 900px) {
          .project-card { padding: 2rem 1.5rem; }
          .about-grid { grid-template-columns: 1fr; gap: 3rem; }
          .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
          .nav-links, .hire-btn { display: none; }
          .hamburger { display: flex; }
          .tl-item { grid-template-columns: 70px 1fr; gap: 1.25rem; }
        }
        @media (max-width: 600px) {
          .sec-header { flex-direction: column; align-items: flex-start; }
          .hero-bottom { flex-direction: column-reverse; align-items: flex-start; }
          .skills-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>

      {/* Custom cursor */}
      <div className={`cursor-dot${hoverBig ? " big" : ""}`} style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring" style={{ left: cursor.x, top: cursor.y }} />

      {/* NAV */}
      <nav className={scrolled ? "scrolled" : ""}>
        <div className="nav-logo" onClick={() => scrollTo("home")}>S.I.M.L</div>
        <ul className="nav-links">
          {NAV.map(n => (
            <li key={n} className={`nav-link${active === n.toLowerCase() ? " active" : ""}`} onClick={() => scrollTo(n.toLowerCase())}>{n}</li>
          ))}
        </ul>
        <button className="hire-btn" onClick={() => scrollTo("contact")} onMouseEnter={() => setHoverBig(true)} onMouseLeave={() => setHoverBig(false)}>
          Hire Me
        </button>
        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          <span /><span /><span />
        </div>
      </nav>

      {/* MOBILE NAV */}
      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem", fontSize: "1.5rem", cursor: "pointer" }} onClick={() => setMenuOpen(false)}>✕</div>
        {["Home", ...NAV].map(n => (
          <div key={n} className="mobile-nav-item" onClick={() => scrollTo(n.toLowerCase())}>{n}</div>
        ))}
      </div>

      {/* HERO */}
      <div id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: "7rem", position: "relative" }}>
        <div className="hero-wrap">
          <Motion delay={0.1}>
            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              👋 Hi, my name is Sangeetha and I am a
            </div>
          </Motion>
          <Motion delay={0.2}>
            <div className="hero-name">Sangeetha Immaculate Mary L</div>
          </Motion>
          <Motion delay={0.3}>
            <div className="hero-title-wrap">
              <div className="hero-ghost">
                <span className="hero-ghost-text">Developer</span>
              </div>
              <h1 className="hero-heading">Frontend<br /><em>Developer.</em></h1>
            </div>
          </Motion>
          <Motion delay={0.45}>
            <div className="hero-bottom">
              <div>
                <p className="hero-sub">
                  Aspiring software developer passionate about building<br />responsive and interactive web applications.
                </p>
                <div className="hero-btns">
                  <button className="btn-blk" onClick={() => scrollTo("projects")} onMouseEnter={() => setHoverBig(true)} onMouseLeave={() => setHoverBig(false)}>View Projects</button>
                  <button className="btn-ghost" onClick={() => scrollTo("contact")} onMouseEnter={() => setHoverBig(true)} onMouseLeave={() => setHoverBig(false)}>Contact Me</button>
                </div>
              </div>
              <div className="hero-avatar-wrap">
                <div className="hero-avatar">👩‍💻</div>
              </div>
            </div>
          </Motion>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line" />
          Scroll
        </div>
      </div>

      <hr className="divider" />

      {/* PROJECTS */}
      <section id="projects">
        <Motion delay={0}>
          <div className="sec-header">
            <div>
              <div className="sec-index">01 — Selected Work</div>
              <h2 className="sec-title">Featured <em>Projects</em></h2>
            </div>
            <p className="sec-note">A selection of projects built with modern web technologies and focused on clean user experience.</p>
          </div>
        </Motion>
        <div className="projects-list">
          {PROJECTS.map((p, i) => (
            <Motion key={p.num} delay={i * 0.1}>
              <div className="project-card">
                <div className="proj-body">
                  <div className="proj-title">{p.title}</div>
                  <div className="proj-desc">{p.desc}</div>
                  <div className="proj-tech">{p.tech.map(t => <span className="tech-pill" key={t}>{t}</span>)}</div>
                  <div className="proj-links">
                    <a className="proj-link-btn dark" href={p.github} target="_blank" rel="noreferrer">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </Motion>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* SKILLS */}
      <section id="skills">
        <Motion delay={0}>
          <div className="sec-header">
            <div>
              <div className="sec-index">02 — Technical Skills</div>
              <h2 className="sec-title">What I <em>Know</em></h2>
            </div>
            <p className="sec-note">Technologies and tools I work with to build modern, performant web applications.</p>
          </div>
        </Motion>
        <Motion delay={0.1}>
          <div className="skills-cat-label">Programming Languages</div>
          <div className="skills-grid">
            {SKILLS_LANG.map(s => (
              <div className="skill-cell" key={s.name}>
                <span className="skill-icon-txt">{s.icon}</span>
                <span className="skill-name">{s.name}</span>
              </div>
            ))}
          </div>
        </Motion>
        <Motion delay={0.2}>
          <div className="skills-cat-label">Frameworks & Tools</div>
          <div className="skills-grid">
            {SKILLS_TOOLS.map(s => (
              <div className="skill-cell" key={s.name}>
                <span className="skill-icon-txt">{s.icon}</span>
                <span className="skill-name">{s.name}</span>
              </div>
            ))}
          </div>
        </Motion>
      </section>

      <hr className="divider" />

      {/* ABOUT */}
      <section id="about">
        <Motion delay={0}>
          <div className="sec-header">
            <div>
              <div className="sec-index">03 — About</div>
              <h2 className="sec-title">Who <em>I Am</em></h2>
            </div>
          </div>
        </Motion>
        <div className="about-grid">
          <Motion delay={0.1}>
            <div>
              <p className="about-intro">
                I am an aspiring software developer with experience building web applications using <em>React</em> and modern web technologies. I enjoy creating <em>responsive and user-friendly</em> applications and continuously learning new technologies.
              </p>
              <div className="about-meta">
                {[
                  ["Location", "Ooty, Tamil Nadu, India"],
                  ["Role", "Frontend Developer"],
                  ["Status", "Open to opportunities"],
                  ["Degree", "B.E CSE — 2026"],
                ].map(([l, v]) => (
                  <div className="meta-row" key={l}>
                    <span className="meta-label">{l}</span>
                    <span className="meta-val">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Motion>
          <Motion delay={0.2}>
            <div className="timeline-wrap">
              {TIMELINE.map((t, i) => (
                <div className="tl-item" key={i}>
                  <div className="tl-year">{t.year}</div>
                  <div>
                    <span className={`tl-type-badge ${t.type}`}>{t.type === "edu" ? "Education" : "Internship"}</span>
                    <div className="tl-title">{t.title}</div>
                    <div className="tl-place">{t.place}</div>
                    <div className="tl-detail">{t.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </Motion>
        </div>
      </section>

      <hr className="divider" />

      {/* CONTACT */}
      <section id="contact">
        <Motion delay={0}>
          <div className="sec-header">
            <div>
              <div className="sec-index">04 — Contact</div>
              <h2 className="sec-title">Let's <em>Talk</em></h2>
            </div>
            <p className="sec-note">Have a project in mind or just want to say hi? My inbox is always open.</p>
          </div>
        </Motion>
        <div className="contact-grid">
          <Motion delay={0.1}>
            <div className="contact-info-list">
              {[
                ["Email", "sangeethaimmaculate671@gmail.com", "mailto:sangeethaimmaculate671@gmail.com"],
                ["Phone", "+91 6380986436", "tel:+916380986436"],
                ["LinkedIn", "linkedin.com/in/sangeetha-tech", "https://linkedin.com/in/sangeetha-tech"],
                ["GitHub", "github.com/sangeethaimmaculate", "https://github.com/sangeethaimmaculate"],
              ].map(([l, v, href]) => (
                <div className="contact-row" key={l}>
                  <span className="contact-label">{l}</span>
                  <a className="contact-val" href={href} target="_blank" rel="noreferrer">{v}</a>
                </div>
              ))}
            </div>
          </Motion>
          <Motion delay={0.2}>
            {sent ? (
              <div className="success-msg">Message received — I'll be in touch soon.</div>
            ) : (
              <form className="form-group" onSubmit={handleSend}>
                <div className="form-field">
                  <label className="form-label">Name</label>
                  <input className="form-input" placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea className="form-input" placeholder="Tell me about your project…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                </div>
                <button type="submit" className="send-btn">Send Message →</button>
              </form>
            )}
          </Motion>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-copy">© 2026 Sangeetha Immaculate Mary L — All rights reserved</div>
        <div className="footer-links">
          <a className="footer-link" href="https://github.com/sangeethaimmaculate" target="_blank" rel="noreferrer">GitHub</a>
          <a className="footer-link" href="https://linkedin.com/in/sangeetha-tech" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
