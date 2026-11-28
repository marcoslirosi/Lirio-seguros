import { ArrowDown, Factory, ScanLine, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { corporate } from "@/lib/corporate";
import zanhangLogo from "@/assets/zanhang-logo.png.asset.json";
import aerial from "@/assets/planta-aerea.webp.asset.json";
import facade from "@/assets/planta-fachada.webp.asset.json";
import production from "@/assets/planta-produccion.webp.asset.json";
import interior from "@/assets/planta-interior.webp.asset.json";

const metrics = [
  { value: corporate.productionAreaM2.toLocaleString("es-AR"), unit: "m²", label: "Superficie de producción" },
  { value: `+${corporate.capacityUnits / 1_000_000}`, unit: "millones", label: "Unidades de capacidad de producción" },
  { value: String(corporate.productionLines), unit: "líneas", label: "Líneas productivas" },
  { value: String(corporate.employees), unit: "personas", label: "Nuestro equipo" },
];

export function CompanySection() {
  return (
    <>
    <section id="nosotros" aria-labelledby="company-title" className="scroll-mt-24 border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <img src={zanhangLogo.url} alt="Zanhang S.A." className="h-16 w-auto object-contain object-left" loading="lazy" />
            <h2 id="company-title" className="mt-6 font-script text-3xl text-duffy-plum">Nosotros</h2>
            <p className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
              Calidad que cuida.<br /><span className="text-duffy-plum">Innovación que impulsa.</span>
            </p>
            <p className="mt-5 text-lg leading-relaxed text-foreground">
              Somos Zanhang, una compañía argentina que desarrolla y fabrica productos de higiene descartable para acompañar a las personas en cada etapa de la vida.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/80">
              Desde nuestra planta en Pilar, Buenos Aires, combinamos tecnología japonesa, eficiencia y compromiso para crear soluciones confiables y accesibles. Crecemos junto a nuestros consumidores, clientes y socios comerciales, con una mirada de largo plazo.
            </p>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5 text-sm">
              <div><dt className="font-semibold text-duffy-plum">Razón social</dt><dd className="mt-1">{corporate.legalName}</dd></div>
              <div><dt className="font-semibold text-duffy-plum">CUIT</dt><dd className="mt-1">{corporate.taxId}</dd></div>
            </dl>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] items-start gap-4">
            <figure>
              <img src={aerial.url} alt="Vista aérea de la planta industrial de Zanhang en Pilar" className="aspect-[3/4] w-full rounded-[28px] object-cover" loading="lazy" />
              <figcaption className="mt-3 text-xs font-semibold text-foreground/70">Nuestra planta · Pilar, Buenos Aires</figcaption>
            </figure>
            <div className="pt-10 sm:pt-16">
              <img src={facade.url} alt="Fachada y entrada de la fábrica Zanhang" className="aspect-[4/3] w-full rounded-[28px] object-cover" loading="lazy" />
              <p className="mt-5 font-script text-2xl leading-tight text-duffy-plum sm:text-3xl">Industria argentina.<br />Cuidado para todo el país.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="capacidad-industrial" aria-labelledby="capacity-title" className="scroll-mt-24 bg-promise-soft text-card-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-7 pt-12 lg:px-12 lg:pt-16">
        <p className="font-script text-3xl text-duffy-plum">el cuidado empieza acá</p>
        <h2 id="capacity-title" className="mt-2 font-display text-4xl font-black sm:text-5xl">Nuestra capacidad industrial</h2>
      </div>
      <div className="bg-duffy-plum">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 lg:grid-cols-4 lg:px-12">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-[24px] bg-card p-5 text-duffy-plum sm:p-6">
              <dd className="flex min-h-16 flex-wrap content-start items-baseline gap-x-2 font-display sm:min-h-14">
                <span className="text-4xl font-black">{metric.value}</span><span className="text-base font-bold">{metric.unit}</span>
              </dd>
              <dt className="mt-2 text-sm font-semibold leading-snug">{metric.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-3xl font-black sm:text-4xl">Producción local.<br />Compromiso en cada etapa.</h3>
            <p className="mt-4 leading-relaxed text-foreground/80">Producimos localmente con equipamiento de última generación y procesos eficientes que garantizan calidad, trazabilidad y continuidad de producción y abastecimiento.</p>
            <ul className="mt-6 space-y-4">
              {[
                { icon: Factory, title: "Tecnología japonesa", text: "Líneas automatizadas y controladas en cada etapa." },
                { icon: ScanLine, title: "Calidad y trazabilidad", text: "Procesos orientados a la confiabilidad de cada producto." },
                { icon: Truck, title: "Alcance nacional", text: "Depósitos organizados y logística para abastecer a todo el país." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-duffy-plum" />
                  <div><p className="font-bold">{title}</p><p className="mt-1 text-sm text-foreground/75">{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure>
              <img src={production.url} alt="Líneas automatizadas de producción de Zanhang" className="aspect-[4/3] w-full rounded-[24px] object-cover" loading="lazy" />
              <figcaption className="mt-3 text-xs font-semibold text-foreground/70">Tecnología en cada proceso</figcaption>
            </figure>
            <figure>
              <img src={interior.url} alt="Equipamiento y maquinaria en el interior de la planta industrial" className="aspect-[4/3] w-full rounded-[24px] object-cover" loading="lazy" />
              <figcaption className="mt-3 text-xs font-semibold text-foreground/70">Producción local, alcance nacional</figcaption>
            </figure>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-7">
          <p className="max-w-md font-display text-xl font-bold">Una misma compañía.<br /><span className="text-duffy-plum">Tres marcas que acompañan tu vida.</span></p>
          <Button asChild className="min-h-11 rounded-full bg-duffy-plum px-6 text-primary-foreground hover:bg-duffy-plum/90">
            <a href="#marcas">Conocé nuestras marcas <ArrowDown aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </section>
    </>
  );
}