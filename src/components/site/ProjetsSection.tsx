"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, ExternalLink, X } from "lucide-react";
import { PROJECTS_DATA, type ProjectItem } from "@/data/portfolio";
import { DRIVE_DOCS, DRIVE_FOLDER_URL } from "@/data/drive";
import { Section, Tools } from "./Section";
import { lockScroll } from "./SmoothScroll";

const GROUPS = [
  { type: "infrastructure", title: "Infrastructures" },
  { type: "procedure", title: "Procédures" },
] as const;

export function ProjetsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <Section
      id="projets"
      title="Projets"
      intro={
        <p>
          Les infrastructures montées en lab et les procédures rédigées pendant le BTS. Chaque
          fiche détaille l&apos;architecture, les étapes avec leur configuration et le résultat.
        </p>
      }
    >
      {GROUPS.map((g) => {
        const items = PROJECTS_DATA.filter((p) => p.type === g.type);
        return (
          <div key={g.type} className="mt-14 first:mt-0">
            <h3 className="text-xl font-semibold">
              {g.title} <span className="font-normal text-muted">({items.length})</span>
            </h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {items.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    className="group flex h-full w-full cursor-pointer flex-col rounded-lg border border-line bg-surface p-6 text-left transition-[border-color,transform] hover:-translate-y-0.5 hover:border-line-strong sm:p-7"
                  >
                    <span className="text-lg font-semibold leading-snug">{p.title}</span>
                    <span className="mt-3 leading-relaxed text-ink-2">{p.subtitle}</span>
                    <Tools items={p.tags.slice(0, 5)} className="mt-4" />
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent-ink">
                      Lire la fiche
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <div className="mt-20">
        <h3 className="text-xl font-semibold">Documents sur Google Drive</h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">
          Les procédures et tutoriels au format PDF, tels que rendus pendant la formation.
        </p>
        <ul className="mt-6 border-t border-line">
          {DRIVE_DOCS.map((d) => (
            <li
              key={d.viewUrl}
              className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{d.title}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {d.category} · {d.kind === "pdf" ? "PDF" : "dossier"}
                </p>
              </div>
              <div className="flex gap-5 text-sm">
                <a href={d.viewUrl} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center gap-1.5">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Ouvrir
                </a>
                {d.downloadUrl && (
                  <a href={d.downloadUrl} className="link inline-flex min-h-11 items-center gap-1.5">
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Télécharger
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <a href={DRIVE_FOLDER_URL} target="_blank" rel="noopener" className="link">
            Voir tout le dossier sur Google Drive
          </a>
        </p>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      lockScroll(true);
    }
    if (!project && d.open) d.close();
  }, [project]);

  const handleClose = () => {
    lockScroll(false);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="fiche-titre"
      className="m-auto max-h-[92svh] w-[min(56rem,calc(100vw-1.5rem))] rounded-lg bg-paper p-0 text-ink shadow-xl"
    >
      {project && (
        <article>
          <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-paper px-5 py-4 sm:px-8 sm:py-5">
            <div>
              <p className="text-sm text-muted">
                {project.type === "infrastructure" ? "Infrastructure" : "Procédure"}
              </p>
              <h3 id="fiche-titre" className="mt-1 text-xl font-semibold leading-snug sm:text-2xl">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Fermer la fiche"
              className="-mr-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-line/60"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="space-y-10 px-5 py-7 sm:px-8 sm:py-8">
            <p className="text-[1.0625rem] leading-relaxed text-ink-2">{project.summary}</p>

            <div>
              <h4 className="font-semibold">Environnement</h4>
              <Tools items={project.environment} className="mt-2" />
            </div>

            {project.architecture && (
              <div>
                <h4 className="font-semibold">Architecture</h4>
                <pre className="mt-3 overflow-x-auto rounded-md border border-line bg-surface p-4 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap">
                  {project.architecture.topologySummary}
                </pre>
                {project.architecture.vlans && (
                  <div className="mt-4 overflow-x-auto rounded-md border border-line bg-surface">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-line-strong">
                          <th scope="col" className="px-4 py-2.5 font-medium">Segment</th>
                          <th scope="col" className="px-4 py-2.5 font-medium">Rôle</th>
                          <th scope="col" className="px-4 py-2.5 font-medium">Adressage</th>
                          <th scope="col" className="px-4 py-2.5 font-medium">Passerelle</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.architecture.vlans.map((v) => (
                          <tr key={v.id} className="border-b border-line last:border-b-0">
                            <td className="px-4 py-2.5 font-mono text-[0.8125rem]">{v.id}</td>
                            <td className="px-4 py-2.5">{v.name}</td>
                            <td className="px-4 py-2.5 font-mono text-[0.8125rem]">{v.subnet}</td>
                            <td className="px-4 py-2.5 font-mono text-[0.8125rem]">{v.gateway}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            <div>
              <h4 className="font-semibold">Étapes</h4>
              <ol className="mt-4 space-y-8">
                {project.steps.map((s) => (
                  <li key={s.stepNumber} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
                    <span className="font-mono text-sm text-accent-ink">{s.stepNumber}</span>
                    <div className="min-w-0">
                      <p className="font-medium leading-snug">{s.title}</p>
                      <p className="mt-2 leading-relaxed text-ink-2">{s.description}</p>
                      {s.commandOrConfig && (
                        <pre className="mt-3 overflow-x-auto rounded-md bg-ink p-4 font-mono text-[0.8125rem] leading-relaxed text-[#e9e6df]">
                          <code>{s.commandOrConfig}</code>
                        </pre>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h4 className="font-semibold">Résultat</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-2 marker:text-line-strong">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <p className="border-t border-line pt-5 text-sm text-muted">
              Compétences mobilisées :{" "}
              <span className="font-mono text-ink-2">{project.competencies.join(", ")}</span>
            </p>
          </div>
        </article>
      )}
    </dialog>
  );
}
