import { Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductLine = {
  readonly name: string;
  readonly image: string;
  readonly alt: string;
  readonly features: readonly string[];
  readonly period?: string;
  readonly lengthCm?: number;
};
type Props = {
  id: string;
  logo: string;
  title: string;
  description: string;
  lines: readonly ProductLine[];
  href: string;
  tone: string;
  accent: string;
};
export function BrandProducts({ id, logo, title, description, lines, href, tone, accent }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${tone} section-space`}>
      <div className="site-container">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div><img src={logo} alt={id === "promise" ? "Promise" : "Lalas"} className="mb-4 h-16 w-auto max-w-full object-contain sm:h-20" loading="lazy" />
            <h2 id={`${id}-title`} className="section-title">{title}</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
          </div>
          <a href="#marcas" className={`inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 ${accent}`}>Todas las marcas</a>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {lines.map(line => (
            <article key={line.name} className="grid grid-cols-[110px_minmax(0,1fr)] items-center gap-4 border-t border-foreground/15 py-6 sm:grid-cols-[160px_minmax(0,1fr)] lg:grid-cols-[190px_minmax(0,1fr)]">
              <img src={line.image} alt={line.alt} width={720} height={720} loading="lazy" className="aspect-square w-full object-contain" />
              <div>
                {line.period && <p className={`mb-1 font-semibold ${accent}`}>{line.period} · {line.lengthCm} cm</p>}
                <h3 className="font-display text-xl font-bold sm:text-2xl">{line.name}</h3>
                <ul className="mt-4 space-y-2">
                  {line.features.map(feature => <li key={feature} className="flex items-start gap-2 text-[15px] leading-relaxed"><Check aria-hidden className={`mt-1 size-4 shrink-0 ${accent}`} /><span>{feature}</span></li>)}
                </ul>
                <Button asChild variant="brand" className="mt-5 h-auto whitespace-normal rounded-full text-left"><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Buscar ${line.name} en Mercado Libre`}>Ver en Mercado Libre <ArrowUpRight aria-hidden /></a></Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
