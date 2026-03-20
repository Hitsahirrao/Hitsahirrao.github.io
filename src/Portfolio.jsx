import { useState, useEffect, useCallback } from "react";

/* ─── Typed hook ─────────────────────────────────────────────────── */
function useTyped(strings, typeSpeed = 55, backSpeed = 30) {
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState("typing");
  const [si, setSi] = useState(0);
  const [ci, setCi] = useState(0);
  useEffect(() => {
    const cur = strings[si];
    let t;
    if (phase === "typing") {
      if (ci < cur.length) t = setTimeout(() => setCi(c => c + 1), typeSpeed);
      else t = setTimeout(() => setPhase("deleting"), 1800);
    } else {
      if (ci > 0) t = setTimeout(() => setCi(c => c - 1), backSpeed);
      else { setSi(i => (i + 1) % strings.length); setPhase("typing"); }
    }
    setDisplay(cur.slice(0, ci));
    return () => clearTimeout(t);
  }, [phase, ci, si, strings, typeSpeed, backSpeed]);
  return display;
}

/* ─── Data ───────────────────────────────────────────────────────── */
const ROLES = ["Cyber Security Specialist", "Creative Developer", "Problem Solver", "Full-Stack Enthusiast"];

const NAV = [
  { id: "home",          label: "Home" },
  { id: "about",         label: "About" },
  { id: "projects",      label: "Projects" },
  { id: "certifications",label: "Certifications" },
  { id: "achievements",  label: "Achievements" },
  { id: "contact",       label: "Contact" },
];

const EDUCATION = [
  { school: "Atal Bihari Vajpayee IIITM, Gwalior",            degree: "M.Tech – Information & Cyber Security",           period: "2024 – 2026", score: "CGPA 7.21 / 10" },
  { school: "Guru Gobind Singh College of Engineering, Nashik", degree: "B.E – Mechanical (Hons. Minor in AI & ML)",      period: "2020 – 2023", score: "CGPA 8.27 / 10" },
  { school: "R. C. Patel Polytechnics, Shirpur",               degree: "Diploma – Mechanical Engineering",                period: "2017 – 2020", score: "81.95 %" },
  { school: "R. R. Vidyalaya, Jalgaon",                        degree: "SSC",                                             period: "2017",        score: "84.40 %" },
];

const SKILLS = [
  { name: "C++",            pct: 90 },
  { name: "Web Development",pct: 80 },
  { name: "Cyber Security", pct: 75 },
  { name: "Python",         pct: 70 },
];

const TAGS = ["C++", "Python", "HTML", "CSS", "JavaScript", "Linux", "Networking"];

const PROJECTS = [
  {
    num: "01", emoji: "🛡️", title: "Malware Scanner",
    desc: "Qt-based signature-driven malware scanner with GUI, progress indication, and detailed scan logging for accurate threat detection.",
    stack: ["Qt", "Python"], live: true,
  },
  {
    num: "02", emoji: "🏨", title: "Hotel Management System",
    desc: "Java application automating hotel operations — booking, billing, staff roles, and secure records with role-based access and database support.",
    stack: ["Java", "SQL"], live: false,
  },
  {
    num: "03", emoji: "🏦", title: "Bank Management System",
    desc: "Core banking simulator covering transactions, loan processing, robust exception handling, and data security principles.",
    stack: ["Java", "OOP"], live: false,
  },
];

const CERTS = [
  { title: "Programming Essentials in Python",    issuer: "Python Institute", year: "2023" },
  { title: "Introduction to C Programming",       issuer: "TCSION",          year: "2023" },
  { title: "Introduction to Artificial Intelligence", issuer: "TCSION",      year: "2023" },
];

