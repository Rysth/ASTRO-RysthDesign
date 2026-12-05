// Firma electrónica (archivo .p12) para persona natural, emitida por
// FirmaSegura (RysthDesign es distribuidor). Precios finales: RIMPE Negocio
// Popular, sin IVA aparte. Mismos valores que el PDF «Precios Firma Electronica».
export interface Vigencia {
  slug: string;
  nombre: string;
  precio: number;
  detalle?: string;
  destacada?: boolean;
}

export const vigencias: Vigencia[] = [
  { slug: "7-dias", nombre: "7 días", precio: 8.5, detalle: "Para un trámite puntual" },
  { slug: "30-dias", nombre: "30 días", precio: 10.5, detalle: "Para un mes de trámites" },
  { slug: "1-ano", nombre: "1 año", precio: 18.5, detalle: "Para facturar y firmar todo el año", destacada: true },
  { slug: "2-anos", nombre: "2 años", precio: 28.5, detalle: "Te olvidas de renovar" },
  { slug: "3-anos", nombre: "3 años", precio: 38.5 },
  { slug: "4-anos", nombre: "4 años", precio: 46.5 },
  { slug: "5-anos", nombre: "5 años", precio: 52.5, detalle: "El menor precio por año" },
];

export const desdeFirma = Math.min(...vigencias.map((v) => v.precio));

export const precio = (n: number) => `$${n.toFixed(2)}`;

export const mensajeFirma = "Hola, vi en su web la firma electrónica y quiero sacar la mía.";
