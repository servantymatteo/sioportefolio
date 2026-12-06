"use client";

import "./nakula.css";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type Lenis from "lenis";
import {
  PORTFOLIO_OWNER,
  BTS_SIO_DATA,
  ABOUT_DATA,
  ENTREPRISE_DATA,
  CERTIFICATIONS_DATA,
  TCS_COMPETENCIES,
  TCS_REALISATIONS,
  PROJECTS_DATA,
  VEILLES_DATA,
  type ProjectItem,
} from "@/data/portfolio";
import { STATIC_FALLBACK_DRIVE_FILES } from "../DriveProceduresSection";
import { DEFAULT_DRIVE_FOLDER_ID } from "@/app/api/drive-procedures/route";
import { useLenisScroll } from "../SmoothScrollProvider";

const pad = (n: number) => String(n).padStart(2, "0");

const NAV = [
  { id: "a-propos", label: "À propos" },
  { id: "projets", label: "Projets" },
  { id: "entreprise", label: "Entreprise" },
  { id: "parcours", label: "Parcours" },
  { id: "competences", label: "Compétences" },
  { id: "bts-sio", label: "BTS SIO" },
  { id: "tcs", label: "TCS (E4)" },
  { id: "procedures", label: "Procédures" },
  { id: "veilles", label: "Veille" },
  { id: "contact", label: "Contact" },
];

const TOOLS = [
  "Proxmox VE", "pfSense", "Windows Server", "Active Directory", "Debian",
  "GLPI", "Cisco IOS", "Switch Planet", "VMware", "Hyper-V", "Samba 4", "Next.js",
];

const B_CODES = TCS_COMPETENCIES.map((c) => c.code);
const TCS_CAT: Record<string, string> = {
  school: "Formation M2S",
  company1: "Alternance",
  company2: "Alternance",
};

/* Récupère l'instance Lenis sans faire re-rendre toute la page à chaque image. */
function LenisBridge({ onLenis }: { onLenis: (l: Lenis | null) => void }) {
  const { lenis } = useLenisScroll();
  useEffect(() => onLenis(lenis), [lenis, onLenis]);
  return null;
}

/* Apparition à l'entrée dans l'écran. */
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>(".nk-reveal, .nk-lines");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}

function Row({ idx, title, code, children }: { idx: number; title: string; code?: string; children: React.ReactNode }) {
  return (
    <div className="nk-row is-open">
      <div className="nk-row-btn">
        <span className="nk-row-idx">{pad(idx)}.</span>
        <h3 className="nk-row-title" style={{ margin: 0 }}>{title}</h3>
        {code && <span className="nk-row-code">{code}</span>}
      </div>
      <div className="nk-row-inner">{children}</div>
    </div>
  );
}

