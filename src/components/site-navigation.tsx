import { useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import logo from "@/assets/zanhang-logo.png.asset.json";

export const navigationItems = [
  { href: "#nosotros", label: "La empresa" },
  { href: "#marcas", label: "Nuestras marcas" },
  { href: "#duffy", label: "Duffy" },
  { href: "#promise", label: "Promise" },
  { href: "#lalas", label: "Lalas" },
  { href: "#contacto", label: "Contacto" },
];
export function SiteNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <div className="bg-duffy-plum px-4 py-2 text-center text-sm font-semibold text-on-brand">Fabricamos en Argentina. Acompañamos cada etapa de tu vida.</div>
      <nav aria-label="Principal" className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="site-container flex min-h-20 items-center justify-between gap-4 py-3">
          <a href="#nosotros" aria-label="Zanhang — Inicio" className="shrink-0 rounded-sm"><img src={logo.url} alt="Zanhang S.A." className="h-11 w-auto sm:h-14" /></a>
          <ul className="hidden items-center gap-5 text-sm font-semibold xl:flex">
            {navigationItems.map(item => <li key={item.href}><a className="inline-flex min-h-11 items-center hover:text-duffy-plum" href={item.href}>{item.label}</a></li>)}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="brand" className="rounded-full"><a href="#donde-comprar">Dónde comprar <ArrowUpRight aria-hidden /></a></Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild><Button variant="ghost" size="icon" className="size-11 xl:hidden" aria-label="Abrir menú"><Menu aria-hidden /></Button></SheetTrigger>
              <SheetContent className="w-[min(90vw,360px)] overflow-y-auto bg-card" aria-describedby="menu-description">
                <SheetTitle className="mt-6 font-display text-2xl">Zanhang</SheetTitle>
                <SheetDescription id="menu-description" className="sr-only">Navegación principal</SheetDescription>
                <ul className="mt-8 divide-y divide-border">
                  {navigationItems.map(item => <li key={item.href}><a href={item.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center justify-between font-semibold">{item.label}<ArrowUpRight aria-hidden className="size-4" /></a></li>)}
                </ul>
                <Button asChild variant="brand" className="mt-6 w-full"><a href="#donde-comprar" onClick={() => setOpen(false)}>Dónde comprar <ArrowUpRight aria-hidden /></a></Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
