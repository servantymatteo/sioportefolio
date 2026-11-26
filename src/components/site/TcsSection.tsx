import { Download, ExternalLink } from "lucide-react";
import { TCS_COMPETENCIES, TCS_REALISATIONS } from "@/data/portfolio";
import { Section } from "./Section";

const TCS_PDF = "/tcs-matteo-servanty.pdf";

const GROUPS = [
  { key: "school", title: "En centre de formation, M2S Formation (ateliers professionnels SISR)" },
  { key: "company1", title: "En alternance, mairie de Septèmes-les-Vallons : support et parc" },
  { key: "company2", title: "En alternance, mairie de Septèmes-les-Vallons : réseaux, serveurs et AD" },
] as const;

export function TcsSection() {
  return (
    <Section
      id="tcs"
      title="Tableau de synthèse (épreuve E4)"
      intro={
        <p>
          Le tableau officiel liste mes réalisations et les compétences du bloc 1 (B1.1 à B1.6)
          que chacune mobilise. Le PDF est la version remise pour l&apos;épreuve.
        </p>
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={TCS_PDF} target="_blank" rel="noopener" className="btn btn-primary">
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Ouvrir le PDF
        </a>
        <a href={TCS_PDF} download className="btn btn-secondary">
          <Download className="h-4 w-4" aria-hidden="true" />
          Télécharger le PDF
        </a>
      </div>

      <div className="relative mt-10 overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Réalisations professionnelles et compétences B1.1 à B1.6 mobilisées
          </caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="px-4 py-3 font-medium">
                Réalisation
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                Période
              </th>
              {TCS_COMPETENCIES.map((c) => (
                <th
                  key={c.code}
                  scope="col"
                  title={c.title}
                  className="w-14 px-1 py-3 text-center font-mono text-xs font-medium"
                >
                  {c.code}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g) => {
              const rows = TCS_REALISATIONS.filter((r) => r.category === g.key);
              if (rows.length === 0) return null;
              return [
                <tr key={g.key} className="border-b border-line bg-paper">
                  <th
                    scope="colgroup"
                    colSpan={2 + TCS_COMPETENCIES.length}
                    className="px-4 py-2.5 text-xs font-medium text-muted"
                  >
                    {g.title}
                  </th>
                </tr>,
                ...rows.map((r) => (
                  <tr key={r.id} className="border-b border-line last:border-b-0">
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-medium leading-snug">{r.title}</p>
                      {r.deliverable && (
                        <p className="mt-1 text-xs text-muted">{r.deliverable}</p>
                      )}
                    </td>
                    <td className="px-3 py-3.5 align-top text-xs whitespace-nowrap text-muted">
                      {r.period}
                    </td>
                    {TCS_COMPETENCIES.map((c) => {
                      const on = r.competencies.includes(c.code);
                      return (
                        <td key={c.code} className="px-1 py-3.5 text-center align-top">
                          {on ? (
                            <span className="font-medium text-accent-ink">
                              ✓<span className="sr-only"> {c.code} mobilisée</span>
                            </span>
                          ) : (
                            <span className="text-line-strong" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                )),
              ];
            })}
          </tbody>
        </table>
      </div>

      <h3 className="mt-14 text-lg font-semibold">Les compétences du bloc 1</h3>
      <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {TCS_COMPETENCIES.map((c) => (
          <div key={c.code} className="flex gap-4 border-t border-line pt-4">
            <dt className="w-10 shrink-0 font-mono text-sm font-medium text-accent-ink">
              {c.code}
            </dt>
            <dd>
              <p className="font-medium">{c.title}</p>
              <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted">
                {c.subskills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
