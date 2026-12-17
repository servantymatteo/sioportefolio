import { ArrowRight, FileText } from "lucide-react";
import { BTS_SESSION } from "@/data/portfolio";

const TCS_PDF = "/tcs-matteo-servanty.pdf";

/* Chemin réel du lab BTS (repris de l'infrastructure WAN 100.X du projet n°1). */
const LAB_PATH = [
  { name: "Arrivée WAN", role: "Réseau de l'école", detail: "100.x.x.0/24 · passerelle .254" },
  { name: "SW 1", role: "Transit vers Proxmox et pfSense", detail: "port 1 WAN · port 2 pfSense" },
  { name: "pfSense", role: "NAT, filtrage, DHCP et DNS", detail: "em0 WAN · em1 LAN, trunk" },
  { name: "Switch Planet", role: "Distribution des VLAN", detail: "trunk 802.1Q · ports 3 à 24" },
  { name: "Proxmox VE", role: "VM et conteneurs LXC", detail: "bridge vmbr1, VLAN-aware" },
];

const FIREWALL_INDEX = 2;

export function Hero() {
  return (
    <section id="accueil" aria-labelledby="accueil-titre">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-sm text-muted">Portfolio · BTS SIO option SISR · session {BTS_SESSION}</p>

          <h1
            id="accueil-titre"
            className="mt-5 text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[3.3rem]"
          >
            Matteo Servanty, technicien systèmes et réseaux en alternance
          </h1>

          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-2">
            Je prépare le BTS SIO option SISR chez M2S Formation, à Vitrolles. En alternance au
            service informatique de la mairie de Septèmes-les-Vallons jusqu&apos;en août 2026,
            j&apos;assure le support des agents et des écoles, le parc, les switchs et VLAN,
            l&apos;Active Directory et les serveurs virtualisés.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projets" className="btn btn-primary">
              Voir mes projets
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={TCS_PDF} target="_blank" rel="noopener" className="btn btn-secondary">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Ouvrir le tableau de synthèse
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-1 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-3 sm:gap-x-6">
            <div>
              <dt className="text-muted">Formation</dt>
              <dd className="mt-1 font-medium">BTS SIO SISR, M2S Formation</dd>
            </div>
            <div>
              <dt className="text-muted">Alternance</dt>
              <dd className="mt-1 font-medium">Mairie de Septèmes-les-Vallons</dd>
            </div>
            <div>
              <dt className="text-muted">Basé à</dt>
              <dd className="mt-1 font-medium">Marignane, permis B</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <LabPath />
        </div>
      </div>
    </section>
  );
}

function LabPath() {
  return (
    <div className="rounded-lg border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-3.5">
        <h2 className="text-sm font-semibold">Le lab de mon BTS</h2>
        <span className="text-xs text-muted">du WAN aux VM</span>
      </div>

      <ol className="px-5 py-5">
        {LAB_PATH.map((hop, i) => {
          const last = i === LAB_PATH.length - 1;
          const protectedSide = i >= FIREWALL_INDEX;
          const isFirewall = i === FIREWALL_INDEX;
          return (
            <li key={hop.name} className="relative flex gap-4 pb-5 last:pb-0">
              {!last && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[7px] top-5 bottom-0 w-[2px] ${
                    protectedSide ? "bg-accent" : "bg-line-strong"
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`relative mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${
                  isFirewall
                    ? "border-accent bg-accent"
                    : protectedSide
                      ? "border-accent bg-surface"
                      : "border-line-strong bg-surface"
                }`}
              />
              <div className="min-w-0">
                <p className="font-medium leading-snug">
                  {hop.name}
                  <span className="font-normal text-muted"> · {hop.role}</span>
                </p>
                <p className="mt-1 font-mono text-[0.8125rem] text-ink-2">{hop.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="border-t border-line px-5 py-3 text-xs text-muted">
        <span className="mr-2 inline-block h-[2px] w-5 translate-y-[-3px] bg-accent align-middle" />
        réseau interne, derrière pfSense
      </p>
    </div>
  );
}
