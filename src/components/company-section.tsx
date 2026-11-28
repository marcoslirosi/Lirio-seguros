import { Factory, ShieldCheck, Truck, ArrowUpRight } from "lucide-react";
import { corporate } from "@/lib/corporate";
import { Button } from "@/components/ui/button";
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
    <section id="nosotros" aria-labelledby="company-title" className="bg-lalas-soft py-10 lg:py-12">
      <div className="site-container">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div>
            <p className="section-kicker">El cuidado empieza acá</p>
            <h1 id="company-title" className="font-display text-5xl font-extrabold leading-tight">Zanhang</h1>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight">Calidad que cuida.<br /><span className="text-duffy-plum">Innovación que impulsa.</span></h2>
            <p className="mt-5 max-w-xl">Desarrollamos y fabricamos productos de higiene descartables: pañales para bebés y adultos, toallas femeninas y toallitas húmedas, pensados para acompañar a las personas en diferentes etapas de la vida.</p>
            <p className="mt-4 max-w-xl text-muted-foreground">Producimos localmente en Pilar, Buenos Aires, con tecnología japonesa y procesos automatizados y controlados. Calidad, trazabilidad y continuidad de abastecimiento para nuestras tres marcas.</p>
            <Button asChild variant="brand" className="mt-6 rounded-full"><a href="#marcas">Conocé Duffy, Promise y Lalas <ArrowUpRight aria-hidden /></a></Button>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] items-center gap-4">
            <figure><img src={aerial.url} alt="Vista aérea de la planta industrial Zanhang en Pilar" className="aspect-[4/5] w-full rounded-2xl object-cover" fetchPriority="high" /><figcaption className="mt-2 text-sm font-semibold text-duffy-plum">Nuestra planta · Pilar</figcaption></figure>
            <figure><img src={facade.url} alt="Fachada de la fábrica Zanhang" className="aspect-[4/5] w-full rounded-2xl object-cover" /><figcaption className="mt-2 text-sm text-muted-foreground">Producción local. Cobertura nacional.</figcaption></figure>
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-duffy-plum/20 pt-6 lg:grid-cols-4">
          {metrics.map(metric => <div key={metric.label}><dt className="text-sm font-semibold">{metric.label}</dt><dd className="mt-1 flex flex-wrap items-baseline gap-2 text-duffy-plum"><span className="font-display text-3xl font-extrabold">{metric.value}</span><span className="font-semibold">{metric.unit}</span></dd></div>)}
        </dl>
        <details className="mt-6 border-t border-duffy-plum/20 pt-4">
          <summary className="min-h-11 font-semibold text-duffy-plum">Calidad, seguridad y cumplimiento</summary>
          <div className="grid gap-6 pb-4 md:grid-cols-3">
            <div><Factory aria-hidden className="mb-2 size-6 text-duffy-plum" /><h3 className="font-bold">Procesos controlados</h3><p className="mt-2 text-sm leading-relaxed">Verificamos materias primas y producto terminado en laboratorio y en línea, con evaluación permanente de nuestros procesos.</p></div>
            <div><ShieldCheck aria-hidden className="mb-2 size-6 text-duffy-plum" /><h3 className="font-bold">Marco regulatorio ANMAT</h3><p className="mt-2 text-sm leading-relaxed">Trabajamos bajo el marco regulatorio de ANMAT para productos higiénicos descartables, con los registros sanitarios correspondientes a nuestro rubro y de acuerdo con la normativa sanitaria vigente.</p></div>
            <div><Truck aria-hidden className="mb-2 size-6 text-duffy-plum" /><h3 className="font-bold">Distribución nacional</h3><p className="mt-2 text-sm leading-relaxed">Depósitos organizados y preparados para una logística eficiente, con conservación y despacho para que los productos lleguen en perfectas condiciones.</p></div>
          </div>
        </details>
      </div>
    </section>
  );
}
