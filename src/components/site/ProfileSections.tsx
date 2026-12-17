import {
  ABOUT_DATA,
  BTS_SIO_DATA,
  CERTIFICATIONS_DATA,
  ENTREPRISE_DATA,
  PORTFOLIO_OWNER,
} from "@/data/portfolio";
import { Section, Tools } from "./Section";

const SISR = BTS_SIO_DATA.options.find((o) => o.code === "SISR")!;
const SLAM = BTS_SIO_DATA.options.find((o) => o.code === "SLAM")!;

const EPREUVES = [
  {
    code: "E5",
    name: "Support et mise à disposition de services informatiques",
    what: "Tableau de synthèse et réalisations professionnelles",
  },
  {
    code: "E6",
    name: "Administration des systèmes et des réseaux (option SISR)",
    what: "Lab réseau, Proxmox, pfSense",
  },
  {
    code: "E7",
    name: "Cybersécurité des services informatiques",
    what: "Épreuve écrite pour l’option SISR",
  },
];

export function BtsSection() {
  return (
    <Section id="bts-sio" title="Le BTS SIO, option SISR" intro={<p>{BTS_SIO_DATA.intro}</p>}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h3 className="text-lg font-semibold">{SISR.name}</h3>
          <p className="mt-3 leading-relaxed text-ink-2">{SISR.description}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            L&apos;autre option, SLAM ({SLAM.name.toLowerCase()}), est tournée vers le
            développement d&apos;applications.
          </p>

          <h3 className="mt-10 text-lg font-semibold">Les épreuves professionnelles</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {EPREUVES.map((e) => (
              <div key={e.code} className="flex gap-4 py-4">
                <dt className="w-8 shrink-0 font-mono text-sm font-medium text-accent-ink">
                  {e.code}
                </dt>
                <dd>
                  <p className="font-medium">{e.name}</p>
                  <p className="mt-1 text-sm text-muted">{e.what}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-lg font-semibold">Ce qu&apos;on y apprend</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {SISR.modules.map((m) => (
              <li key={m} className="py-3.5 leading-relaxed text-ink-2">
                {m}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-lg font-semibold">Débouchés</h3>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-2 marker:text-line-strong">
            {SISR.careers.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function ParcoursSection() {
  return (
    <Section id="parcours" title="Parcours" intro={<p>{PORTFOLIO_OWNER.bio}</p>}>
      <ol className="border-t border-line">
        {ABOUT_DATA.timeline.map((step) => (
          <li
            key={step.title}
            className="grid gap-2 border-b border-line py-7 md:grid-cols-12 md:gap-10"
          >
            <p className="text-sm text-muted md:col-span-3 md:pt-0.5">{step.year}</p>
            <div className="md:col-span-9">
              <h3 className="text-lg font-semibold leading-snug">{step.title}</h3>
              <p className="mt-1 text-accent-ink">{step.institution}</p>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink-2">{step.description}</p>
              <Tools items={step.tags} className="mt-3" />
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-2xl font-semibold tracking-tight">Compétences</h3>
      <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
        {ABOUT_DATA.skillGroups.map((g) => (
          <div key={g.category}>
            <h4 className="border-b border-ink pb-3 font-semibold">{g.category}</h4>
            <ul className="mt-1 divide-y divide-line">
              {g.skills.map((s) => (
                <li key={s.name} className="py-3 text-[0.9375rem] leading-relaxed text-ink-2">
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function AlternanceSection() {
  return (
    <Section
      id="alternance"
      title={`Alternance à la ${ENTREPRISE_DATA.companyName.replace(/^Mairie/, "mairie")}`}
      intro={
        <>
          <p className="text-sm text-muted">
            {ENTREPRISE_DATA.location} · {ENTREPRISE_DATA.size}
          </p>
          <p className="mt-4">{ENTREPRISE_DATA.context}</p>
        </>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
        {ENTREPRISE_DATA.missions.map((m) => (
          <article key={m.title} className="bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs text-muted">{m.code}</p>
            <h3 className="mt-2 text-lg font-semibold leading-snug">{m.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-2">{m.description}</p>
            <Tools items={m.tools} className="mt-4" />
          </article>
        ))}
      </div>
    </Section>
  );
}

export function CertificationsSection() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="border-t border-line">
        {CERTIFICATIONS_DATA.map((c) => {
          const done = c.status === "Obtenue";
          return (
            <li key={c.id} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <h3 className="text-lg font-semibold leading-snug">{c.name}</h3>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                <p
                  className={`mt-3 inline-block rounded px-2 py-0.5 text-xs font-medium ${
                    done ? "bg-ok-soft text-ok" : "bg-accent-soft text-accent-ink"
                  }`}
                >
                  {c.status}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="leading-relaxed text-ink-2">{c.description}</p>
                <Tools items={c.skills} className="mt-3" />
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
