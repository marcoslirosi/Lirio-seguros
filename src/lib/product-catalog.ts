// Keep features specific to each catalog line; not every Promise product has the same fastening system.
import promiseConfortPack from "@/assets/promise-confort-pack.webp.asset.json";
import promisePremiumPack from "@/assets/promise-premium-pack.webp.asset.json";
import lalasDiurnaPack from "@/assets/lalas-diurna-pack.webp.asset.json";
import lalasNocturnaPack from "@/assets/lalas-nocturna-pack.webp.asset.json";

export const promiseLines = [
  { name: "Promise Confort", image: promiseConfortPack.url, alt: "Paquete azul de pañales anatómicos Promise Confort", features: ["Máxima absorción", "Indicador de humedad", "Cinta hook repegable"] },
  { name: "Promise Premium", image: promisePremiumPack.url, alt: "Paquete bordó de pañales Promise Premium con cintura elástica", features: ["Máxima absorción", "Indicador de humedad", "Diseño anatómico", "Ultra confort"] },
] as const;

export const lalasLines = [
  { name: "Diurna", image: lalasDiurnaPack.url, alt: "Paquete Lalas Balance Protect de toallas femeninas diurnas", lengthCm: 23, features: ["Con alas", "Cobertura ideal", "Extra suave"] },
  { name: "Diurna & nocturna", image: lalasNocturnaPack.url, alt: "Paquete fucsia Lalas Intense Protect Máx de toallas femeninas diurnas y nocturnas", lengthCm: 28, features: ["Máxima cobertura", "Ajuste activo", "Múltiples áreas de absorción"] },
] as const;