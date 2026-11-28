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
    description: "Suavidad y cuidado para cada día.",
    features: ["Toque suave", "Cintura elástica", "Máxima absorción"],
    sizes: ["P", "M", "G", "XG", "XXG"],
    format: "Megapack · Hiperpack · Mega Ahorro", detail: "Unidades según talle y formato",
    tone: "bg-promise-soft", accent: "border-promise", iconTone: "text-promise",
  },
  {
    name: "Línea Premium Cotton", image: premiumPack.url,
    alt: "Paquete de pañales Duffy Premium Cotton", purchaseKey: "premium",
    description: "Frescura y ultra confort para tu bebé.",
    features: ["Caminos de aire", "Toque suave", "Ultra confort"],
    sizes: ["P", "M", "G", "XG", "XXG"],
    format: "40 · 40 · 36 · 32 · 30 unidades", detail: "Por paquete, de P a XXG",
    tone: "bg-lalas-soft", accent: "border-duffy-plum", iconTone: "text-duffy-plum",
  },
  {
    name: "Línea Junior", image: juniorPack.url,
    alt: "Paquete de pañales Duffy Junior XXXG", purchaseKey: "junior",
    description: "Protección que sigue a los más grandes.",
    features: ["Oreja elástica", "Caminos de aire", "Máxima absorción"],
    sizes: ["XXXG", "+18 kg"],
    format: "Hiperpack x30 · Mega Ahorro x50", detail: "Dos formatos para acompañar su ritmo",
    tone: "bg-duffy-orange-soft", accent: "border-duffy-orange", iconTone: "text-foreground",
  },
  {
    name: "Nuestras toallitas húmedas", image: wipesPack.url,
    alt: "Paquete de toallitas húmedas Duffy con tapa plástica", purchaseKey: "toallitas",
    description: "Limpieza y cuidado para grandes y chicos.",
    features: ["Sin alcohol, colorantes ni parabenos", "Hidrata y cuida la piel"],
    formats: ["Tapa flexible", "Flip top"],
    sizes: ["48 unidades", "20 × 15 cm"],
    format: "Tapa flexible · Flip top", detail: "Dos formatos para cada momento",
    tone: "bg-duffy-care-soft", accent: "border-duffy-care", iconTone: "text-duffy-care",
  },
] as const;

export const promiseLines = [
  { name: "Promise Confort", image: promiseConfortPack.url, alt: "Paquete azul de pañales anatómicos Promise Confort", features: ["Máxima absorción", "Indicador de humedad", "Cinta hook repegable"] },
  { name: "Promise Premium", image: promisePremiumPack.url, alt: "Paquete bordó de pañales Promise Premium con cintura elástica", features: ["Máxima absorción", "Indicador de humedad", "Diseño anatómico", "Ultra confort"] },
] as const;

export const lalasLines = [
  { name: "Diurna", image: lalasDiurnaPack.url, alt: "Paquete Lalas Balance Protect de toallas femeninas diurnas", lengthCm: 23, features: ["Con alas", "Cobertura ideal", "Extra suave"] },
  { name: "Diurna & nocturna", image: lalasNocturnaPack.url, alt: "Paquete fucsia Lalas Intense Protect Máx de toallas femeninas diurnas y nocturnas", lengthCm: 28, features: ["Máxima cobertura", "Ajuste activo", "Múltiples áreas de absorción"] },
] as const;