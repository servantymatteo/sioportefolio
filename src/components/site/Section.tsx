import type { ReactNode } from "react";

/** Section de page : un titre h2, une intro optionnelle, puis le contenu. */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <h2
          id={`${id}-titre`}
          className="max-w-3xl text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.4rem]"
        >
          {title}
        </h2>
        {intro && (
          <div className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-2">{intro}</div>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Liste d'outils ou de mots-clés, en texte simple séparé par des points médians. */
export function Tools({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <p className={`font-mono text-[0.8125rem] leading-relaxed text-muted ${className}`}>
      {items.join(" · ")}
    </p>
  );
}