/* ─── CSS ────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

:root {
  --navy:   #080C14;
  --navy2:  #0E1420;
  --navy3:  #141C2C;
  --border: rgba(201,168,76,0.18);
  --gold:   #C9A84C;
  --gold2:  #E8C96A;
  --cream:  #F0EAD6;
  --white:  #FAFAF8;
  --muted:  #8A93A6;
  --accent: #4A9EBA;
  --ff-head: 'Playfair Display', Georgia, serif;
  --ff-body: 'DM Sans', sans-serif;
  --ff-mono: 'DM Mono', monospace;
}

body {
  font-family: var(--ff-body);
  background: var(--navy);
  color: var(--white);
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--navy2); }
::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

/* Animations */
@keyframes fadeUp  { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
@keyframes blink   { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes barFill { from { width:0 } to { width:var(--w) } }
@keyframes pulse   { 0%,100%{box-shadow:0 0 0 0 rgba(201,168,76,.35)} 50%{box-shadow:0 0 0 10px rgba(201,168,76,0)} }
@keyframes float   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

.fade-up { animation: fadeUp .7s ease both; }

/* ── Navbar ── */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 999;
  background: rgba(8,12,20,0.88); backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border); height: 68px;
}
.navbar-inner {
  max-width: 1200px; margin: 0 auto; padding: 0 32px;
  height: 100%; display: flex; align-items: center; justify-content: space-between;
}
.nav-logo {
  font-family: var(--ff-head); font-size: 1.35rem; font-weight: 900;
  letter-spacing: -.02em; color: var(--cream);
  display: flex; align-items: center; gap: 10px;
}
.nav-logo-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--gold); flex-shrink: 0; animation: pulse 2.5s infinite;
}
.nav-links { display: flex; gap: 2px; }
.nav-link {
  font-size: .82rem; font-weight: 500; letter-spacing: .06em; text-transform: uppercase;
  padding: .45rem .85rem; border-radius: 6px; color: var(--muted);
  transition: color .2s, background .2s; cursor: pointer; font-family: var(--ff-mono);
}
.nav-link:hover  { color: var(--cream); background: rgba(255,255,255,0.05); }
.nav-link.active { color: var(--gold);  background: rgba(201,168,76,0.1); }
.nav-toggle {
  display: none; flex-direction: column; gap: 5px; cursor: pointer;
  background: none; border: none; padding: 4px;
}
.nav-bar { width: 22px; height: 2px; background: var(--muted); border-radius: 2px; transition: .3s; display: block; }

/* ── Section chrome ── */
.section-label {
  font-family: var(--ff-mono); font-size: .72rem; letter-spacing: .16em;
  text-transform: uppercase; color: var(--gold); margin-bottom: .9rem;
  display: flex; align-items: center; gap: 10px;
}
.section-label::before { content: ''; display: block; width: 28px; height: 1px; background: var(--gold); }
.section-title {
  font-family: var(--ff-head); font-size: clamp(2rem,4vw,2.8rem);
  font-weight: 900; color: var(--cream); line-height: 1.15; letter-spacing: -.02em;
}
.divider { height: 1px; background: var(--border); }

/* ── Hero ── */
.hero {
  min-height: 100vh; display: flex; align-items: center;
  padding: 120px 32px 80px; position: relative; overflow: hidden;
  background:
    radial-gradient(ellipse 60% 60% at 70% 40%, rgba(201,168,76,0.06) 0%, transparent 65%),
    radial-gradient(ellipse 50% 50% at 20% 70%, rgba(74,158,186,0.07) 0%, transparent 65%),
    var(--navy);
}
.hero::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23C9A84C' fill-opacity='0.025'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.hero-inner { max-width: 1200px; margin: 0 auto; width: 100%; z-index: 1; position: relative; }
.hero-eyebrow {
  font-family: var(--ff-mono); font-size: .78rem; letter-spacing: .18em;
  text-transform: uppercase; color: var(--gold); margin-bottom: 1.4rem;
  display: flex; align-items: center; gap: 12px;
}
.hero-eyebrow::before { content: ''; display: block; width: 36px; height: 1px; background: var(--gold); }
.hero-name {
  font-family: var(--ff-head); font-size: clamp(3.2rem,8vw,6.5rem);
  font-weight: 900; line-height: 1.0; letter-spacing: -.03em;
  color: var(--cream); margin-bottom: .5rem;
}
.hero-name span { color: var(--gold); }
.hero-role {
  font-size: clamp(1.1rem,2.5vw,1.5rem); font-weight: 300; color: var(--muted);
  margin-bottom: 2.4rem; height: 2.2rem; display: flex; align-items: center; gap: 8px;
}
.hero-role strong { color: var(--accent); font-weight: 500; }
.cursor { animation: blink 1s infinite; color: var(--gold); }
.hero-bio {
  max-width: 560px; font-size: 1.05rem; line-height: 1.8;
  color: var(--muted); margin-bottom: 2.8rem; font-weight: 300;
}
.hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

