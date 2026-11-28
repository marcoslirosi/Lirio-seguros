import { Factory, ScanLine, ShieldCheck, Truck } from "lucide-react";
import { corporate } from "@/lib/corporate";
import zanhangLogo from "@/assets/zanhang-logo.png.asset.json";
import aerial from "@/assets/planta-aerea.webp.asset.json";
import facade from "@/assets/planta-fachada.webp.asset.json";

const metrics = [
  { value: corporate.productionAreaM2.toLocaleString("es-AR"), unit: "m²", label: "Superficie de producción" },
  { value: `+${corporate.capacityUnits / 1_000_000}`, unit: "millones", label: "Unidades de capacidad de producción" },
  { value: String(corporate.productionLines), unit: "líneas", label: "Líneas productivas" },
  { value: String(corporate.employees), unit: "personas", label: "Nuestro equipo" },
];

export function CompanySection() {
  return (
    <section id="nosotros" aria-labelledby="company-title" className="scroll-mt-24 bg-lalas-soft text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="font-script text-3xl text-duffy-plum sm:text-4xl">el cuidado empieza acá</p>
            <h2 id="company-title" className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
              Calidad que cuida.<br /><span className="text-duffy-plum">Innovación que impulsa.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              Detrás de Duffy, Lalas y Promise está Zanhang: una compañía argentina que crea productos de higiene para acompañarte en cada etapa de la vida.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-foreground/80">
              Desde nuestra planta en Pilar combinamos tecnología japonesa, calidad y compromiso para desarrollar soluciones confiables y accesibles. Crecemos junto a las personas, los comercios y las familias que nos eligen cada día.
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-duffy-plum">
              {[
                { icon: Factory, title: "Tecnología japonesa" },
                { icon: ScanLine, title: "Calidad y trazabilidad" },
                { icon: Truck, title: "Alcance nacional" },
              ].map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-2"><Icon aria-hidden="true" className="size-5 shrink-0" />{title}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] items-start gap-4 sm:gap-5">
            <figure>
              <img src={aerial.url} alt="Vista aérea de la planta industrial de Zanhang en Pilar" className="aspect-[4/5] w-full rounded-[28px] object-cover sm:rounded-[36px]" loading="lazy" />
              <figcaption className="mt-3 text-sm font-semibold text-duffy-plum">Nuestra planta · Pilar</figcaption>
            </figure>
            <div className="pt-8 sm:pt-12">
              <div className="flex justify-center pb-5 sm:pb-8">
                <img src={zanhangLogo.url} alt="Zanhang S.A." className="h-14 w-auto max-w-full object-contain sm:h-16" loading="lazy" />
              </div>
              <img src={facade.url} alt="Fachada de la fábrica Zanhang" className="aspect-[4/5] w-full rounded-[28px] object-cover sm:rounded-[36px]" loading="lazy" />
              <p className="mt-4 font-script text-2xl leading-tight text-duffy-plum sm:text-3xl">Hecho acá.<br />Pensado para vos.</p>
            </div>
          </div>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-[28px] bg-card p-5 text-duffy-plum sm:p-6">
              <dd className="flex min-h-16 flex-wrap content-start items-baseline gap-x-2 font-display">
                <span className="text-4xl font-black">{metric.value}</span><span className="text-base font-bold">{metric.unit}</span>
              </dd>
              <dt className="mt-2 text-sm font-semibold leading-snug">{metric.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex items-start gap-4 border-t border-duffy-plum/20 pt-6">
          <ShieldCheck aria-hidden className="mt-1 size-6 shrink-0 text-duffy-plum" />
          <div>
            <h3 className="font-display text-lg font-bold text-duffy-plum">Calidad y seguridad en cada etapa</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/80">Trabajamos bajo el marco regulatorio de ANMAT para productos higiénicos descartables, con los registros sanitarios correspondientes a nuestro rubro y de acuerdo con la normativa sanitaria vigente.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
