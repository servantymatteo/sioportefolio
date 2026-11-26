import { VEILLES_DATA } from "@/data/portfolio";
import { Section } from "./Section";

export function VeilleSection() {
  const { comparison } = VEILLES_DATA;

  return (
    <Section id="veille" title="Veille technologique" intro={<p>{VEILLES_DATA.mainTheme}</p>}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h3 className="text-lg font-semibold">La question de départ</h3>
          <p className="mt-4 border-l-2 border-accent pl-5 text-[1.0625rem] leading-relaxed text-ink-2">
            {VEILLES_DATA.problematique}
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-lg font-semibold">Comment je fais ma veille</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {VEILLES_DATA.methodology.map((m) => (
              <div key={m.tool} className="py-4">
                <dt className="font-medium">{m.tool}</dt>
                <dd className="mt-1 leading-relaxed text-ink-2">{m.role}</dd>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{m.sources}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <h3 className="mt-20 text-xl font-semibold">{comparison.title}</h3>
      <div className="mt-6 overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full min-w-[640px] text-left text-[0.9375rem]">
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="w-44 px-5 py-3 font-medium">Solution</th>
              <th scope="col" className="px-5 py-3 font-medium">Adaptée pour</th>
              <th scope="col" className="px-5 py-3 font-medium">Limite</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((r) => (
              <tr key={r.solution} className="border-b border-line align-top last:border-b-0">
                <th scope="row" className="px-5 py-4 font-medium">{r.solution}</th>
                <td className="px-5 py-4 leading-relaxed text-ink-2">{r.best}</td>
                <td className="px-5 py-4 leading-relaxed text-ink-2">{r.worst}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl leading-relaxed text-ink-2">
        <span className="font-medium text-ink">En résumé :</span> {comparison.summary}
      </p>

      <h3 className="mt-20 text-xl font-semibold">Articles suivis</h3>
      <ol className="mt-6 border-t border-line">
        {VEILLES_DATA.articles.map((a) => (
          <li key={a.id} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-10">
            <div className="text-sm text-muted md:col-span-3">
              <p>{a.date}</p>
              <p className="mt-1">{a.category}</p>
            </div>
            <article className="md:col-span-9">
              <h4 className="text-lg font-semibold leading-snug">
                <a href={a.url} target="_blank" rel="noopener" className="link">
                  {a.title}
                </a>
              </h4>
              <p className="mt-1 text-sm text-muted">{a.source}</p>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink-2">{a.summary}</p>
              <p className="mt-3 max-w-3xl leading-relaxed">
                <span className="font-medium">Ce que j&apos;en retiens :</span>{" "}
                <span className="text-ink-2">{a.takeawaySISR}</span>
              </p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