.scroll-hint {
  position: absolute; bottom: 36px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  font-family: var(--ff-mono); font-size: .68rem; letter-spacing: .12em;
  text-transform: uppercase; color: var(--muted); animation: float 3s ease-in-out infinite;
}
.scroll-line { width: 1px; height: 48px; background: linear-gradient(var(--gold), transparent); }

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: .75rem 1.8rem; border-radius: 8px; font-family: var(--ff-body);
  font-size: .9rem; font-weight: 600; letter-spacing: .02em;
  cursor: pointer; transition: all .25s; border: none;
}
.btn-primary { background: var(--gold); color: var(--navy); }
.btn-primary:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(201,168,76,.30); }
.btn-outline { background: transparent; color: var(--cream); border: 1px solid rgba(255,255,255,0.2); }
.btn-outline:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.35); transform: translateY(-2px); }

/* ── About ── */
.section { padding: 100px 32px; }
.container { max-width: 1200px; margin: 0 auto; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; margin-top: 3rem; }
.skill-tags { display: flex; flex-wrap: wrap; gap: .55rem; margin-bottom: 2rem; }
.skill-tag {
  font-family: var(--ff-mono); font-size: .75rem; font-weight: 500; letter-spacing: .04em;
  padding: .32rem .8rem; border-radius: 4px; border: 1px solid var(--border); color: var(--muted);
  transition: border-color .2s, color .2s;
}
.skill-tag:hover { border-color: var(--gold); color: var(--gold); }
.skill-row { margin-bottom: 1.2rem; }
.skill-meta { display: flex; justify-content: space-between; margin-bottom: .5rem; font-size: .83rem; font-weight: 500; }
.skill-meta span:last-child { font-family: var(--ff-mono); color: var(--gold); }
.skill-track { height: 3px; background: rgba(255,255,255,0.07); border-radius: 2px; overflow: hidden; }
.skill-fill { height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--accent), var(--gold)); animation: barFill 1.3s ease forwards; }

.edu-label { font-family: var(--ff-mono); font-size: .8rem; letter-spacing: .08em; color: var(--gold); margin-bottom: 1.2rem; text-transform: uppercase; }
.edu-item {
  padding: 1.4rem 1.6rem; background: var(--navy2);
  border: 1px solid var(--border); border-radius: 8px;
  transition: border-color .2s, background .2s; margin-bottom: .6rem;
  position: relative; overflow: hidden;
}
.edu-item::before {
  content: ''; position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px; background: var(--gold); border-radius: 0 2px 2px 0;
}
.edu-item:hover { border-color: rgba(201,168,76,.35); background: var(--navy3); }
.edu-school { font-size: .95rem; font-weight: 600; color: var(--cream); margin-bottom: .2rem; }
.edu-degree { font-size: .85rem; color: var(--muted); margin-bottom: .5rem; }
.edu-meta { display: flex; gap: .6rem; flex-wrap: wrap; }
.edu-tag {
  font-family: var(--ff-mono); font-size: .72rem; letter-spacing: .04em;
  color: var(--gold); background: rgba(201,168,76,0.1); padding: .2rem .55rem; border-radius: 4px;
}

/* ── Projects ── */
.projects-bg { background: var(--navy2); }
.project-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(320px,1fr));
  gap: 1.5px; margin-top: 3rem;
  background: var(--border); border: 1px solid var(--border); border-radius: 12px; overflow: hidden;
}
.project-card {
  background: var(--navy); padding: 2.2rem 2rem;
  transition: background .2s; display: flex; flex-direction: column; gap: 1rem;
}
.project-card:hover { background: var(--navy3); }
.project-num  { font-family: var(--ff-mono); font-size: .72rem; letter-spacing: .1em; color: var(--gold); opacity: .7; }
.project-icon { font-size: 2.2rem; line-height: 1; }
.project-title { font-family: var(--ff-head); font-size: 1.35rem; font-weight: 700; color: var(--cream); line-height: 1.2; }
.project-desc  { font-size: .88rem; line-height: 1.7; color: var(--muted); flex: 1; }
.stack-tags  { display: flex; gap: .5rem; flex-wrap: wrap; }
.stack-tag {
  font-family: var(--ff-mono); font-size: .72rem; font-weight: 500;
  padding: .22rem .6rem; border-radius: 4px;
  background: rgba(74,158,186,0.12); color: var(--accent); border: 1px solid rgba(74,158,186,0.2);
}
.project-links { display: flex; gap: .75rem; margin-top: .5rem; }
.proj-link {
  font-size: .8rem; font-weight: 600; font-family: var(--ff-mono); letter-spacing: .04em;
  padding: .38rem .85rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.12);
  color: var(--muted); transition: all .2s; cursor: pointer;
}
.proj-link:hover { border-color: var(--gold); color: var(--gold); background: rgba(201,168,76,0.07); }

