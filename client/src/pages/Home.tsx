// Design: Système Signal — composition éditoriale asymétrique, fond graphite, accent Signal Cobalt, métadonnées monospaces.
import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Download, ExternalLink, Github, Linkedin, Mail, Menu, X } from "lucide-react";

const A = "/manus-storage/";

const projects = [
  {
    id: "smart-energy",
    number: "01",
    type: "AI / EMBEDDED / ENERGY",
    title: "Smart Energy Guardian",
    summary: "Une plateforme industrielle de gestion énergétique qui combine machine learning, computer vision et monitoring temps réel pour mieux lire les consommations et anticiper la maintenance.",
    proof: "Top 12 / 40+ projets · Winner Falling Walls Lab Morocco 2026",
    image: `${A}smart-energy_b1803adc.jpeg`,
    tags: ["Python", "OpenCV", "YOLO", "ESP32", "Predictive analytics"],
  },
  {
    id: "industrial-ot",
    number: "02",
    type: "INDUSTRIAL DIGITALIZATION",
    title: "VoR gateway — JESA",
    summary: "Conception d’une gateway de validation des demandes NAMUR NE178, avec une architecture REST API pensée pour sécuriser et tracer les échanges entre systèmes IT et OT.",
    proof: "NAMUR VoR Solution · juin — août 2026",
    image: `${A}jesa_61e28434.png`,
    tags: ["REST API", "OT / IT", "NAMUR NE178", "Process optimization"],
  },
  {
    id: "automation",
    number: "03",
    type: "AUTOMATION / CONTROL",
    title: "Concrete plant automation",
    summary: "Design et programmation d’un système de contrôle temps réel sur Siemens S7-300, relié à une interface de supervision Node-RED et à une simulation Factory I/O.",
    proof: "Projet d’ingénierie · systèmes embarqués & temps réel",
    image: `${A}prototype_6f9db8a7.png`,
    tags: ["Siemens TIA Portal", "Node-RED", "Factory I/O", "PLC"],
  },
];

const awards = [
  ["2026", "1st Prize", "General AI Systems Day — AAM Mechatronics Club"],
  ["2026", "2nd Prize", "Innovathon — 5th edition"],
  ["2026", "3rd Prize", "Innovation Hackathon — ENSEM Business Forum"],
  ["2026", "Jury’s Choice", "Ramadan’IA — Ministry of Digital Transition"],
  ["2025", "Finalist", "Techathon — Capgemini Engineering"],
  ["2026", "Finalist", "JNITI — Mohammed V University"],
];

const skillGroups = [
  { label: "EMBEDDED & REAL-TIME", items: "C · C++ · VHDL · ESP32 · STM32 · Arduino · Raspberry Pi · Siemens TIA Portal · Node-RED · Factory I/O" },
  { label: "AI & COMPUTER VISION", items: "Python · OpenCV · YOLO · TensorFlow · Machine learning · Predictive analytics · Image processing" },
  { label: "SOFTWARE & DATA", items: "Git · GitHub · SQL · REST API architecture · OT/IT integration · MATLAB · NAMUR NE178" },
  { label: "ELECTRICAL ENGINEERING", items: "Caneco · AutoCAD · DIALux · LTspice · PSpice · Protection sizing · NF C 15-100" },
];

