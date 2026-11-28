// Keep features specific to each catalog line; not every Promise product has the same fastening system.
import promiseConfortPack from "@/assets/promise-confort-pack.webp.asset.json";
import promisePremiumPack from "@/assets/promise-premium-pack.webp.asset.json";
import lalasDiurnaPack from "@/assets/lalas-diurna-pack.webp.asset.json";
import lalasNocturnaPack from "@/assets/lalas-nocturna-pack.webp.asset.json";
import cottonPack from "@/assets/duffy-cotton-pack.png.asset.json";
import premiumPack from "@/assets/duffy-premium-pack.png.asset.json";
import juniorPack from "@/assets/duffy-junior-pack.png.asset.json";
import wipesPack from "@/assets/duffy-wipes-plastic.png.asset.json";

export const duffyLines = [
  {
    name: "Línea Cotton", image: cottonPack.url,
    alt: "Paquete de pañales Duffy Cotton", purchaseKey: "cotton",
    description: "Suavidad y cuidado para tu bebé.",
    features: ["Toque suave", "Cintura elástica", "Máxima absorción"],
    sizes: ["P", "M", "G", "XG", "XXG"],
    format: "Megapack · Hiperpack · Mega Ahorro", detail: "Unidades según talle y formato",
    tone: "bg-promise-soft", accent: "border-promise", iconTone: "text-promise",
  },
  {
    name: "Línea Premium Cotton", image: premiumPack.url,
    alt: "Paquete de pañales Duffy Premium Cotton", purchaseKey: "premium",
    description: "Máxima protección, suavidad y confort para los más pequeños.",
    features: ["Caminos de aire", "Toque suave", "Ultra confort"],
    sizes: ["P", "M", "G", "XG", "XXG"],
    format: "40 · 40 · 36 · 32 · 30 unidades", detail: "Por paquete, de P a XXG",
    tone: "bg-lalas-soft", accent: "border-duffy-plum", iconTone: "text-duffy-plum",
  },
  {
    name: "Línea Junior", image: juniorPack.url,
    alt: "Paquete de pañales Duffy Junior XXXG", purchaseKey: "junior",
    description: "Máxima protección para los más grandes.",
    features: ["Oreja elástica", "Caminos de aire", "Barreras detiene todo", "Toque suave", "Máxima absorción"],
    sizes: ["XXXG", "+18 kg"],
    format: "Hiperpack x30 · Mega Ahorro x50", detail: "Dos formatos para acompañar su ritmo",
    tone: "bg-duffy-orange-soft", accent: "border-duffy-orange", iconTone: "text-foreground",
  },
  {
    name: "Nuestras toallitas húmedas", image: wipesPack.url,
    alt: "Paquete de toallitas húmedas Duffy con tapa plástica", purchaseKey: "toallitas",
    description: "Limpieza, protección y cuidado para grandes y chicos.",
    features: ["Sin alcohol, colorantes ni parabenos", "Hidrata y cuida la piel"],
    formats: ["Tapa flexible", "Flip top"],
    sizes: ["48 unidades", "20 × 15 cm"],
    format: "Tapa flexible · Flip top", detail: "Dos formatos para cada momento",
    tone: "bg-duffy-care-soft", accent: "border-duffy-care", iconTone: "text-duffy-care",
  },
] as const;

export const promiseLines = [
  { name: "Promise Confort", image: promiseConfortPack.url, alt: "Paquete azul de pañales anatómicos Promise Confort", features: ["Diseño anatómico", "Máxima absorción", "Indicador de humedad", "Cinta hook repegable"] },
  { name: "Promise Premium", image: promisePremiumPack.url, alt: "Paquete bordó de pañales Promise Premium con cintura elástica", features: ["Máxima absorción", "Indicador de humedad", "Diseño anatómico", "Cintura elástica", "Ultra confort"] },
] as const;

export const lalasLines = [
  { id: "balance", name: "Balance Protect", period: "Diurna", image: lalasDiurnaPack.url, alt: "Paquete Lalas Balance Protect de toallas femeninas diurnas", lengthCm: 23, features: ["Con alas", "Cobertura ideal", "Extra suave"] },
  { id: "intense", name: "Intense Protect Max", period: "Diurna & nocturna", image: lalasNocturnaPack.url, alt: "Paquete fucsia Lalas Intense Protect Máx de toallas femeninas diurnas y nocturnas", lengthCm: 28, features: ["Máxima cobertura", "Ajuste activo", "Múltiples áreas de absorción"] },
] as const;
// Numeric specifications transcribed from catalog pages 12, 14 and 16.
export const infantSizes = [
  { size: "P", weight: "Hasta 6 kg" },
  { size: "M", weight: "5 a 9,5 kg" },
  { size: "G", weight: "8,5 a 12 kg" },
  { size: "XG", weight: "11 a 14 kg" },
  { size: "XXG", weight: "+13 kg" },
] as const;
export const diaperPresentations = {
  cotton: [
    { format: "Megapack", quantities: [24, 24, 20, 18, 17] },
    { format: "Hiperpack", quantities: [40, 36, 32, 28, 26] },
    { format: "Mega Ahorro", quantities: [null, 52, 48, 44, 42] },
  ],
  premium: [{ format: "Paquete", quantities: [40, 40, 36, 32, 30] }],
} as const;