function ProjectPanel({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="nk-modal" role="dialog" aria-modal="true" aria-labelledby="nk-modal-title" onClick={onClose}>
      <div className="nk-modal-panel" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
        <div className="nk-modal-top">
          <span className="nk-label">({project.type === "infrastructure" ? "INFRASTRUCTURE" : "PROCÉDURE"})</span>
          <button ref={closeRef} className="nk-pill" onClick={onClose}>Fermer ✕</button>
        </div>
        <h2 id="nk-modal-title" className="nk-big">{project.title}</h2>
        <p className="nk-mid nk-mute">{project.subtitle}</p>
        <div className="nk-card-tags" style={{ marginTop: 24 }}>
          {project.tags.map((t) => <span key={t}>{t}</span>)}
        </div>

        <h4>Résumé</h4>
        <p style={{ margin: 0, lineHeight: 1.5 }}>{project.summary}</p>

        {project.architecture && (
          <>
            <h4>Architecture</h4>
            <pre>{project.architecture.topologySummary}</pre>
            {project.architecture.vlans && project.architecture.vlans.length > 0 && (
              <table className="nk-modal-vlans" style={{ marginTop: 16 }}>
                <thead>
                  <tr><th>VLAN</th><th>Nom</th><th>Sous-réseau</th><th>Passerelle</th></tr>
                </thead>
                <tbody>
                  {project.architecture.vlans.map((v) => (
                    <tr key={v.id + v.name}><td>{v.id}</td><td>{v.name}</td><td>{v.subnet}</td><td>{v.gateway}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        <h4>Étapes</h4>
        {project.steps.map((s) => (
          <div className="nk-modal-step" key={s.stepNumber + s.title}>
            <b>{s.stepNumber}</b>
            <div>
              <h5>{s.title}</h5>
              <p>{s.description}</p>
              {s.commandOrConfig && <pre>{s.commandOrConfig}</pre>}
            </div>
          </div>
        ))}

        <h4>Résultats</h4>
        <ul className="nk-results">
          {project.results.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <h4>Compétences</h4>
        <div className="nk-card-tags">
          {project.competencies.map((c) => <span key={c}>{c}</span>)}
        </div>
      </div>
    </div>
  );
}

export function NakulaPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const headRef = useRef<HTMLElement>(null);
  const heroNameRef = useRef<HTMLHeadingElement>(null);
  const slabRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const hsRef = useRef<HTMLElement>(null);
  const hsTrackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);

  const [js, setJs] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeWork, setActiveWork] = useState(0);
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const onLenis = useCallback((l: Lenis | null) => { lenisRef.current = l; }, []);

  useEffect(() => setJs(true), []);
  useReveal(rootRef);

  const go = useCallback((id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.4, force: true });
    }
    else target.scrollIntoView({ behavior: "smooth" });
  }, []);

  const pinTop = () => (pinRef.current ? pinRef.current.getBoundingClientRect().top + window.scrollY : 0);
  const goWork = useCallback((i: number) => {
    const y = pinTop() + i * window.innerHeight;
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  // Arrêts : aimantation Lenis au début de chaque section, de chaque sous-titre,
  // sur chaque projet et chaque étape du parcours (bureau uniquement).
  useEffect(() => {
    let snap: { add: (v: number) => () => void; destroy: () => void } | null = null;
    let removers: (() => void)[] = [];
    let cancelled = false;
    const mq = window.matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)");
    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const place = () => {
      removers.forEach((r) => r());
      removers = [];
      if (!snap || mq.matches || !rootRef.current) return;
      const vh = window.innerHeight;
      const pts: number[] = [0];
      rootRef.current.querySelectorAll(".nk-mega, [data-stop]").forEach((el) => {
        if (el.closest(".nk-pin, .nk-hscroll, .nk-menu, #accueil")) return;
        pts.push(absTop(el) - 110);
      });
      const top = pinTop();
      PROJECTS_DATA.forEach((_, i) => pts.push(top + i * vh));
      const sec = hsRef.current, track = hsTrackRef.current;
      if (sec && track) {
        const dist = Math.max(0, track.scrollWidth - window.innerWidth);
        const st = absTop(sec);
        const padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        Array.from(track.children).forEach((c) => pts.push(st + Math.min(dist, (c as HTMLElement).offsetLeft - padL)));
      }
      const uniq = Array.from(new Set(pts.map((v) => Math.max(0, Math.round(v))))).sort((x, y) => x - y)
        .filter((v, i, arr) => i === 0 || v - arr[i - 1] > 40);
      uniq.forEach((v) => removers.push(snap!.add(v)));
    };
    const wait = setInterval(async () => {
      const l = lenisRef.current;
      if (!l) return;
      clearInterval(wait);
      const { default: Snap } = await import("lenis/snap");
      if (cancelled) return;
      snap = new Snap(l, { type: "proximity", distanceThreshold: "30%", duration: 0.9, debounce: 200 });
      place();
    }, 100);
    const onResize = () => place();
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      cancelled = true;
      clearInterval(wait);
      window.removeEventListener("resize", onResize);
      mq.removeEventListener("change", onResize);
      snap?.destroy();
    };
  }, []);

  // Bloque le défilement de fond quand le menu ou la modale sont ouverts.
  useEffect(() => {
    const l = lenisRef.current;
    if (menuOpen || project) l?.stop();
    else l?.start();
  }, [menuOpen, project]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);


  // Effets liés au défilement (Lenis pilote le scroll natif : on lit window.scrollY).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = aboutRef.current ? Array.from(aboutRef.current.querySelectorAll<HTMLElement>(".w")) : [];
    const visuals = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(".nk-card-visual-inner") ?? []);
    let raf = 0;

    const sizeHs = () => {
      const sec = hsRef.current, track = hsTrackRef.current;
      if (!sec || !track) return;
      if (reduce.matches || window.innerWidth <= 760) { sec.style.height = ""; return; }
      const dist = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = `${dist + window.innerHeight}px`;
    };

    const frame = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      headRef.current?.classList.toggle("is-scrolled", y > vh * 0.35);

      if (pinRef.current && window.innerWidth > 760) {
        const scrolled = -pinRef.current.getBoundingClientRect().top;
        const idx = Math.min(PROJECTS_DATA.length - 1, Math.max(0, Math.round(scrolled / vh)));
        if (idx !== activeRef.current) { activeRef.current = idx; setActiveWork(idx); }
      }
      if (reduce.matches) return;

      const p = Math.min(1, y / (vh * 0.8));
      if (heroNameRef.current) {
        heroNameRef.current.style.transform = `translate3d(0, ${p * -30}px, 0) scale(${1 - p * 0.35})`;
        heroNameRef.current.style.opacity = String(1 - p);
      }
      if (slabRef.current) slabRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;

      if (aboutRef.current && words.length) {
        const r = aboutRef.current.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.9)));
        const n = Math.round(prog * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }

      visuals.forEach((v) => {
        const r = v.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const c = (r.top + r.height / 2 - vh / 2) / vh;
        v.style.transform = `translate3d(0, ${c * -40}px, 0)`;
      });

      const sec = hsRef.current, track = hsTrackRef.current;
      if (sec && track && window.innerWidth > 760) {
        const r = sec.getBoundingClientRect();
        const dist = Math.max(0, track.scrollWidth - window.innerWidth);
        const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        track.style.transform = `translate3d(${-prog * dist}px, 0, 0)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onResize = () => { sizeHs(); onScroll(); };

    sizeHs();
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onResize);
    };
  }, []);

  const heroCode = useMemo(() => {
    const lines = PROJECTS_DATA.flatMap((p) => p.steps.map((s) => s.commandOrConfig).filter(Boolean)).join("\n\n");
    return `${lines}\n\n${lines}`;
  }, []);

  const aboutText =
    "Étudiant de 19 ans en BTS SIO option SISR chez M2S Formation à Vitrolles, je suis en alternance au service informatique de la Mairie de Septèmes-les-Vallons : support à tous les niveaux, réseaux, matériel et virtualisation.";

  const faq = [
    { q: "Qu'est-ce que le BTS SIO ?", a: <p>{BTS_SIO_DATA.intro}</p> },
    ...BTS_SIO_DATA.options.map((o) => ({
      q: `Option ${o.code}${o.isSelected ? " (mon option)" : ""} : de quoi s'agit-il ?`,
      a: (
        <>
          <p>{o.description}</p>
          <ul>{o.modules.map((m) => <li key={m}>{m}</li>)}</ul>
        </>
      ),
    })),
    {
      q: "Quels métiers après l'option SISR ?",
      a: <ul>{BTS_SIO_DATA.options[0].careers.map((c) => <li key={c}>{c}</li>)}</ul>,
    },
    { q: "Où et quand je me forme ?", a: <p>{PORTFOLIO_OWNER.diploma}. {PORTFOLIO_OWNER.session}.</p> },
  ];

  const ownerFirst = PORTFOLIO_OWNER.fullName.split(" ")[0];
  const ownerLast = PORTFOLIO_OWNER.fullName.split(" ").slice(1).join(" ");

  return (
    <div ref={rootRef} className={`nk${js ? " nk-js" : ""}`}>
      <LenisBridge onLenis={onLenis} />

      {/* ---------- En-tête ---------- */}
      <header ref={headRef} className={`nk-head${menuOpen ? " is-menu" : ""}`}>
        <a href="#accueil" className="nk-logo" onClick={(e) => { e.preventDefault(); go("accueil"); }}>{ownerLast}</a>
        <div className="nk-head-right">
          <a href="#contact" className="nk-pill" onClick={(e) => { e.preventDefault(); go("contact"); }}>Me contacter</a>
          <button className="nk-burger" aria-label="Menu" aria-expanded={menuOpen} aria-controls="nk-menu" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </header>

      <nav id="nk-menu" data-lenis-prevent className={`nk-menu${menuOpen ? " is-open" : ""}`} aria-label="Sections" aria-hidden={!menuOpen}>
        <ol>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a href={`#${n.id}`} tabIndex={menuOpen ? 0 : -1} onClick={(e) => { e.preventDefault(); go(n.id); }}>
                <small>{pad(i + 1)}</small>{n.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <main>
        {/* ---------- Héros ---------- */}
        <section id="accueil" className="nk-hero">
          <h1 ref={heroNameRef} className="nk-hero-name" aria-label={PORTFOLIO_OWNER.fullName}>
            {ownerLast}
          </h1>
          <div className="nk-hero-mid">
            <div ref={slabRef} className="nk-slab" aria-hidden><pre>{heroCode}</pre></div>
            <p className="nk-hero-claim">
              <span>Réseaux.</span><span>Systèmes.</span><span>Support.</span><span>Sécurité.</span>
            </p>
          </div>
          <div className="nk-hero-foot">
            <div style={{ minWidth: 0 }}>
              <p className="nk-hero-intro">
                {ownerFirst}, alternant SISR. Je déploie, je sécurise et je dépanne{" "}
                <span>le système d&apos;information d&apos;une mairie.</span>
              </p>
              <div className="nk-trust">
                <small>Outils :</small>
                <div className="nk-marquee" aria-label={TOOLS.join(", ")}>
                  <div className="nk-marquee-track" aria-hidden>
                    {[...TOOLS, ...TOOLS].map((t, i) => <span key={i}>{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
            <a href="#projets" className="nk-pill nk-pill--accent" onClick={(e) => { e.preventDefault(); go("projets"); }}>
              Voir mes projets <span className="nk-arrow">↗</span>
            </a>
          </div>
        </section>

        {/* ---------- À propos ---------- */}
        <section id="a-propos" ref={aboutRef} className="nk-section nk-wrap">
          <div className="nk-about" data-stop>
            <span className="nk-label">(À PROPOS)</span>
            <div>
              <p className="nk-words">
                {aboutText.split(" ").map((w, i) => <span key={i} className="w">{w} </span>)}
              </p>
              <div className="nk-about-meta nk-reveal">
                <span className="nk-chip">{PORTFOLIO_OWNER.location}</span>
                <span className="nk-chip">Bac Pro SN mention Bien</span>
                <span className="nk-chip">ESGI Aix-en-Provence</span>
                <span className="nk-chip">M2S Formation Vitrolles</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Projets : 1 projet = 1 écran, arrêt sur chacun ---------- */}
        <section id="projets" ref={pinRef} className="nk-pin" style={{ ["--nk-n" as string]: PROJECTS_DATA.length }}>
          <div className="nk-pin-stage nk-wrap">
            <aside className="nk-pin-aside">
              <span className="nk-label">(MES PROJETS)</span>
              <div className="nk-work-num" aria-hidden>
                <span className="nk-work-num-roll">
                  <span style={{ transform: `translateY(${-activeWork * 0.9}em)` }}>
                    {PROJECTS_DATA.map((_, i) => <span key={i} className={i === activeWork ? "on" : undefined}>{pad(i + 1)}</span>)}
                  </span>
                </span>
                <span className="dot">.</span>
              </div>
              <div className="nk-pin-count">
                <span><b>{pad(activeWork + 1)}</b> / {pad(PROJECTS_DATA.length)}</span>
                <span className="nk-pin-bar"><i style={{ transform: `scaleX(${(activeWork + 1) / PROJECTS_DATA.length})` }} /></span>
              </div>
              <ul className="nk-work-list">
                {PROJECTS_DATA.map((p, i) => (
                  <li key={p.id} className={i === activeWork ? "is-active" : ""}>
                    <button onClick={() => goWork(i)}>{p.tags[0] ?? p.title}</button>
                  </li>
                ))}
              </ul>
            </aside>
            <div className="nk-pin-ghost" key={`g${activeWork}`} aria-hidden>{pad(activeWork + 1)}</div>
            <div className="nk-pin-slides">
              <div className="nk-pin-wipe" key={`w${activeWork}`} aria-hidden />
              {PROJECTS_DATA.map((p, i) => {
                const topo = p.architecture?.topologySummary ?? p.steps.find((s) => s.commandOrConfig)?.commandOrConfig ?? p.summary;
                const state = i === activeWork ? "is-active" : i < activeWork ? "is-past" : "";
                return (
                  <article key={p.id} className={`nk-slide ${state}`}>
                    <button className="nk-card-visual" onClick={() => setProject(p)} aria-label={`Ouvrir le détail : ${p.title}`}>
                      <span className="nk-card-kind">{p.type === "infrastructure" ? "Infrastructure" : "Procédure"} — {pad(i + 1)}</span>
                      <span className="nk-card-visual-inner">
                        <span className="nk-card-topo">
                          {topo.split(/(──►|->|►)/).map((part, k) => (/(──►|->|►)/.test(part) ? <b key={k}>{part}</b> : part))}
                        </span>
                        <span className="nk-card-tags">{p.tags.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</span>
                      </span>
                      <span className="nk-card-open" aria-hidden>↗</span>
                    </button>
                    <div className="nk-slide-text">
                      <h3 className="nk-slide-title">{p.title}</h3>
                      <p className="nk-mid nk-mute" style={{ margin: 0 }}>{p.subtitle}</p>
                      <button className="nk-pill" onClick={() => setProject(p)}>Voir le détail <span className="nk-arrow">↗</span></button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Entreprise : missions ---------- */}
        <section id="entreprise" className="nk-section nk-wrap">
          <div className="nk-work-head">
            <h2 className="nk-mega nk-lines"><span>Ce que je fais</span></h2>
            <span className="nk-label">(MISSIONS)</span>
          </div>
          <div className="nk-quote" style={{ marginTop: 0, alignItems: "start" }}>
            <p className="nk-mid nk-mute nk-reveal" style={{ margin: 0, maxWidth: "30em", lineHeight: 1.3 }}>{ENTREPRISE_DATA.context}</p>
            <div className="nk-quote-card nk-reveal">
              <dl>
                <div><dt>Entreprise</dt><dd>{ENTREPRISE_DATA.companyName}</dd></div>
                <div><dt>Périmètre</dt><dd>{ENTREPRISE_DATA.size}</dd></div>
                <div><dt>Lieu et période</dt><dd>{ENTREPRISE_DATA.location}</dd></div>
              </dl>
            </div>
          </div>
          <div className="nk-rows">
            {ENTREPRISE_DATA.missions.map((m, i) => (
              <Row key={m.title} idx={i + 1} title={m.title} code={m.code}>
                <p>{m.description}</p>
                <ul>{m.tools.map((t) => <li key={t}>{t}</li>)}</ul>
              </Row>
            ))}
          </div>
        </section>

        {/* ---------- Parcours : défilement horizontal ---------- */}
        <section id="parcours" ref={hsRef} className="nk-hscroll">
          <div className="nk-hscroll-sticky">
            <div ref={hsTrackRef} className="nk-hscroll-track">
              <div className="nk-hscroll-intro">
                <span className="nk-label">(PARCOURS)</span>
                <h2 className="nk-mega">Mon<br />parcours</h2>
                <p className="nk-mid nk-mute" style={{ margin: 0 }}>Du Bac Pro Systèmes Numériques à l&apos;alternance en mairie.</p>
              </div>
              {ABOUT_DATA.timeline.map((t, i) => (
                <article className="nk-step" key={t.title}>
                  <div className="nk-step-top">Étape {i + 1}.<small>{t.year}</small></div>
                  <div>
                    <h3>{t.title}</h3>
                    <div className="nk-step-org">{t.institution}</div>
                    <p>{t.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Compétences & certifications ---------- */}
        <section id="competences" className="nk-section nk-wrap">
          <div className="nk-numbers-top">
            <div>
              <span className="nk-label">(COMPÉTENCES)</span>
              <h2 className="nk-mega nk-lines" style={{ marginTop: 16 }}><span>Ce que</span><span>je maîtrise</span></h2>
            </div>
            <p className="nk-mid nk-mute nk-reveal">Réseau, systèmes, support : trois blocs travaillés en cours et sur le terrain.</p>
          </div>
          <div className="nk-pricing">
            {ABOUT_DATA.skillGroups.map((g, i) => (
              <article className={`nk-price nk-reveal${i === 1 ? " is-feature" : ""}`} key={g.category}>
                <div className="nk-price-tag"><span>Bloc {pad(i + 1)}</span>{i === 1 && <b>(CŒUR DE MÉTIER)</b>}</div>
                <h3>{g.category}</h3>
                <ul>{g.skills.map((s) => <li key={s.name}>{s.name}</li>)}</ul>
              </article>
            ))}
          </div>

          <div className="nk-work-head" style={{ marginTop: "clamp(80px, 10vw, 160px)", marginBottom: 0 }}>
            <h3 className="nk-mega nk-lines" style={{ fontSize: "clamp(48px, 7vw, 100px)" }}><span>Certifications</span></h3>
            <span className="nk-label">({pad(CERTIFICATIONS_DATA.length)})</span>
          </div>
          <div className="nk-pricing" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" }}>
            {CERTIFICATIONS_DATA.map((c) => (
              <article className={`nk-price nk-reveal${c.status === "Obtenue" ? " is-feature" : ""}`} key={c.id} style={{ minHeight: 0 }}>
                <div className="nk-price-tag"><span>{c.issuer}</span><b>({c.status.toUpperCase()})</b></div>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <ul>{c.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- BTS SIO : FAQ ---------- */}
        <section id="bts-sio" className="nk-section nk-wrap" style={{ paddingTop: 0 }}>
          <div className="nk-faq">
            <div>
              <h2 className="nk-mega nk-lines"><span>BTS SIO</span></h2>
              <p className="nk-mute" style={{ marginTop: 16 }}>
                Une question sur la formation ?{" "}
                <a href="#contact" className="nk-orange" onClick={(e) => { e.preventDefault(); go("contact"); }}>Écrivez-moi</a>
              </p>
            </div>
            <div className="nk-faq-list">
              {faq.map((f, i) => (
                <div className={`nk-faq-item nk-reveal${openFaq === i ? " is-open" : ""}`} key={f.q}>
                  <button className="nk-faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {f.q}<i aria-hidden>+</i>
                  </button>
                  <div className="nk-faq-a"><div><div className="nk-faq-a-inner">{f.a}</div></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- TCS ---------- */}
        <section id="tcs" className="nk-section nk-wrap" style={{ paddingTop: 0 }}>
          <div className="nk-work-head">
            <div>
              <span className="nk-label">(ÉPREUVE E4)</span>
              <h2 className="nk-mega nk-lines" style={{ marginTop: 16 }}><span>Tableau</span><span>de synthèse</span></h2>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <a className="nk-pill" href="/tcs-matteo-servanty.pdf" target="_blank" rel="noopener">Ouvrir le PDF <span className="nk-arrow">↗</span></a>
              <a className="nk-pill" href="/tcs-matteo-servanty.pdf" download>Télécharger</a>
            </div>
          </div>
          <div className="nk-table-wrap nk-reveal" data-lenis-prevent-horizontal>
            <table className="nk-table">
              <thead>
                <tr>
                  <th>Réalisation</th>
                  {B_CODES.map((c) => <th key={c} className="c">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {TCS_REALISATIONS.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.title}
                      <small>{TCS_CAT[r.category]} · {r.context}{r.deliverable ? ` · ${r.deliverable}` : ""}</small>
                    </td>
                    {B_CODES.map((c) => (
                      <td key={c} className="c">
                        {r.competencies.includes(c) ? <span className="nk-tick" aria-label="oui" /> : <span className="nk-dim" aria-label="non">·</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="nk-tcs-legend">
            {TCS_COMPETENCIES.map((c) => <div key={c.code}><b>{c.code}</b>{c.title}</div>)}
          </div>
        </section>

        {/* ---------- Procédures ---------- */}
        <section id="procedures" className="nk-section nk-wrap" style={{ paddingTop: 0 }}>
          <div className="nk-work-head">
            <h2 className="nk-mega nk-lines"><span>Procédures</span></h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
              <a className="nk-pill nk-pill--accent" href="/frizzcorp/">
                Tous les guides FrizzCorp <span className="nk-arrow">↗</span>
              </a>
              <a className="nk-pill" href={`https://drive.google.com/drive/folders/${DEFAULT_DRIVE_FOLDER_ID}`} target="_blank" rel="noopener">
                Dossier Drive <span className="nk-arrow">↗</span>
              </a>
            </div>
          </div>
          <p className="nk-mid nk-mute nk-reveal" style={{ maxWidth: "40em", marginBottom: 32 }}>
            La bibliothèque du lab FrizzCorp : GPO (catalogue complet des paramètres), pfSense, switch Planet, Zabbix, Active Directory, Exchange, Proxmox, GLPI, FOG, Artica, XiVO, UniFi et Zevenet.
          </p>
          <div className="nk-rows" style={{ marginTop: 0 }}>
            {STATIC_FALLBACK_DRIVE_FILES.map((f, i) => (
              <Row key={f.id} idx={i + 1} title={f.cleanTitle} code={f.category}>
                <p>{f.isFolder ? "Dossier Google Drive (captures et vidéos de procédure)." : "Document PDF rédigé pour l'atelier professionnel SISR."}</p>
                <div className="nk-row-actions">
                  <a className="nk-pill" href={f.viewUrl} target="_blank" rel="noopener">Ouvrir <span className="nk-arrow">↗</span></a>
                  {f.downloadUrl && <a className="nk-pill" href={f.downloadUrl} target="_blank" rel="noopener">Télécharger</a>}
                </div>
              </Row>
            ))}
          </div>
        </section>

        {/* ---------- Veille ---------- */}
        <section id="veilles" className="nk-section nk-wrap" style={{ paddingTop: 0 }}>
          <div className="nk-work-head">
            <h2 className="nk-mega nk-lines"><span>Veille</span><span>techno</span></h2>
            <span className="nk-label">(VEILLE)</span>
          </div>
          <p className="nk-big nk-reveal" style={{ maxWidth: "22em" }}>
            Souveraineté numérique : <span className="nk-mute">sortir de la dépendance Microsoft, migrer l&apos;Active Directory et la virtualisation vers Linux.</span>
          </p>
          <p className="nk-mid nk-mute nk-reveal" style={{ maxWidth: "40em", marginTop: 28 }}>{VEILLES_DATA.problematique}</p>
          <div className="nk-blog">
            {VEILLES_DATA.articles.map((a) => (
              <a className="nk-post nk-reveal" key={a.id} href={a.url} target="_blank" rel="noopener">
                <div className="nk-post-meta"><b>{a.category}</b><span>{a.impactLevel}</span></div>
                <h3>{a.title} <span className="nk-arrow nk-orange">↗</span></h3>
                <p>{a.summary}</p>
                <p className="nk-post-take">{a.source}</p>
              </a>
            ))}
          </div>
          <div className="nk-compare">
            <div className="nk-reveal">
              <span className="nk-label">(COMPARATIF)</span>
              <p className="nk-mid" style={{ color: "var(--nk-white)", marginTop: 16 }}>{VEILLES_DATA.comparison.title}</p>
              <p className="nk-mute" style={{ marginTop: 12 }}>{VEILLES_DATA.comparison.summary}</p>
            </div>
            <div className="nk-table-wrap nk-reveal" style={{ marginTop: 0 }} data-lenis-prevent-horizontal>
              <table className="nk-table">
                <thead><tr><th>Solution</th><th>Idéal pour</th><th>Limite</th></tr></thead>
                <tbody>
                  {VEILLES_DATA.comparison.rows.map((r) => (
                    <tr key={r.solution}><td style={{ color: "var(--nk-white)" }}>{r.solution}</td><td>{r.best}</td><td className="nk-mute">{r.worst}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="nk-cta nk-wrap">
          <h2 className="nk-mega nk-lines" style={{ fontSize: "clamp(64px, 13vw, 200px)", position: "relative" }}>
            <span>Travaillons</span><span>ensemble</span>
          </h2>
          <div className="nk-cta-row" style={{ marginTop: 32 }}>
            <p className="nk-mid nk-mute" style={{ margin: 0, maxWidth: "20em" }}>Un stage, une alternance, une question sur mon parcours ? Je réponds vite.</p>
            <a className="nk-pill nk-pill--accent" href={`mailto:${PORTFOLIO_OWNER.email}`}>Me contacter <span className="nk-arrow">↗</span></a>
          </div>
        </section>
      </main>

      {/* ---------- Pied de page ---------- */}
      <footer>
        <div className="nk-foot">
          <div className="nk-foot-grid">
            <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
              <div><small>E-mail</small><a className="nk-foot-mail" href={`mailto:${PORTFOLIO_OWNER.email}`}>{PORTFOLIO_OWNER.email}</a></div>
              <div><small>Téléphone</small><a href={`tel:${PORTFOLIO_OWNER.phone.replace(/\s/g, "")}`} style={{ color: "var(--nk-white)" }}>{PORTFOLIO_OWNER.phone}</a></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <small>(Sections)</small>
                <ul>
                  {NAV.slice(0, 6).map((n) => (
                    <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id); }}>{n.label}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <small>(Liens)</small>
                <ul>
                  <li><a href={PORTFOLIO_OWNER.github} target="_blank" rel="noopener">GitHub ↗</a></li>
                  <li><a href="/tcs-matteo-servanty.pdf" target="_blank" rel="noopener">TCS (PDF) ↗</a></li>
                  {NAV.slice(6).map((n) => (
                    <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id); }}>{n.label}</a></li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <small>(Formation)</small>
              <p style={{ margin: 0, color: "var(--nk-white)", lineHeight: 1.4 }}>{PORTFOLIO_OWNER.diploma}</p>
              <p className="nk-mute" style={{ margin: "8px 0 0", fontSize: 14 }}>{PORTFOLIO_OWNER.session}</p>
            </div>
          </div>
          <div className="nk-foot-legal">
            <span>© 2026 {PORTFOLIO_OWNER.fullName}. Portfolio BTS SIO SISR.</span>
            <span>Défilement Lenis · Next.js</span>
          </div>
        </div>
        <div className="nk-band">
          <p className="nk-band-name" aria-hidden>{ownerLast}</p>
          <p className="nk-band-claim">Réseaux.<br />Systèmes.<br />Sécurité.</p>
        </div>
      </footer>

      {project && <ProjectPanel project={project} onClose={() => setProject(null)} />}
    </div>
  );
}
