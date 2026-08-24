// Design: Système Signal — composition éditoriale asymétrique, fond graphite, accent Signal Cobalt, métadonnées monospaces.
import { lazy, Suspense, type FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Copy, Download, ExternalLink, Github, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { getImageAsset } from "../imageAssets";
import { toast } from "../lib/toast";
import type { ContactFormState } from "../components/ContactDialog";
import { useTheme } from "../contexts/ThemeContext";
import { trpc } from "../lib/trpc";

const LazyContactDialog = lazy(() => import("../components/ContactDialog"));

const CONTACT_FUNCTION_PATH = "/.netlify/functions/contact";

type ContactPayload = { name: string; email: string; message: string; website: string };
type ContactResponse = { success?: boolean; message?: string };

class ContactEndpointUnavailableError extends Error {}

async function submitContactViaNetlify(payload: ContactPayload) {
  let response: Response;
  try {
    response = await fetch(CONTACT_FUNCTION_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ContactEndpointUnavailableError("The Netlify contact endpoint is unavailable.", { cause: error });
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new ContactEndpointUnavailableError("The Netlify contact endpoint is not available in this environment.");
  }

  const data = (await response.json().catch(() => ({}))) as ContactResponse;
  if (!response.ok || data.success !== true) {
    throw new Error(data.message || "Email delivery failed. Please try again later.");
  }
  return data;
}

type GalleryImage = { name: string; alt: string };

type ResponsiveImageProps = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

function ResponsiveImage({ name, alt, sizes = "100vw", priority = false, className }: ResponsiveImageProps) {
  const asset = getImageAsset(name);
  return <picture key={name} className="responsive-picture"><source type="image/webp" srcSet={asset.srcSet} sizes={sizes} /><img className={`${className ?? ""} responsive-image image-loading`} src={asset.fallback} alt={alt} width={asset.width} height={asset.height} loading={priority ? "eager" : "lazy"} decoding={priority ? "sync" : "async"} fetchPriority={priority ? "high" : undefined} aria-busy="true" onLoad={(event) => { event.currentTarget.classList.remove("image-loading"); event.currentTarget.classList.add("image-ready"); event.currentTarget.setAttribute("aria-busy", "false"); }} onError={(event) => { event.currentTarget.classList.remove("image-loading"); event.currentTarget.classList.add("image-failed"); event.currentTarget.setAttribute("aria-busy", "false"); }} /></picture>;
}

type OrganizationLogoProps = { name: string; organization: string; detail: string; tooltipId: string; sizes?: string };

function OrganizationLogo({ name, organization, detail, tooltipId, sizes = "58px" }: OrganizationLogoProps) {
  return <span className="organization-logo" tabIndex={0} role="img" aria-label={`${organization} logo`} aria-describedby={tooltipId}><ResponsiveImage name={name} alt="" sizes={sizes} /><span id={tooltipId} className="organization-logo-tooltip" role="tooltip">{detail}</span></span>;
}

type Award = readonly [year: string, title: string, event: string, href?: string];

function AwardRow({ award }: { award: Award }) {
  const [year, title, event, href] = award;
  const content = <><span className="award-year">{year}</span><div className="award-copy"><strong>{title}<ArrowUpRight className="award-title-arrow" size={14} aria-hidden="true" /></strong><p>{event}</p></div><ArrowUpRight size={16} /></>;
  return href ? <a className="award-row award-row-link" href={href} target="_blank" rel="noreferrer" title="Voir sur LinkedIn">{content}<span className="award-link-tooltip" role="tooltip">Voir sur LinkedIn</span></a> : <div className="award-row">{content}</div>;
}

type ProjectHighlightGroup = {
  label: string;
  items: string[];
};

type ProjectDetails = {
  problem: string;
  solution: string;
  technicalWork: string[];
  pvStudy: string[];
  prototype: string[];
  documentedData: string[];
  conclusion: string;
};

type Project = {
  id: string;
  number: string;
  type: string;
  title: string;
  summary: string;
  proof: string;
  image: string;
  tags: string[];
  flow: string;
  techSummary: string;
  action?: { label: string; href: string };
  details?: ProjectDetails;
  highlights?: ProjectHighlightGroup[];
};

const projects: Project[] = [
  {
    id: "smart-energy",
    number: "01",
    type: "AI / EMBEDDED / ENERGY",
    title: "Smart Energy Guardian",
    summary: "An AI-powered industrial energy management platform combining machine learning, computer vision and real-time monitoring to optimize energy consumption and support predictive maintenance.",
    proof: "Winner — Falling Walls Lab Morocco 2026",
    image: "smart-energy-guardian-project_f20e1c50.jpeg",
    tags: ["Python", "OpenCV", "YOLO", "ESP32", "Predictive Analytics"],
    flow: "ESP32/Sensors → Data Acquisition → AI & Computer Vision → Analytics → Energy Intelligence → Monitoring",
    techSummary: "ESP32 sensors, Python analytics, OpenCV/YOLO computer vision and predictive energy monitoring.",
  },
  {
    id: "industrial-ot",
    number: "02",
    type: "IT/OT / INDUSTRIAL DIGITALIZATION / SOFTWARE",
    title: "Industrial Digital Engineering — JESA",
    summary: "A software-driven industrial validation solution designed to strengthen secure, reliable and traceable industrial control workflows.",
    proof: "Industrial Automation & IT/OT Integration · JESA · Jun — Aug 2026",
    image: "jesa_61e28434.png",
    tags: ["REST API", "Database Architecture", "IT/OT", "Traceability"],
    flow: "Industrial Request → REST API → Validation Engine → Database → Traceability",
    techSummary: "REST API, validation logic, database architecture and IT/OT traceability for industrial workflows.",
  },
  {
    id: "automation",
    number: "03",
    type: "PLC / AUTOMATION / IIOT",
    title: "Automated Concrete Plant",
    summary: "An automated industrial process integrating PLC control, simulation and real-time supervision through an interconnected automation stack.",
    proof: "Academic engineering project · automation & Industry 4.0",
    image: "factory-io_b1ad76b2.png",
    tags: ["Siemens PLC", "TIA Portal", "Factory I/O", "Node-RED", "Industrial Communication"],
    flow: "Factory I/O → PLC/TIA Portal → Industrial Communication → Control Logic → Node-RED",
    techSummary: "Siemens PLC, TIA Portal, Factory I/O, industrial communication and Node-RED supervision.",
  },
  {
    id: "mes-platform",
    number: "04",
    type: "INDUSTRIAL ENGINEERING / OPTIMIZATION / INDUSTRY 4.0",
    title: "Production Scheduling & MES Platform",
    summary: "A digital production management platform combining scheduling optimization, industrial performance analytics and MES/ERP functionality to support production planning and operational decision-making.",
    proof: "Flow Shop · Job Shop · Parallel Machines · MES / ERP",
    image: "pasted_file_9c3T7C_image_bf3a2d3b.png",
    tags: ["FIFO", "SPT", "LPT", "Johnson", "NEH", "Gantt Charts", "MES / ERP"],
    flow: "Production Planning → Scheduling Optimization → Gantt / Cmax → MES / ERP → Operational Decisions",
    techSummary: "Scheduling algorithms, Gantt analytics, MES/ERP data and production performance KPIs.",
    action: { label: "View project on LinkedIn", href: "https://www.linkedin.com/posts/activity-7413851772307369984-Vp1p?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLwkv0B7IOen7Fv3mneZeC8PPnM670j83U" },
  },
  {
    id: "pv-intelligent-system",
    number: "05",
    type: "PHOTOVOLTAIC SYSTEMS / MPPT / CONTROL",
    title: "Système photovoltaïque intelligent",
    summary: "Design, modeling, simulation and reduced-scale realization of an intelligent photovoltaic system intended to improve panel energy performance under the hot climatic conditions of Khouribga, Morocco.",
    proof: "SIGTV_PV experimental prototype · MATLAB/Simulink · PVsyst study",
    image: "pv-intelligent-system-3Oo8Ju.png",
    tags: ["PV Modeling", "Hydraulic Cooling", "MPPT P&O", "BOOST Converter", "MATLAB/Simulink", "PVsyst", "SIGTV_PV"],
    flow: "PV Modeling → Temperature Sensors → Hydraulic Cooling → BOOST Converter → MPPT P&O → Monitoring",
    techSummary: "PV modeling, hydraulic cooling, DC/DC BOOST conversion, MPPT P&O and MATLAB/Simulink simulation.",
    details: {
      problem: "Improve photovoltaic-panel energy performance under hot climatic conditions in Khouribga, Morocco.",
      solution: "Combine hydraulic cooling using rainwater with temperature sensors, a water-circulation pump, a DC/DC BOOST converter and MPPT control.",
      technicalWork: ["Photovoltaic cell and panel modeling", "I(V) and P(V) characteristics", "Temperature and irradiance influence", "BOOST converter modeling", "MPPT P&O method", "MATLAB/Simulink simulation"],
      pvStudy: ["Location: Khouribga, Morocco", "PVsyst study: coordinates, climatic parameters, orientation and inclination", "Panel and inverter selection, system sizing and energy-production analysis"],
      prototype: ["SIGTV_PV reduced-scale experimental prototype", "Environmental acquisition and monitoring", "Processing and control logic", "Actuation and cooling", "User interface and safety", "Safety activation when the water level is zero"],
      documentedData: ["Pump power: < 5 W · flow rate: 5 L/min · reservoir: 100 L", "Estimated operation: 3 h/day average, 6 h/day in summer, 0 h/day in winter", "Estimated annual pump consumption: approximately 5.5 kWh/year", "Engineering estimate / low-case hypothesis: +8% on a 600 W system with a 0.2 capacity factor", "Estimated energy gain under this hypothesis: approximately 84 kWh/year · gain/consumption ratio: approximately 15", "The +8% and 84 kWh/year figures are theoretical estimates, not experimentally measured results."],
      conclusion: "The project covers the design, modeling, simulation and realization of an intelligent photovoltaic system combining hydraulic cooling with MPPT control. MATLAB/Simulink modeling and simulation were complemented by a reduced-scale experimental prototype, and practical tests confirmed technical feasibility.",
    },
  },
  {
    id: "immersive-virtual-factory",
    number: "06",
    type: "INDUSTRIAL DIGITALIZATION / VR / INDUSTRY 4.0",
    title: "Immersive Virtual Factory for Industrial Training",
    summary: "Design and development of a virtual electronic manufacturing environment under Unity for immersive industrial training, preventive maintenance and safety awareness.",
    proof: "85 FPS optimized · 40% memory reduction · 5 users tested",
    image: "immersive-virtual-factory.png",
    tags: ["Industrial Digitalization", "Unity", "C#", "XR Interaction Toolkit", "ProBuilder", "Blender", "Meta Quest 2/3"],
    flow: "Virtual Factory → Production Line → VR Interaction → EHS Safety → Maintenance Training",
    techSummary: "Unity, C#, XR Interaction Toolkit and Meta Quest deployment for Industry 4.0 training workflows.",
    highlights: [
      { label: "TECHNOLOGIES", items: ["Unity · C# · XR Interaction Toolkit", "XR Plugin Management · ProBuilder · Blender · Meta Quest 2/3"] },
      { label: "KEY FEATURES", items: ["Virtual electronic manufacturing factory", "Production line, conveyor systems and robotic arm", "Soldering/reflow oven, object interaction and teleportation", "EHS safety interface, emergency-stop interaction and technical panels", "Preventive maintenance training"] },
      { label: "RESULTS", items: ["85 FPS after optimization", "40% memory reduction using ASTC texture compression", "5 users tested · 4.28/5 global satisfaction", "100% problem-resolution rate"] },
    ],
  },
];

const technologyFilters = ["All technologies", ...Array.from(new Set(projects.flatMap((project) => project.tags))).sort((a, b) => a.localeCompare(b))];

const awards: Award[] = [
  ["2026", "1st Prize", "General AI Systems Day — ENSAM Casablanca · AAM Mechatronics Club", "https://www.linkedin.com/posts/activity-7454412780377530368-ynT0?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLwkv0B7IOen7Fv3mneZeC8PPnM670j83U"],
  ["2026", "2nd Place — Best Innovation Award", "Innovathon 2026 — Capgemini Engineering Inter-School & University Robotics Competition", "https://lnkd.in/p/ezfzmcmg"],
  ["2026", "3rd Prize — Innovation Hackathon", "ENSEM-Entreprises Forum 2026 · Autonomous Industry & Cyber-Physical Systems · Represented ENSAM CASA OFFICIEL", "https://www.linkedin.com/posts/activity-7429182551673430016-0bV-?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLwkv0B7IOen7Fv3mneZeC8PPnM670j83U"],
  ["2026", "Jury’s Choice Award", "Ramadan’IA National Hackathon — Ministry of Digital Transition & Administrative Reform · Jazari Institute", "https://www.linkedin.com/posts/activity-7445044794558664704-3D_8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFLwkv0B7IOen7Fv3mneZeC8PPnM670j83U"],
  ["2025", "Finalist — Techathon", "Techathon — Capgemini Engineering · Smarter Worlds with AI", "https://lnkd.in/p/ef5ksjeU"],
  ["2026", "Finalist — JNITI", "JNITI 2026 — National Day of Technological Innovation in Engineering · Innovation as a vector of growth and driver of progress · Mohammed V University of Rabat"],
];

const skillGroups = [
  { label: "SMART ENERGY & AUTOMATION", items: "Electrical systems design · Advanced automation · Energy optimization · Smart energy management" },
  { label: "INDUSTRY 4.0 & IIoT", items: "Industrial IoT · Embedded AI · Predictive maintenance · Anomaly detection · SCADA" },
  { label: "INDUSTRIAL COMMUNICATION & TOOLS", items: "Modbus RTU/TCP · MQTT · OPC UA · Siemens PLCs · TIA Portal · Factory I/O · Node-RED · Grafana" },
  { label: "PROGRAMMING & ENGINEERING", items: "Python · MATLAB/Simulink · C/C++ · STM32 · Arduino · Data Analytics · System Integration" },
];

const greenHydrogenImages = [
  { name: "pasted_file_NH3PQa_image_a15be003.png", alt: "Green Hydrogen Morocco Camp 2026 participant recognition" },
];

function SignalMark({ small = false }: { small?: boolean }) {
  return <div className={small ? "signal-mark small" : "signal-mark"} aria-label="Kaouthar Rhazouane mark"><span /><i /><b /></div>;
}

function ArchitectureDiagram({ flow }: { flow: string }) {
  const nodes = flow.split(" → ");
  return <div className="architecture-diagram" aria-label={`System architecture: ${flow}`}><div className="architecture-label">SYSTEM ARCHITECTURE</div><div className="architecture-track">{nodes.map((node, index) => <div className="architecture-step" key={node}><span className="architecture-node">{node}</span>{index < nodes.length - 1 && <span className="architecture-arrow" aria-hidden="true">→</span>}</div>)}</div></div>;
}

function ProjectGallery({ images, title, eyebrow = "PROJECT EVIDENCE / 04", hint = "Open the MES / ERP evidence screen for a larger view.", priority = false }: { images: GalleryImage[]; title: string; eyebrow?: string; hint?: string; priority?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const move = (direction: number) => trackRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  return <div className="project-gallery"><div className="project-gallery-head"><div><span>{eyebrow}</span><strong>{title}</strong></div>{images.length > 1 && <div className="gallery-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous project screenshot">←</button><button type="button" onClick={() => move(1)} aria-label="Next project screenshot">→</button></div>}</div><div className="project-gallery-track" ref={trackRef}>{images.map((image) => <button type="button" className="project-gallery-card" key={image.name} onClick={() => window.open(getImageAsset(image.name).fallback, "_blank", "noopener,noreferrer")} aria-label={`Open larger view: ${image.alt}`}><ResponsiveImage name={image.name} alt={image.alt} sizes="(max-width: 600px) 84vw, min(430px, 100vw)" priority={priority} /></button>)}</div><p className="project-gallery-hint">{hint}</p></div>;
}

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const sendContact = trpc.contact.send.useMutation();
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(() => {
    const projectFromUrl = new URLSearchParams(window.location.search).get("project");
    return projects.some((project) => project.id === projectFromUrl) ? projectFromUrl! : "smart-energy";
  });
  const [technologyFilter, setTechnologyFilter] = useState("All technologies");
  const [filterPulse, setFilterPulse] = useState(false);
  const [mobileTechOpen, setMobileTechOpen] = useState(false);
  const [copiedProject, setCopiedProject] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactEmailTouched, setContactEmailTouched] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [emailCopied, setEmailCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navigationCleanup = useRef<(() => void) | null>(null);
  const copyFeedbackTimer = useRef<number | null>(null);
  const filterTransitionTimer = useRef<number | null>(null);
  const projectPreloadCache = useRef(new Set<string>());
  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setShowBackToTop(window.scrollY > 520);
      });
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  const visibleProjects = technologyFilter === "All technologies" ? projects : projects.filter((project) => project.tags.includes(technologyFilter));
  const current = visibleProjects.find((p) => p.id === activeProject) ?? visibleProjects[0] ?? projects[0];
  const pulseProjectTransition = () => {
    setFilterPulse(false);
    window.requestAnimationFrame(() => setFilterPulse(true));
    if (filterTransitionTimer.current) window.clearTimeout(filterTransitionTimer.current);
    filterTransitionTimer.current = window.setTimeout(() => setFilterPulse(false), 460);
  };
  const preloadProjectImage = (projectId: string) => {
    if (projectPreloadCache.current.has(projectId)) return;
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;
    const asset = getImageAsset(project.image);
    const image = new window.Image();
    image.decoding = "async";
    image.loading = "eager";
    image.fetchPriority = "high";
    image.sizes = "(max-width: 900px) 100vw, 50vw";
    image.srcset = asset.srcSet;
    image.src = asset.fallback;
    projectPreloadCache.current.add(projectId);
  };
  const selectProject = (projectId: string) => {
    if (projectId === activeProject) return;
    preloadProjectImage(projectId);
    setActiveProject(projectId);
    setMobileTechOpen(false);
    setCopiedProject(null);
    pulseProjectTransition();
  };
  const selectTechnology = (technology: string) => {
    const nextProjects = technology === "All technologies" ? projects : projects.filter((project) => project.tags.includes(technology));
    setTechnologyFilter(technology);
    const nextProjectId = nextProjects[0]?.id ?? "smart-energy";
    preloadProjectImage(nextProjectId);
    setActiveProject(nextProjectId);
    setMobileTechOpen(false);
    setCopiedProject(null);
    pulseProjectTransition();
  };
  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = contactForm.email.trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isEmailValid) {
      setContactEmailTouched(true);
      toast.error("Check your email", { description: "Enter a valid email address before sending.", duration: 2800 });
      return;
    }

    const website = new FormData(event.currentTarget).get("website")?.toString() ?? "";
    setIsContactSubmitting(true);
    const payload = {
      name: contactForm.name.trim(),
      email,
      message: contactForm.message.trim(),
      website,
    };
    try {
      try {
        await submitContactViaNetlify(payload);
      } catch (error) {
        if (!(error instanceof ContactEndpointUnavailableError)) throw error;
        await sendContact.mutateAsync(payload);
      }
      setContactOpen(false);
      setContactForm({ name: "", email: "", message: "" });
      setContactEmailTouched(false);
      toast.success("Message sent", { description: "Your message was delivered securely.", duration: 3200 });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "";
      const senderNotConfigured = errorMessage.includes("verified Resend sender") || errorMessage.includes("not configured");
      toast.error(senderNotConfigured ? "Email sending is not configured" : "Delivery unavailable", {
        description: senderNotConfigured
          ? "No email was sent. Add a verified Resend sender in the deployment environment."
          : "The message could not be delivered. Please use the Copy email address option below or try again later.",
        duration: 3600,
      });
    } finally {
      setIsContactSubmitting(false);
    }
  };
  const copyEmailAddress = async () => {
    const address = "rhazouanekaouthar@gmail.com";
    let copied = false;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = address;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        textarea.remove();
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
      toast.success("Email address copied", { description: address, duration: 2800 });
    } else {
      setEmailCopied(false);
      toast.error("Copy failed", { description: `Copy ${address} manually.`, duration: 3200 });
    }
  };
  const copyProjectLink = async () => {
    const projectUrl = new URL(window.location.href);
    projectUrl.hash = "projects";
    projectUrl.searchParams.set("project", current.id);
    const link = projectUrl.toString();
    let copied = false;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      try {
        const fallback = document.createElement("textarea");
        fallback.value = link;
        fallback.setAttribute("readonly", "");
        fallback.style.position = "fixed";
        fallback.style.opacity = "0";
        document.body.appendChild(fallback);
        fallback.select();
        copied = document.execCommand("copy");
        fallback.remove();
      } catch {
        copied = false;
      }
    }
    if (!copied) return;
    setCopiedProject(current.id);
    toast.success("Project link copied", {
      description: `${current.title} is ready to share.`,
      duration: 2200,
    });
    if (copyFeedbackTimer.current) window.clearTimeout(copyFeedbackTimer.current);
    copyFeedbackTimer.current = window.setTimeout(() => setCopiedProject(null), 2200);
  };
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    navigationCleanup.current?.();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let finished = false;
    const animateArrival = () => {
      if (finished) return;
      finished = true;
      target.classList.remove("section-nav-arrival");
      void target.offsetWidth;
      target.classList.add("section-nav-arrival");
      window.setTimeout(() => target.classList.remove("section-nav-arrival"), 460);
      navigationCleanup.current = null;
    };
    let arrivalTimer: number;
    const onScrollEnd = () => {
      window.clearTimeout(arrivalTimer);
      animateArrival();
    };
    if (!reducedMotion && "onscrollend" in window) {
      arrivalTimer = window.setTimeout(animateArrival, 1400);
      window.addEventListener("scrollend", onScrollEnd, { once: true });
    } else {
      arrivalTimer = window.setTimeout(animateArrival, reducedMotion ? 0 : 380);
    }
    navigationCleanup.current = () => {
      window.clearTimeout(arrivalTimer);
      window.removeEventListener("scrollend", onScrollEnd);
    };
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="KAOUTHAR RHAZOUANE — Retour à l’accueil"><SignalMark small /><span>KAOUTHAR<br /><em>RHAZOUANE</em></span></button>
        <nav id="primary-navigation" className={menuOpen ? "nav open" : "nav"} aria-label="Navigation principale">
          {["about", "experience", "projects", "leadership", "achievements", "programs", "skills", "volunteering"].map((item, i) => <button key={item} onClick={() => scrollTo(item)}><span>0{i + 1}</span>{item === "about" ? "About" : item === "experience" ? "Experience" : item === "volunteering" ? "Volunteering" : item === "leadership" ? "Leadership" : item === "projects" ? "Projects" : item === "achievements" ? "Awards" : item === "programs" ? "Programs" : "Skills"}</button>)}
          <button className="nav-contact" onClick={() => scrollTo("contact")}>Open a channel <ArrowUpRight size={15} /></button>
        </nav>
        <div className="topbar-tools"><button type="button" className="theme-toggle" onClick={() => toggleTheme?.()} aria-pressed={theme === "dark"} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}<span>{theme === "dark" ? "LIGHT" : "DARK"}</span></button><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}>{menuOpen ? <X /> : <Menu />}</button></div>
      </header>
      <aside className="system-rail" aria-hidden="true"><span>KR / SYS</span><i></i><span>08 CHAPTERS</span></aside>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> SYSTEM ACTIVE / CASABLANCA, MA</div>
            <p className="hero-kicker">KAOUTHAR RHAZOUANE <span>— 2026</span></p>
            <h1>From signal<br /><span>to impact.</span></h1>
            <p className="hero-lede">Final-Year Engineering Student focused on Smart Energy, Industrial Automation &amp; Digital Transformation.</p><p className="hero-support">Building intelligent systems that connect energy, automation, data and industrial operations.</p>
            <div className="hero-actions"><button className="button primary" onClick={() => scrollTo("projects")}>Explore my work <ArrowUpRight size={17} /></button><button className="button ghost" onClick={() => scrollTo("contact")}>Open a channel <span>↗</span></button></div>
            <div className="hero-meta"><span>01 / 08</span><div className="meta-line" /><span>ENGINEERING PORTFOLIO</span></div>
          </div>
          <div className="hero-portrait"><div className="portrait-frame"><ResponsiveImage name="portrait_89c0c2e8.png" alt="Professional portrait of Kaouthar Rhazouane" sizes="(max-width: 600px) 55vw, 330px" priority /><div className="portrait-accent" /></div><div className="portrait-note">INTELLIGENT<br />ELECTRICAL<br />SYSTEMS <span>↗</span></div></div>
          <div className="hero-footer"><span>ENGINEERING / ENERGY / INNOVATION</span><span className="scroll-hint">SCROLL TO INSPECT <ChevronDown size={15} /></span></div>
        </section>

        <section id="about" className="about section-light">
          <div className="section-label"><span>SYS / 01</span><span>PROFILE</span></div>
          <div className="about-layout"><div className="about-title"><p className="kicker">01 — ABOUT</p><h2>Engineering<br /><i>that connects.</i></h2></div><div className="about-body"><p className="intro">A final-year engineering student at ENSAM Casablanca specializing in Intelligent Electrical Systems, with hands-on experience across automation, Industrial IoT, embedded AI and smart energy systems.</p><p>My work spans the industrial stack — from embedded sensing and PLC control to computer vision, data analytics and REST API architecture. I am currently seeking a 6-month Final-Year Engineering Project / Master Thesis starting February 2027 in Smart Energy, Industrial Automation, IIoT, Embedded AI or R&D in Morocco.</p><div className="about-facts"><div><strong>2022—27</strong><span>ENSAM Casablanca<br />Intelligent Electrical Systems</span></div><div><strong>50+</strong><span>Members led<br />CIEC — Industrial Club</span></div><div><strong>02</strong><span>Field experiences<br />JESA · SEPIAM</span></div></div></div></div>
        </section>

        <section id="experience" className="experience section-dark"><div className="section-label"><span>SYS / 02</span><span>FIELD LOG</span></div><div className="experience-layout"><div><p className="kicker blue">02 — EXPERIENCE</p><h2>In the field,<br /><span>systems become real.</span></h2><p className="section-lede">Two industrial experiences across complementary scales: OT/IT data architecture and electrical design for an aerospace site.</p></div><div className="timeline"><article><div className="timeline-year">06—08 / 2026</div><div><h3>Industrial Automation &amp; IT/OT Integration <span>↗</span></h3><p className="company">Digital Engineering <b>|</b> JESA</p><p>Developed a software-driven industrial validation solution to strengthen secure, reliable, and traceable control workflows.</p><ul className="experience-points"><li>Designed automated validation logic covering process, safety, authorization and data integrity requirements.</li><li>Built REST API and database architecture for automated request processing and traceability.</li><li>Applied IT/OT integration and Industry 4.0/5.0 principles to strengthen industrial digitalization and operational efficiency.</li></ul><div className="tags"><span>REST API</span><span>IT/OT</span><span>Industry 4.0 / 5.0</span><span>Traceability</span></div></div></article><article><div className="timeline-year">07 / 2025</div><div><h3>Electrical Engineering Intern <span>↗</span></h3><p className="company">Studies & Sizing <b>|</b> SEPIAM</p><p>Delivered LV/HV electrical studies for an aerospace site, covering power balances, protection sizing, single-line diagrams and lighting-efficiency optimization with DIALux.</p><div className="tags"><span>Caneco</span><span>AutoCAD</span><span>DIALux</span><span>NF C 15-100</span></div></div></article></div></div></section>

        <section id="volunteering" className="leadership section-light"><div className="section-label"><span>SYS / 03</span><span>COMMUNITY SIGNAL</span></div><div className="leadership-layout"><div className="leadership-intro"><p className="kicker blue">03 — VOLUNTEERING</p><h2>Serve the<br /><i>signal.</i></h2><p className="section-lede">Three ways of contributing to an engineering community: train technical talent, build partnerships and guide the next generation.</p><div className="leadership-note"><span>03</span><small>ACTIVE ROLES<br />/ COMMUNITY<br />/ IMPACT</small></div></div><div className="leadership-stack"><article className="leadership-card"><div className="leadership-top"><span className="leadership-index">01 / TRAIN</span><OrganizationLogo name="destination-succes_fc4364b5.png" organization="A&M Mechatronics" detail="Mechatronics club focused on technical training, hands-on projects and engineering competitions." tooltipId="org-tooltip-am-mechatronics" /></div><div><h3>Technical Trainer</h3><p className="company">A&amp;M Mechatronics <b>|</b> Sep 2022 — Present</p><p>Delivered technical training sessions and workshops in mechatronics and engineering technologies. Supported members through hands-on activities, practical skills development and competition-ready technical projects.</p><div className="tags"><span>Training</span><span>Mechatronics</span><span>Technical Projects</span></div></div></article><article className="leadership-card"><div className="leadership-top"><span className="leadership-index">02 / CONNECT</span><OrganizationLogo name="am-mechatronics_b80e96e6.png" organization="JLM ENSAM Casablanca" detail="Student initiative developing partnerships, sponsorships and community-led project opportunities." tooltipId="org-tooltip-jlm-ensam" /></div><div><h3>Sponsorship Manager — JLM Junior Project</h3><p className="company">JLM ENSAM Casablanca <b>|</b> Aug 2022 — Present</p><p>Prepared sponsorship proposals, prospected partners and communicated project objectives and strategic plans. Built practical skills in negotiation, communication, relationship management and partnerships.</p><div className="tags"><span>Partnerships</span><span>Negotiation</span><span>Communication</span></div></div></article><article className="leadership-card"><div className="leadership-top"><span className="leadership-index">03 / GUIDE</span><OrganizationLogo name="jlm-ensam_ea0f3c20.png" organization="Destination succès" detail="Academic guidance community supporting students with study strategy and engineering-school orientation." tooltipId="org-tooltip-destination-succes" /></div><div><h3>Academic Guidance Advisor</h3><p className="company">Destination succès <b>|</b> Apr 2026 — Present</p><p>Mentored aspiring engineering students on academic strategy, study methodologies and the transition into top-tier engineering schools.</p><div className="tags"><span>Mentoring</span><span>Academic Strategy</span><span>Education</span></div></div></article></div></div></section>

        <section id="leadership" className="leadership leadership-section section-dark"><div className="section-label"><span>SYS / 04</span><span>LEADERSHIP LOG</span></div><div className="leadership-layout"><div className="leadership-intro"><p className="kicker blue">04 — LEADERSHIP</p><h2>Lead with<br /><i>purpose.</i></h2><p className="section-lede">Turning student energy into structured initiatives, industry access and measurable learning opportunities at ENSAM Casablanca.</p><div className="leadership-note"><span>01</span><small>50+ MEMBERS<br />/ 100+ STUDENTS<br />/ 200+ STUDENTS</small></div></div><div className="leadership-stack"><article className="leadership-card president-card"><div className="leadership-top"><span className="leadership-index">01 / PRESIDENT</span><OrganizationLogo name="ciec-ensam_39b34286.png" organization="CIEC ENSAM Casablanca" detail="Industrial student organization connecting engineering students with technical learning and industry engagement." tooltipId="org-tooltip-ciec-ensam" /></div><div><h3>President</h3><p className="company">CIEC ENSAM Casablanca <b>|</b> May 2025 — Present</p><p className="company">Casablanca Metropolitan Area · On-site</p><ul className="experience-points leadership-points"><li>Led CIEC ENSAM Casablanca, serving as a strategic bridge between engineering students and industrial partners.</li><li>Initiated and coordinated industrial plant visits to Ingelec and FAM (Fonderies et Aciéries du Maroc), exposing 100+ students to manufacturing and metallurgy operations.</li><li>Organized technical workshops and certified training programs in ISO 9001 Quality Management, Advanced Excel/VBA and Cybersecurity, upskilling 200+ students in Industry 4.0 competencies.</li><li>Launched the “Parcours des Lauréats” career initiative, connecting students with senior industry leaders, project managers and alumni.</li><li>Led the executive board across event logistics, corporate relations, budgeting and digital communication.</li></ul><div className="tags"><span>Strategic Leadership</span><span>Industry Relations</span><span>ISO 9001</span><span>Cybersecurity</span><span>Industry 4.0</span></div></div></article></div></div></section>

        <section id="projects" className="projects section-light"><div className="section-label"><span>SYS / 05</span><span>SELECTED WORK</span></div><div className="projects-head"><div><p className="kicker">05 — SELECTED PROJECTS</p><h2>Complex problems.<br /><i>Concrete responses.</i></h2></div><span className="project-count" aria-live="polite">{String(visibleProjects.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} PROJECTS</span></div><div className="project-filters" role="group" aria-label="Filter projects by technology"><span className="project-filter-label">FILTER / TECHNOLOGY</span>{technologyFilters.map((technology) => <button type="button" key={technology} className="project-filter" aria-pressed={technologyFilter === technology} onClick={() => selectTechnology(technology)}>{technology}</button>)}</div><div className="project-switcher" role="group" aria-label="Select a project">{visibleProjects.map((project) => <button type="button" key={project.id} className={activeProject === project.id ? "active" : ""} aria-pressed={activeProject === project.id} onPointerEnter={() => preloadProjectImage(project.id)} onFocus={() => preloadProjectImage(project.id)} onClick={() => selectProject(project.id)}><span>{project.number}</span>{project.title}</button>)}</div><div className={`project-feature ${filterPulse ? "filter-transition" : ""} ${current.id === "smart-energy" ? "flagship-project" : ""} ${current.id === "mes-platform" ? "compact-project" : ""} ${current.id === "pv-intelligent-system" ? "pv-project" : ""} ${current.id === "immersive-virtual-factory" ? "immersive-project" : ""}`}><div className={`project-image ${mobileTechOpen ? "tech-open" : ""}`} role="group" tabIndex={0} aria-label={`${current.title}: ${current.techSummary}`} onClick={() => { if (window.matchMedia("(hover: none), (pointer: coarse)").matches) setMobileTechOpen((open) => !open); }}><ResponsiveImage name={current.image} alt={current.title} sizes="(max-width: 900px) 100vw, 50vw" priority /><div className="image-caption">{current.type} <span>↗</span></div><div className="project-touch-hint" aria-hidden="true"><span className="project-touch-hint-dot" /> {mobileTechOpen ? "TAP TO CLOSE" : "TAP TO INSPECT"} <span>↗</span></div><div className="project-tech-reveal" aria-hidden="true"><span className="project-tech-reveal-label">TECH STACK / QUICK READ</span><strong>{current.techSummary}</strong><span className="project-tech-reveal-hint">TAP / HOVER / FOCUS TO INSPECT</span></div></div><div className="project-info"><p className="kicker blue">PROJECT / {current.number}</p><h3>{current.title}</h3><p className="project-summary">{current.summary}</p>{current.flow && <ArchitectureDiagram flow={current.flow} />}{current.details && <div className="project-details"><div className="project-detail-grid"><div className="project-detail-block"><span>PROBLEM</span><p>{current.details.problem}</p></div><div className="project-detail-block"><span>PROPOSED SOLUTION</span><p>{current.details.solution}</p></div></div><div className="project-detail-grid"><div className="project-detail-block"><span>PV MODELING / TECHNICAL WORK</span><ul>{current.details.technicalWork.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="project-detail-block"><span>PVSYST STUDY</span><ul>{current.details.pvStudy.map((item) => <li key={item}>{item}</li>)}</ul></div></div><div className="project-detail-grid"><div className="project-detail-block"><span>SIGTV_PV PROTOTYPE</span><ul>{current.details.prototype.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="project-detail-block"><span>DOCUMENTED ENGINEERING DATA</span><ul>{current.details.documentedData.map((item) => <li key={item}>{item}</li>)}</ul></div></div><div className="project-detail-block project-detail-conclusion"><span>CONCLUSION</span><p>{current.details.conclusion}</p></div></div>}{current.highlights && <div className="project-details project-highlights">{current.highlights.map((group) => <div className="project-detail-block" key={group.label}><span>{group.label}</span><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>}{current.action && <a className="project-action" href={current.action.href} target="_blank" rel="noreferrer"><span>{current.action.label}</span><ExternalLink size={15} /></a>}<div className="proof"><Check size={15} /><span>{current.proof}</span></div><div className="tags dark-tags">{current.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button type="button" className={`project-share ${copiedProject === current.id ? "copied" : ""}`} onClick={() => void copyProjectLink()} aria-label={copiedProject === current.id ? "Project link copied" : "Copy project link"} title={copiedProject === current.id ? "Project link copied" : "Copy project link"}><Copy size={15} /><span aria-live="polite">{copiedProject === current.id ? "Link copied" : "Copy project link"}</span></button></div></div></section>

        <section id="achievements" className="achievements section-blue"><div className="section-label"><span>SYS / 06</span><span>VERIFIED OUTPUT</span></div><div className="achievements-head"><div><p className="kicker">06 — AWARDS &amp; CHALLENGES</p><h2>Proof points<br /><i>that count.</i></h2></div></div><div className="award-list">{awards.map((award) => <AwardRow key={award[2]} award={award} />)}</div></section>

        <section id="programs" className="programs-section section-light"><div className="section-label"><span>SYS / 08</span><span>PROGRAMS &amp; TECHNICAL ENGAGEMENTS</span></div><div className="program-layout"><div className="program-intro"><p className="kicker blue">08 — PROGRAMS &amp; TECHNICAL ENGAGEMENTS</p><h2>Energy transition,<br /><i>made tangible.</i></h2><p className="section-lede">A concise technical engagement connecting emerging energy technologies with real-world industrial challenges.</p><div className="program-signal"><span>GH2</span><small>GREEN HYDROGEN<br />POWER-TO-X<br />INDUSTRIAL DECARBONIZATION</small></div></div><article className="program-card"><div className="program-card-head"><div><p className="program-eyebrow">SUMMER SCHOOL &amp; HACKATHON · GH2CAMP_3.0</p><h3>Green Hydrogen Morocco Camp 2026</h3><p className="company">GIZ Morocco <b>|</b> IRESEN <b>|</b> UM6P</p></div><span className="program-index">08</span></div><p className="program-description">Selected participant in a technical summer school and hackathon focused on green hydrogen, renewable energy integration, Power-to-X and industrial decarbonization, connecting emerging energy technologies with real-world industrial challenges.</p><div className="tags program-tags"><span>Green Hydrogen</span><span>Power-to-X</span><span>Renewable Energy</span><span>Energy Transition</span><span>Industrial Decarbonization</span></div><ProjectGallery images={greenHydrogenImages} title="Green Hydrogen Morocco Camp 2026" eyebrow="PROGRAM EVIDENCE / 08" hint="Open the Green Hydrogen Morocco Camp evidence photograph for a larger view." /></article></div></section>

        <section id="skills" className="skills section-light"><div className="section-label"><span>SYS / 09</span><span>CAPABILITIES</span></div><div className="skills-layout"><div><p className="kicker">09 — SKILLS</p><h2>The stack<br /><i>in depth.</i></h2><p className="section-lede">Tools connected to practice: prototype, instrument, visualize and automate.</p></div><div className="skill-list">{skillGroups.map((group, i) => <div className="skill-row" key={group.label}><span>0{i + 1}</span><div><h3>{group.label}</h3><p>{group.items}</p></div></div>)}</div></div></section>

        <section className="gallery"><div className="section-label gallery-label"><span>SYS / 09.5</span><span>VISUAL ARCHIVE</span></div><div className="gallery-intro"><p className="kicker blue">FIELD NOTES / 2025—26</p><h2>From Simulation to<br /><i>Industrial Control.</i></h2><p>Simulation, PLC hardware, control logic and real-time supervision connected into one industrial automation workflow.</p></div><div className="gallery-grid"><ResponsiveImage name="tia-network_3e517c2a.png" alt="TIA Portal network configuration" sizes="(max-width: 600px) 100vw, 50vw" /><ResponsiveImage name="plc-hardware_f786d818.png" alt="Siemens S7-300 PLC hardware configuration" sizes="(max-width: 600px) 100vw, 50vw" /><ResponsiveImage name="plc-logic_a37a6dc7.png" alt="PLC control logic in TIA Portal" sizes="(max-width: 600px) 100vw, 50vw" /><ResponsiveImage name="node-red-dashboard_687309cd.png" alt="Node-RED smart concrete plant dashboard" sizes="(max-width: 600px) 100vw, 50vw" /></div></section>

        <section id="contact" className="contact section-dark"><div className="contact-orbit" /><div className="section-label"><span>SYS / 10</span><span>OPEN CHANNEL</span></div><div className="contact-layout"><div><p className="kicker blue">10 — CONTACT</p><h2>Activate<br /><i>what’s next.</i></h2><p className="section-lede">Looking for an engineer who understands the field, the data and the system? The channel is open.</p></div><div className="contact-actions"><a className="contact-link" href="mailto:rhazouanekaouthar@gmail.com"><Mail size={19} /><span>rhazouanekaouthar@gmail.com</span><ArrowUpRight size={17} /></a><a className="contact-link" href="https://www.linkedin.com/in/kaouthar-rhazouane/" target="_blank" rel="noreferrer"><Linkedin size={19} /><span>LinkedIn / Kaouthar Rhazouane</span><ExternalLink size={16} /></a><a className="cv-link" href="https://files.manuscdn.com/user_upload_by_module/session_file/310519663887426210/DAvUHyTIiXZlwVvb.pdf" target="_blank" rel="noreferrer"><Download size={17} /> Download Resume <span>PDF</span></a></div></div><footer><span>KAOUTHAR RHAZOUANE</span><span>INTELLIGENT ELECTRICAL SYSTEMS</span><span>© 2026 / CASABLANCA</span></footer></section>
      <button type="button" className={`back-to-top${showBackToTop ? " is-visible" : ""}`} onClick={scrollToTop} aria-label="Back to top" title="Back to top" aria-hidden={!showBackToTop} tabIndex={showBackToTop ? 0 : -1}><ChevronDown size={17} aria-hidden="true" /></button>
      <button type="button" className="contact-fab" onClick={() => setContactOpen(true)} aria-label="EMAIL ME — open contact form for Kaouthar Rhazouane" aria-haspopup="dialog" title="Contact Kaouthar"><Mail size={17} aria-hidden="true" /><span>EMAIL ME</span><ArrowUpRight size={14} aria-hidden="true" /><span className="contact-fab-tooltip" role="tooltip" aria-hidden="true">Contact Kaouthar</span></button>
      <Suspense fallback={<div className="contact-dialog-loading" role="status" aria-live="polite" aria-label="Opening contact form"><span className="contact-dialog-loading-mark" aria-hidden="true" /> <span>OPENING CHANNEL</span></div>}>
        {contactOpen ? <LazyContactDialog
          open={contactOpen}
          onOpenChange={setContactOpen}
          contactForm={contactForm}
          onFieldChange={(field: keyof ContactFormState, value: string) => setContactForm((form) => ({ ...form, [field]: value }))}
          contactEmailTouched={contactEmailTouched}
          onEmailTouch={() => setContactEmailTouched(true)}
          onSubmit={handleContactSubmit}
          onCopyEmail={copyEmailAddress}
          emailCopied={emailCopied}
          isSubmitting={isContactSubmitting}
        /> : null}
      </Suspense>
      </main>
    </div>
  );
}
