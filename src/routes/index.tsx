import { createFileRoute } from "@tanstack/react-router";
import { SiteNavigation, navigationItems } from "@/components/site-navigation";
import { BrandProducts } from "@/components/brand-products";
import { CompanySection } from "@/components/company-section";
import { corporate } from "@/lib/corporate";
import { duffyLines, lalasLines, promiseLines, infantSizes, diaperPresentations } from "@/lib/product-catalog";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check, Mail, Phone, MapPin, Store } from "lucide-react";
import heroEtapaBebeAsset from "@/assets/hero-etapa-bebe.png.asset.json";
import heroEtapaAdultosAsset from "@/assets/hero-etapa-adultos.jpg.asset.json";
import heroEtapaMujeresAsset from "@/assets/hero-etapa-mujeres.jpg.asset.json";
import duffyLogo from "@/assets/duffy-logo.png.asset.json";
import zanhangLogo from "@/assets/zanhang-logo.png.asset.json";
import duffyBrandAsset from "@/assets/duffy-brand.png.asset.json";
import promiseBrandAsset from "@/assets/promise-brand.png.asset.json";
import lalasBrandAsset from "@/assets/lalas-brand-v2.png.asset.json";

const heroEtapaBebe = heroEtapaBebeAsset.url;
const heroEtapaAdultos = heroEtapaAdultosAsset.url;
const heroEtapaMujeres = heroEtapaMujeresAsset.url;
const duffyBrand = duffyBrandAsset.url;
const promiseBrand = promiseBrandAsset.url;
const lalasBrand = lalasBrandAsset.url;

const ML = {
  duffy:
    "https://listado.mercadolibre.com.ar/tienda/duffy/_Container_ESP-CEF1182EF34742269B309C284F2C39C63243800372-Duffy-Cotton",
  cotton:
    "https://listado.mercadolibre.com.ar/tienda/duffy/_Container_ESP-CEF1182EF34742269B309C284F2C39C63243800372-Duffy-Cotton",
  premium:
    "https://listado.mercadolibre.com.ar/tienda/duffy/_Container_ESP-CEF1182EF34742269B309C284F2C39C63243800372-Duffy-Premium",
  junior:
    "https://listado.mercadolibre.com.ar/tienda/duffy/_Container_ESP-CEF1182EF34742269B309C284F2C39C63243800372-Junior",
  toallitas:
    "https://listado.mercadolibre.com.ar/tienda/duffy/_Container_ESP-CEF1182EF34742269B309C284F2C39C63243800372-Toallitas-H%C3%BAmedas",
  promise: "https://listado.mercadolibre.com.ar/panales-adultos-promise",
  lalas: "https://listado.mercadolibre.com.ar/toallas-femeninas-lalas",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zanhang — Higiene descartable: Duffy, Promise y Lalas" },
      {
        name: "description",
        content:
          "Zanhang fabrica pañales para bebés (Duffy) y adultos (Promise) e higiene femenina (Lalas) en Argentina. Comprá en Mercado Libre.",
      },
      { property: "og:title", content: "Zanhang — Duffy, Promise y Lalas" },
      {
        property: "og:description",
        content:
          "Desarrollamos y fabricamos productos de higiene descartables para cada etapa de la vida. Duffy, Promise y Lalas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: heroEtapaBebe },
      { name: "twitter:image", content: heroEtapaBebe },
    ],
  }),
  component: Index,
});

const brands = [
  { name: "Duffy", logo: duffyBrand, category: "Bebés", description: "Pañales infantiles diseñados para brindar suavidad, protección y confort, más toallitas húmedas para la higiene diaria.", href: "#duffy", tone: "bg-duffy-yellow-soft", accent: "border-duffy-orange" },
  { name: "Promise", logo: promiseBrand, category: "Línea de incontinencia", description: "Pañales para adultos que ofrecen seguridad, comodidad y bienestar. Conocé las líneas Confort y Premium.", href: "#promise", tone: "bg-promise-soft", accent: "border-promise" },
  { name: "Lalas", logo: lalasBrand, category: "Femenino", description: "Toallas femeninas que combinan protección, suavidad y libertad. Opciones diurnas y diurnas & nocturnas.", href: "#lalas", tone: "bg-lalas-soft", accent: "border-lalas" },
];