function SignalMark({ small = false }: { small?: boolean }) {
  return <div className={small ? "signal-mark small" : "signal-mark"} aria-label="Kaouthar Rhazouane mark"><span /><i /><b /></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState("smart-energy");
  const current = projects.find((p) => p.id === activeProject) ?? projects[0];
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Retour à l’accueil"><SignalMark small /><span>KAOUTHAR<br /><em>RHAZOUANE</em></span></button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navigation principale">
          {["about", "experience", "projects", "achievements", "skills"].map((item, i) => <button key={item} onClick={() => scrollTo(item)}><span>0{i + 1}</span>{item === "about" ? "À propos" : item === "experience" ? "Expérience" : item === "projects" ? "Projets" : item === "achievements" ? "Distinctions" : "Compétences"}</button>)}
          <button className="nav-contact" onClick={() => scrollTo("contact")}>Ouvrir un canal <ArrowUpRight size={15} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <aside className="system-rail" aria-hidden="true"><span>KR / SYS</span><i></i><span>06 CHAPTERS</span></aside>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> SYSTÈME ACTIF / CASABLANCA, MA</div>
            <p className="hero-kicker">KAOUTHAR RHAZOUANE <span>— 2026</span></p>
            <h1>Du signal<br /><span>à l’impact.</span></h1>
            <p className="hero-lede">Je construis des systèmes électriques intelligents à l’intersection de l’embarqué, de l’IA, de l’énergie et de la digitalisation industrielle.</p>
            <div className="hero-actions"><button className="button primary" onClick={() => scrollTo("projects")}>Explorer mon travail <ArrowUpRight size={17} /></button><button className="button ghost" onClick={() => scrollTo("contact")}>Ouvrir un canal <span>↗</span></button></div>
            <div className="hero-meta"><span>01 / 06</span><div className="meta-line" /><span>ENGINEERING PORTFOLIO</span></div>
          </div>
          <div className="hero-portrait"><div className="portrait-frame"><img src={`${A}portrait_89c0c2e8.png`} alt="Portrait professionnel de Kaouthar Rhazouane" /><div className="portrait-accent" /></div><div className="portrait-note">INTELLIGENT<br />ELECTRICAL<br />SYSTEMS <span>↗</span></div></div>
          <div className="hero-footer"><span>ENGINEERING / ENERGY / INNOVATION</span><span className="scroll-hint">SCROLL TO CONNECT <ChevronDown size={15} /></span></div>
        </section>

        <section id="about" className="about section-light">
          <div className="section-label"><span>SYS / 01</span><span>PROFILE</span></div>
          <div className="about-layout"><div className="about-title"><p className="kicker">01 — À PROPOS</p><h2>Une ingénierie<br /><i>qui relie.</i></h2></div><div className="about-body"><p className="intro">Étudiante en dernière année d’ingénierie à l’ENSAM Casablanca, je m’intéresse aux systèmes qui rendent l’industrie plus lisible, plus efficace et plus durable.</p><p>Mon parcours relie les couches : du capteur ESP32 au contrôle PLC, de la vision par ordinateur aux interfaces REST API, du bilan de puissance à la décision industrielle. Je cherche aujourd’hui un stage PFE à partir de février 2027 en IA, systèmes embarqués, computer vision ou ADAS.</p><div className="about-facts"><div><strong>2022—27</strong><span>ENSAM Casablanca<br />Intelligent Electrical Systems</span></div><div><strong>50+</strong><span>Membres coordonnés<br />CIEC — Industrial Club</span></div><div><strong>02</strong><span>Expériences terrain<br />JESA · SEPIAM</span></div></div></div></div>
        </section>

        <section id="experience" className="experience section-dark"><div className="section-label"><span>SYS / 02</span><span>FIELD LOG</span></div><div className="experience-layout"><div><p className="kicker blue">02 — EXPÉRIENCE</p><h2>Sur le terrain,<br /><span>le système devient réel.</span></h2><p className="section-lede">Deux expériences industrielles, deux échelles complémentaires : l’architecture des données OT/IT et la conception électrique d’un site aéronautique.</p></div><div className="timeline"><article><div className="timeline-year">06—08 / 2026</div><div><h3>Digital Engineering Intern <span>↗</span></h3><p className="company">NAMUR VoR Solution <b>|</b> JESA</p><p>Design d’une gateway NAMUR NE178 Validation-of-Requests avec architecture REST API pour sécuriser l’échange de données temps réel dans une usine d’acide sulfurique.</p><div className="tags"><span>REST API</span><span>OT / IT</span><span>Traceability</span></div></div></article><article><div className="timeline-year">07 / 2025</div><div><h3>Electrical Engineering Intern <span>↗</span></h3><p className="company">Studies & Sizing <b>|</b> SEPIAM</p><p>Études CFO/CFA pour un site industriel SAFRAN : bilans de puissance, dimensionnement des protections, schémas unifilaires et optimisation de l’efficacité lumineuse sous DIALux.</p><div className="tags"><span>Caneco</span><span>AutoCAD</span><span>DIALux</span><span>NF C 15-100</span></div></div></article></div></div></section>

        <section id="projects" className="projects section-light"><div className="section-label"><span>SYS / 03</span><span>SELECTED WORK</span></div><div className="projects-head"><div><p className="kicker">03 — PROJETS SÉLECTIONNÉS</p><h2>Problèmes complexes.<br /><i>Réponses concrètes.</i></h2></div><span className="project-count">03 / 03</span></div><div className="project-switcher">{projects.map((project) => <button key={project.id} className={activeProject === project.id ? "active" : ""} onClick={() => setActiveProject(project.id)}><span>{project.number}</span>{project.title}</button>)}</div><div className="project-feature"><div className="project-image"><img src={current.image} alt={current.title} /><div className="image-caption">{current.type} <span>↗</span></div></div><div className="project-info"><p className="kicker blue">PROJECT / {current.number}</p><h3>{current.title}</h3><p className="project-summary">{current.summary}</p><div className="proof"><Check size={15} /><span>{current.proof}</span></div><div className="tags dark-tags">{current.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div></section>

        <section id="achievements" className="achievements section-blue"><div className="section-label"><span>SYS / 04</span><span>VERIFIED OUTPUT</span></div><div className="achievements-head"><div><p className="kicker">04 — DISTINCTIONS</p><h2>Des signaux<br /><i>qui comptent.</i></h2></div><img src={`${A}innovathon-award_b7f87f33.jfif`} alt="Équipe lauréate de l’Innovathon" /></div><div className="award-list">{awards.map(([year, title, event]) => <div className="award-row" key={event}><span>{year}</span><strong>{title}</strong><p>{event}</p><ArrowUpRight size={16} /></div>)}</div></section>

        <section id="skills" className="skills section-light"><div className="section-label"><span>SYS / 05</span><span>CAPABILITIES</span></div><div className="skills-layout"><div><p className="kicker">05 — COMPÉTENCES</p><h2>La stack<br /><i>en profondeur.</i></h2><p className="section-lede">Des outils reliés à la pratique : prototyper, instrumenter, visualiser, automatiser.</p></div><div className="skill-list">{skillGroups.map((group, i) => <div className="skill-row" key={group.label}><span>0{i + 1}</span><div><h3>{group.label}</h3><p>{group.items}</p></div></div>)}</div></div></section>

        <section className="gallery"><div className="section-label gallery-label"><span>SYS / 05.5</span><span>VISUAL ARCHIVE</span></div><div className="gallery-intro"><p className="kicker blue">FIELD NOTES / 2025—26</p><h2>Apprendre en<br /><i>faisant.</i></h2><p>Une sélection d’images qui documentent les équipes, les prototypes, la scène et les moments où la technique rencontre le collectif.</p></div><div className="gallery-grid"><img className="gallery-wide" src={`${A}innovathon-team_84ca17fb.jfif`} alt="Équipe à l’Innovathon 2026" /><img src={`${A}mechatronics_0f9c30d6.jfif`} alt="Événement d’intelligence artificielle et mécatronique" /><img src={`${A}speaking_ad11878e.png`} alt="Présentation sur scène" /><img src={`${A}group-event_3cc22ced.png`} alt="Événement collectif" /></div></section>

        <section id="contact" className="contact section-dark"><div className="contact-orbit" /><div className="section-label"><span>SYS / 06</span><span>OPEN CHANNEL</span></div><div className="contact-layout"><div><p className="kicker blue">06 — CONTACT</p><h2>Activons<br /><i>la suite.</i></h2><p className="section-lede">Vous cherchez une ingénieure qui comprend à la fois le terrain, la donnée et le système ? Le canal est ouvert.</p></div><div className="contact-actions"><a className="contact-link" href="mailto:rhazouanekaouthar@gmail.com"><Mail size={19} /><span>rhazouanekaouthar@gmail.com</span><ArrowUpRight size={17} /></a><a className="contact-link" href="https://www.linkedin.com/in/kaouthar-rhazouane/" target="_blank" rel="noreferrer"><Linkedin size={19} /><span>LinkedIn / Kaouthar Rhazouane</span><ExternalLink size={16} /></a><a className="cv-link" href={`${A}Kaouthar_Rhazouane_Resume_a064e092.pdf`} target="_blank" rel="noreferrer"><Download size={17} /> Télécharger le CV <span>PDF</span></a></div></div><footer><span>KAOUTHAR RHAZOUANE</span><span>INTELLIGENT ELECTRICAL SYSTEMS</span><span>© 2026 / CASABLANCA</span></footer></section>
      </main>
    </div>
  );
}
