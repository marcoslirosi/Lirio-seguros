// Keep features specific to each catalog line; not every Promise product has the same fastening system.
export const promiseLines = [
  { name: "Pañales anatómicos", features: ["Máxima absorción", "Indicador de humedad", "Cinta hook repegable"] },
  { name: "Pañales con cintura elástica", features: ["Máxima absorción", "Indicador de humedad", "Diseño anatómico", "Ultra confort"] },
] as const;

export const lalasLines = [
  { name: "Diurna", lengthCm: 23, features: ["Con alas", "Cobertura ideal", "Extra suave"] },
  { name: "Diurna & nocturna", lengthCm: 28, features: ["Máxima cobertura", "Ajuste activo", "Múltiples áreas de absorción"] },
] as const;