/* ── Certifications ── */
.cert-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px,1fr)); gap: 1.2rem; margin-top: 3rem; }
.cert-card {
  background: var(--navy2); border: 1px solid var(--border); border-radius: 10px;
  padding: 1.6rem 1.5rem; transition: border-color .2s, transform .2s;
}
.cert-card:hover { border-color: rgba(201,168,76,.4); transform: translateY(-3px); }
.cert-badge  { font-size: 1.8rem; margin-bottom: .9rem; }
.cert-title  { font-size: .97rem; font-weight: 600; color: var(--cream); margin-bottom: .4rem; line-height: 1.4; }
.cert-issuer { font-family: var(--ff-mono); font-size: .75rem; color: var(--gold); }

/* ── Achievements ── */
.achievement-card {
  background: var(--navy2); border: 1px solid var(--border); border-radius: 12px;
  padding: 2.4rem; max-width: 740px; display: flex; gap: 2rem; align-items: flex-start;
  margin-top: 3rem; transition: border-color .2s;
}
.achievement-card:hover { border-color: rgba(201,168,76,.4); }
.ach-icon  { font-size: 2.8rem; flex-shrink: 0; animation: float 4s ease-in-out infinite; }
.ach-year  { font-family: var(--ff-mono); font-size: .72rem; letter-spacing: .1em; color: var(--gold); margin-bottom: .5rem; }
.ach-title { font-family: var(--ff-head); font-size: 1.3rem; font-weight: 700; color: var(--cream); margin-bottom: .7rem; }
.ach-desc  { font-size: .92rem; line-height: 1.75; color: var(--muted); }
.ach-desc strong { color: var(--gold); font-weight: 600; }

/* ── Contact ── */
.contact-bg   { background: var(--navy2); }
.contact-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 5rem; align-items: start; margin-top: 3rem; }
.contact-intro { font-size: 1rem; line-height: 1.8; color: var(--muted); margin-bottom: 2rem; font-weight: 300; }
.contact-social { display: flex; flex-direction: column; gap: .75rem; }
.social-link {
  display: flex; align-items: center; gap: .9rem; padding: .85rem 1.1rem;
  background: var(--navy); border: 1px solid var(--border); border-radius: 8px;
  transition: border-color .2s, background .2s, transform .2s; font-size: .9rem; font-weight: 500;
}
.social-link:hover { border-color: rgba(201,168,76,.4); background: var(--navy3); transform: translateX(4px); }
.social-icon {
  width: 36px; height: 36px; border-radius: 8px; display: flex;
  align-items: center; justify-content: center; font-size: 1rem;
  background: rgba(201,168,76,0.1); flex-shrink: 0;
}
.social-label { font-size: .75rem; color: var(--muted); font-family: var(--ff-mono); letter-spacing: .04em; }
.social-name  { font-weight: 600; font-size: .9rem; color: var(--cream); }

.form-group { display: flex; flex-direction: column; gap: .5rem; margin-bottom: 1.2rem; }
.form-label {
  font-family: var(--ff-mono); font-size: .72rem; letter-spacing: .1em;
  text-transform: uppercase; color: var(--muted);
}
.form-input {
  background: var(--navy); border: 1px solid rgba(255,255,255,0.09);
  color: var(--white); padding: .8rem 1rem; border-radius: 8px;
  font-family: var(--ff-body); font-size: .93rem; outline: none;
  transition: border-color .2s; resize: none; width: 100%;
}
.form-input:focus { border-color: var(--gold); }
.form-input::placeholder { color: rgba(255,255,255,0.2); }
.form-success {
  background: rgba(74,158,186,0.12); border: 1px solid rgba(74,158,186,0.3);
  border-radius: 8px; padding: .9rem 1.2rem; font-size: .88rem; color: var(--accent);
  display: flex; align-items: center; gap: .6rem;
}