function DiaperDetails({ purchaseKey }: { purchaseKey: "cotton" | "premium" }) {
  return (
    <details className="mt-4 border-t border-border pt-3">
      <summary className="min-h-11 text-[15px] font-semibold text-duffy-plum">Ver talles y presentaciones</summary>
      <table className="w-full text-left text-sm">
        <caption className="mb-3 text-left font-semibold">Unidades por paquete según talle</caption>
        <thead><tr><th scope="col" className="pb-2">Talle / peso</th>{diaperPresentations[purchaseKey].map(pack => <th key={pack.format} scope="col" className="px-1 pb-2 text-center text-xs">{pack.format}</th>)}</tr></thead>
        <tbody>{infantSizes.map((row, index) => <tr key={row.size} className="border-t border-border"><th scope="row" className="py-2 font-normal"><span className="font-bold">{row.size}</span><span className="block text-xs">{row.weight}</span></th>{diaperPresentations[purchaseKey].map(pack => <td key={pack.format} className="text-center">{pack.quantities[index] ?? "—"}</td>)}</tr>)}</tbody>
      </table>
    </details>
  );
}

function Index() {
  return (
    <div className="site-content min-h-screen bg-background font-sans text-foreground antialiased">
      <SiteNavigation />
      <main id="contenido" tabIndex={-1}>
        <CompanySection />
        <section aria-labelledby="life-title" className="section-space bg-card">
          <div className="site-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div><p className="section-kicker">Cuidamos lo que más</p><h2 id="life-title" className="section-title max-w-2xl">Te acompañamos en cada etapa de tu vida.</h2></div>
              <p className="max-w-sm text-muted-foreground">Tres marcas. Un portafolio integral de productos de higiene y cuidado.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              {[
                { image: heroEtapaBebe, alt: "Bebé jugando", brand: "Duffy", category: "Bebés", href: "#duffy" },
                { image: heroEtapaMujeres, alt: "Mujeres riendo juntas", brand: "Lalas", category: "Femenino", href: "#lalas" },
                { image: heroEtapaAdultos, alt: "Pareja mayor sonriendo", brand: "Promise", category: "Incontinencia", href: "#promise" },
              ].map(stage => <a key={stage.brand} href={stage.href} className="group min-w-0 rounded-2xl"><img src={stage.image} alt={stage.alt} loading="lazy" className="aspect-[3/4] max-h-80 w-full rounded-2xl object-cover transition-transform duration-300 motion-safe:group-hover:-translate-y-1" /><p className="mt-3 font-display text-lg font-bold sm:text-2xl">{stage.brand}</p><p className="text-sm text-muted-foreground">{stage.category}</p></a>)}
            </div>
          </div>
        </section>

        <section id="marcas" aria-labelledby="brands-title" className="section-space">
          <div className="site-container">
            <p className="section-kicker">Nuestras marcas</p>
            <h2 id="brands-title" className="section-title">Distintas necesidades. El mismo compromiso.</h2>
            <div id="etapas" className="mt-8 grid gap-5 md:grid-cols-3">
              {brands.map(brand => <article key={brand.name} className={`flex flex-col rounded-2xl border-t-4 p-6 ${brand.tone} ${brand.accent}`}>
                <img src={brand.logo} alt={brand.name} className="h-20 w-full object-contain object-left" loading="lazy" />
                <h3 className="mt-5 font-display text-xl font-bold">{brand.category}</h3>
                <p className="mt-3 flex-1">{brand.description}</p>
                <Button asChild variant="outline" className="mt-6 min-h-11 self-start rounded-full border-foreground/20 bg-card font-semibold"><a href={brand.href}>Conocé las líneas <ArrowUpRight aria-hidden /></a></Button>
              </article>)}
            </div>
          </div>
        </section>

        <section id="duffy" aria-labelledby="duffy-title" className="section-space bg-duffy-yellow-soft">
          <div className="site-container">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div><img src={duffyLogo.url} alt="Duffy" className="mb-4 h-16 w-auto" loading="lazy" /><h2 id="duffy-title" className="section-title">Pañales infantiles y toallitas húmedas</h2><p className="mt-3 max-w-2xl text-muted-foreground">Conocé las características, talles y presentaciones de cada línea.</p></div>
              <a href="#marcas" className="inline-flex min-h-11 items-center text-sm font-semibold text-duffy-plum underline underline-offset-4">Todas las marcas</a>
            </div>
            <div className="mt-8 grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {duffyLines.map(product => <article key={product.name} className={`flex flex-col overflow-hidden rounded-2xl border-t-4 bg-card ${product.accent}`}>
                <div className={`px-5 pt-5 ${product.tone}`}>
                  <h3 className="min-h-14 font-display text-2xl font-bold leading-tight">{product.name}</h3>
                  <img src={product.image} alt={product.alt} width={1200} height={900} loading="lazy" className="h-44 w-full object-contain" />
                </div>
                <div className="p-5">
                  <p className="min-h-20 text-[15px] leading-relaxed">{product.description}</p>
                  <ul className="mt-3 min-h-36 space-y-2">{product.features.map(feature => <li key={feature} className="flex items-start gap-2 text-[15px] leading-relaxed"><Check aria-hidden className={`mt-1 size-4 shrink-0 ${product.iconTone}`} /><span>{feature}</span></li>)}</ul>
                  {(product.purchaseKey === "cotton" || product.purchaseKey === "premium") ? <DiaperDetails purchaseKey={product.purchaseKey} /> : <details className="mt-4 border-t border-border pt-3"><summary className="min-h-11 text-[15px] font-semibold text-duffy-plum">Ver presentaciones</summary><p className="text-sm font-semibold">{product.sizes.join(" · ")}</p><p className="mt-2 text-sm">{product.format}</p>{product.purchaseKey === "toallitas" && <p className="mt-3 text-sm leading-relaxed">Flip top: tapa plástica con sistema de frescura protegida. Tapa flexible: liviana y fácil de llevar.</p>}</details>}
                  <Button asChild variant="brand" className="mt-4 w-full rounded-full"><a href={ML[product.purchaseKey]} target="_blank" rel="noopener noreferrer" aria-label={`Comprar ${product.name} en Mercado Libre`}>Comprar <ArrowUpRight aria-hidden /></a></Button>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <BrandProducts id="promise" logo={promiseBrand} title="Pañales para adultos" description="Seguridad, comodidad y bienestar. Dos líneas con características propias para el cuidado de adultos." lines={promiseLines} href={ML.promise} tone="bg-promise-soft" accent="text-promise" />
        <BrandProducts id="lalas" logo={lalasBrand} title="Toallas femeninas" description="Protección, suavidad y libertad para cada momento. Conocé las diferencias entre nuestras líneas diurnas y diurnas & nocturnas." lines={lalasLines} href={ML.lalas} tone="bg-lalas-soft" accent="text-lalas" />

        <section id="donde-comprar" aria-labelledby="buy-title" className="section-space bg-card">
          <div className="site-container">
            <p className="section-kicker">Cerca tuyo</p><h2 id="buy-title" className="section-title">Dónde encontrar nuestros productos</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div><Store aria-hidden className="mb-4 size-7 text-duffy-plum" /><h3 className="font-display text-2xl font-bold">Tiendas y supermercados</h3><ul className="mt-5 divide-y divide-border">{["Carrefour", "Makro", "Principales pañaleras del país", "Supermercados"].map(retailer => <li key={retailer} className="py-3 font-semibold">{retailer}</li>)}</ul></div>
              <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"><h3 className="font-display text-2xl font-bold">Mercado Libre</h3><div className="mt-5 divide-y divide-border">{[{ brand: "Duffy", href: ML.duffy, official: true }, { brand: "Promise", href: ML.promise, official: false }, { brand: "Lalas", href: ML.lalas, official: false }].map(item => <Button key={item.brand} asChild variant="ghost" className="flex h-auto min-h-14 w-full justify-between rounded-none px-0 text-base"><a href={item.href} target="_blank" rel="noopener noreferrer">{item.official ? `Comprar ${item.brand}` : `Buscar ${item.brand}`}<ArrowUpRight aria-hidden /></a></Button>)}</div></div>
            </div>
          </div>
        </section>

        <section id="contacto" aria-labelledby="contact-title" className="section-space bg-duffy-plum text-on-brand">
          <div className="site-container grid items-center gap-8 lg:grid-cols-2">
            <div><p className="mb-3 font-semibold">Distribuidores y comercios</p><h2 id="contact-title" className="section-title">¿Querés vender nuestros productos?</h2><p className="mt-4 max-w-lg">Contactanos para conocer nuestras líneas Duffy, Promise y Lalas y conversar sobre oportunidades comerciales.</p></div>
            <address className="min-w-0 not-italic lg:pl-8">
              <Button asChild variant="outline" className="h-auto min-h-12 rounded-full bg-card px-6 py-3 text-duffy-plum"><a href={`mailto:${corporate.contactEmail}?subject=Quiero%20vender%20productos%20Zanhang`}>Contactanos <ArrowUpRight aria-hidden /></a></Button>
              <a href={`mailto:${corporate.contactEmail}`} className="mt-5 flex min-h-11 items-center gap-3 text-on-brand underline underline-offset-4"><Mail aria-hidden className="size-5 shrink-0" /><span className="break-all">{corporate.contactEmail}</span></a>
              <a href={corporate.contactPhoneHref} className="mt-2 flex min-h-11 items-center gap-3 text-on-brand underline underline-offset-4"><Phone aria-hidden className="size-5 shrink-0" />{corporate.contactPhone}</a>
            </address>
          </div>
        </section>

        <section id="fabrica" aria-labelledby="factory-title" className="section-space bg-card">
          <div className="site-container grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div><MapPin aria-hidden className="mb-4 size-7 text-duffy-plum" /><p className="section-kicker">Pilar · Buenos Aires</p><h2 id="factory-title" className="section-title">Nuestra fábrica</h2><p className="mt-4">Producción local y distribución nacional.</p><address className="mt-5 text-lg font-semibold not-italic">Av. Dr. Arturo Frondizi 2088<br />Fátima, Provincia de Buenos Aires</address><Button asChild variant="brand" className="mt-6 rounded-full"><a href="https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Arturo+Frondizi+2088,+Fatima,+Provincia+de+Buenos+Aires" target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowUpRight aria-hidden /></a></Button></div>
            <iframe title="Mapa de la fábrica de Zanhang en Fátima, Provincia de Buenos Aires" src="https://www.google.com/maps?q=Av.%20Dr.%20Arturo%20Frondizi%202088%2C%20Fatima%2C%20Provincia%20de%20Buenos%20Aires&output=embed" className="h-80 w-full rounded-2xl border border-border sm:h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </section>
      </main>
      <footer className="bg-primary py-10 text-on-brand">
        <div className="site-container">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]"><div><p className="font-display text-3xl font-bold">Zanhang</p><p className="mt-3 max-w-sm">Calidad que cuida. Innovación que impulsa.</p><p className="mt-2 text-sm">Duffy, Promise y Lalas son marcas registradas de Zanhang S.A.</p></div><nav aria-label="Navegación al pie"><ul className="grid grid-cols-2 gap-x-6">{navigationItems.map(item => <li key={item.href}><a href={item.href} className="inline-flex min-h-11 items-center text-sm hover:underline">{item.label}</a></li>)}</ul></nav></div>
          <address className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-on-brand/25 pt-6 not-italic"><a href={`mailto:${corporate.contactEmail}`} className="inline-flex min-h-11 items-center gap-2 break-all text-sm"><Mail aria-hidden className="size-4 shrink-0" />{corporate.contactEmail}</a><a href={corporate.contactPhoneHref} className="inline-flex min-h-11 items-center gap-2 text-sm"><Phone aria-hidden className="size-4 shrink-0" />{corporate.contactPhone}</a></address>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm"><p>Razón social: {corporate.legalName}</p><p>CUIT: {corporate.taxId}</p></div><p className="mt-5 text-sm">© {new Date().getFullYear()} Zanhang S.A. — Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