/* ── Footer ── */
.footer {
  padding: 1.8rem 32px; border-top: 1px solid var(--border);
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;
  background: var(--navy);
}
.footer-copy  { font-size: .82rem; color: var(--muted); font-family: var(--ff-mono); }
.footer-name  { color: var(--gold); }
.footer-links { display: flex; gap: 1.5rem; }
.footer-link  {
  font-size: .8rem; color: var(--muted); transition: color .2s;
  font-family: var(--ff-mono); cursor: pointer; text-transform: capitalize;
}
.footer-link:hover { color: var(--gold); }

/* ── Responsive ── */
@media (max-width: 900px) {
  .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
  .project-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-links.open {
    display: flex; flex-direction: column; position: absolute;
    top: 68px; left: 0; right: 0; background: rgba(8,12,20,.98);
    border-bottom: 1px solid var(--border); padding: 1rem 0;
  }
  .nav-toggle { display: flex; }
  .hero        { padding: 100px 24px 60px; }
  .section     { padding: 70px 24px; }
  .footer      { flex-direction: column; text-align: center; }
  .scroll-hint { display: none; }
  .achievement-card { flex-direction: column; gap: 1rem; padding: 1.8rem; }
}
`;

/* ─── Portfolio Component ────────────────────────────────────────── */
export default function Portfolio() {
  const [active,   setActive]   = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [form,     setForm]     = useState({ name: "", email: "", message: "" });
  const [sent,     setSent]     = useState(false);
  const typed = useTyped(ROLES);

  /* scroll-spy */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.45 }
    );
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const scrollTo = useCallback(id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ── Navbar ── */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-logo">
            <span className="nav-logo-dot" />
            Hitesh Ahirrao
          </div>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {NAV.map(({ id, label }) => (
              <span
                key={id}
                className={`nav-link ${active === id ? "active" : ""}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </span>
            ))}
          </nav>

          <button className="nav-toggle" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            <span className="nav-bar" style={{ transform: menuOpen ? "rotate(45deg) translate(5px,5px)"  : "none" }} />
            <span className="nav-bar" style={{ opacity:   menuOpen ? 0 : 1 }} />
            <span className="nav-bar" style={{ transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section id="home" className="hero">
        <div className="hero-inner fade-up">
          <div className="hero-eyebrow">Portfolio · 2025</div>
          <h1 className="hero-name">Hitesh <span>Ahirrao</span></h1>
          <div className="hero-role">
            <strong>{typed}</strong>
            <span className="cursor">|</span>
          </div>
          <p className="hero-bio">
            A tech enthusiast specializing in Information &amp; Cyber Security, passionate about building
            secure systems and elegant digital experiences. Eager to innovate, learn, and collaborate.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo("projects")}>View Projects →</button>
            <a href="/resume.pdf" className="btn btn-outline" download>Download CV</a>
          </div>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line" />
          scroll
        </div>
      </section>

      <div className="divider" />

      {/* ── About ── */}
      <section id="about" className="section">
        <div className="container">
          <div className="fade-up">
            <div className="section-label">01 — About</div>
            <h2 className="section-title">Background &amp; Skills</h2>
          </div>
          <div className="about-grid">
            {/* Left */}
            <div className="fade-up" style={{ animationDelay: ".1s" }}>
              <p style={{ fontSize: "1rem", lineHeight: 1.85, color: "var(--muted)", marginBottom: "2rem", fontWeight: 300 }}>
                Hi, I'm Hitesh — a Master's student in Information &amp; Cyber Security at ABV-IIITM Gwalior.
                I blend engineering fundamentals from my mechanical background with modern software development
                and security expertise to create solutions that are both robust and meaningful.
              </p>
              <div className="skill-tags">
                {TAGS.map(t => <span key={t} className="skill-tag">{t}</span>)}
              </div>
              {SKILLS.map((s, i) => (
                <div key={i} className="skill-row">
                  <div className="skill-meta">
                    <span>{s.name}</span>
                    <span>{s.pct}%</span>
                  </div>
                  <div className="skill-track">
                    <div className="skill-fill" style={{ "--w": `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Right */}
            <div className="fade-up" style={{ animationDelay: ".2s" }}>
              <div className="edu-label">Education</div>
              {EDUCATION.map((e, i) => (
                <div key={i} className="edu-item">
                  <div className="edu-school">{e.school}</div>
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-meta">
                    <span className="edu-tag">{e.period}</span>
                    <span className="edu-tag">{e.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Projects ── */}
      <section id="projects" className="section projects-bg">
        <div className="container">
          <div className="fade-up">
            <div className="section-label">02 — Projects</div>
            <h2 className="section-title">Selected Work</h2>
          </div>
          <div className="project-grid">
            {PROJECTS.map((p, i) => (
              <div key={i} className="project-card fade-up" style={{ animationDelay: `${i * .12}s` }}>
                <div className="project-num">{p.num}</div>
                <div className="project-icon">{p.emoji}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="stack-tags">
                  {p.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
                </div>
                {p.live && (
                  <div className="project-links">
                    <span className="proj-link">↗ Live Demo</span>
                    <span className="proj-link">⌥ Source</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Certifications ── */}
      <section id="certifications" className="section">
        <div className="container">
          <div className="fade-up">
            <div className="section-label">03 — Certifications</div>
            <h2 className="section-title">Credentials</h2>
          </div>
          <div className="cert-grid">
            {CERTS.map((c, i) => (
              <div key={i} className="cert-card fade-up" style={{ animationDelay: `${i * .12}s` }}>
                <div className="cert-badge">🏅</div>
                <div className="cert-title">{c.title}</div>
                <div className="cert-issuer">{c.issuer} · {c.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Achievements ── */}
      <section id="achievements" className="section projects-bg">
        <div className="container">
          <div className="fade-up">
            <div className="section-label">04 — Achievements</div>
            <h2 className="section-title">Recognition</h2>
          </div>
          <div className="achievement-card fade-up">
            <div className="ach-icon">🏆</div>
            <div>
              <div className="ach-year">2020</div>
              <div className="ach-title">Hindustan Formula Championship — Season 3</div>
              <div className="ach-desc">
                As Vice-Captain, led a multidisciplinary team to design and build a go-kart entirely from
                scratch. Competed against <strong>28 institutes</strong> and earned the{" "}
                <strong>Best Team</strong> award, demonstrating leadership, engineering rigour, and
                collaborative execution under pressure.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Contact ── */}
      <section id="contact" className="section contact-bg">
        <div className="container">
          <div className="fade-up">
            <div className="section-label">05 — Contact</div>
            <h2 className="section-title">Get In Touch</h2>
          </div>
          <div className="contact-grid">
            {/* Left */}
            <div className="fade-up" style={{ animationDelay: ".1s" }}>
              <p className="contact-intro">
                I'm open to new opportunities, collaborations, and conversations. Whether it's a project,
                a question, or just a hello — my inbox is always open.
              </p>
              <div className="contact-social">
                {[
                  { icon: "✉", label: "Email",    sub: "hiteshahirrao282001@gmail.com",  href: "mailto:hiteshahirrao282001@gmail.com" },
                  { icon: "💼", label: "LinkedIn", sub: "linkedin.com/in/hitesh-ahirrao", href: "https://linkedin.com/in/hitesh-ahirrao" },
                  { icon: "⌥", label: "GitHub",   sub: "github.com/Hitsahirrao",          href: "https://github.com/Hitsahirrao" },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-link">
                    <div className="social-icon">{s.icon}</div>
                    <div>
                      <div className="social-name">{s.label}</div>
                      <div className="social-label">{s.sub}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right – Form */}
            <div className="fade-up" style={{ animationDelay: ".2s" }}>
              {sent ? (
                <div className="form-success">✓ &nbsp;Message sent! I'll get back to you shortly.</div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input className="form-input" type="text" placeholder="Your full name"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" placeholder="your@email.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-input" rows={5} placeholder="Tell me about your project or opportunity…"
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-copy">
          © 2025 <span className="footer-name">Hitesh Ahirrao</span> · All rights reserved.
        </div>
        <div className="footer-links">
          {["home", "projects", "contact"].map(id => (
            <span key={id} className="footer-link" onClick={() => scrollTo(id)}>{id}</span>
          ))}
        </div>
      </footer>
    </>
  );
}
