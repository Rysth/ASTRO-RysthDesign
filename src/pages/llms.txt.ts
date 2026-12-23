// /llms.txt: un resumen del sitio en texto plano para los buscadores con IA
// (ChatGPT, Claude, Perplexity, Gemini). Sale de los mismos datos que las
// páginas, así los precios no se desactualizan.
import type { APIRoute } from "astro";
import { vigencias, precio } from "@/data/firmas.ts";
import { planes, aMedida } from "@/data/planes.ts";
import { guias, urlGuia, categorias, type CategoriaGuia } from "@/lib/guias.ts";
import { WHATSAPP_NUMBER, CITY } from "@/data/site.ts";

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).toString();
  const microerp = planes.find((plan) => plan.slug === "microerp");
  const claves = Object.keys(categorias) as CategoriaGuia[];
  const lineasGuias = claves
    .map((clave) => {
      const lista = guias
        .filter((guia) => guia.categoria === clave)
        .map((guia) => `- [${guia.titulo}](${abs(urlGuia(guia.slug))}): ${guia.descripcion}`)
        .join("\n");
      return `### ${categorias[clave].nombre}\n${lista}`;
    })
    .join("\n\n");
  const mensualidad = microerp ? ` Mensualidad: $${microerp.mensual} (USD).` : "";
  const precios = vigencias.map((v) => `${v.nombre} ${precio(v.precio)}`).join(" · ");

  const texto = [
    "# RysthDesign",
    "",
    `> RysthDesign es un negocio de ${CITY} (Ecuador) que hace MicroERP, un sistema web de pedidos, cobros e inventario para negocios que venden por redes sociales, WhatsApp o en su local; vende firma electrónica en archivo .p12 para todo Ecuador; y desarrolla sistemas web a medida.`,
    "",
    `Contacto: WhatsApp +${WHATSAPP_NUMBER} · ${abs("/")}`,
    "",
    "## MicroERP",
    "",
    `- [MicroERP](${abs("/microerp/")}): sistema para negocios de Ecuador que venden por Instagram, Facebook, TikTok, WhatsApp o en su local. El negocio registra cada pedido y envía al cliente un enlace donde ve su pedido, las cuentas bancarias y sube su comprobante de transferencia; el sistema muestra quién debe y qué falta entregar, y baja el stock al entregar. Inventario por talla, color o código. Hasta 5 usuarios. Funciona en computadora y celular; necesita internet.${mensualidad}`,
    "- Demo gratis con una tienda de ejemplo: https://demo.rysthdesign.com (usuario demo@rysthdesign.com, clave MicroERP2026; se reinicia cada día).",
    "- MicroERP no envía mensajes de WhatsApp por su cuenta: el negocio comparte el enlace del pedido con un toque. La facturación electrónica del SRI aún no está disponible (próximamente).",
    "",
    "## MicroTours",
    "",
    `- [MicroTours](${abs("/microtours/")}): sistema web para agencias y operadoras de Ecuador que venden full days y tours en grupo. Controla los cupos de cada salida sin sobreventa, reservas de grupos o familias con abonos y saldo, un enlace donde el cliente ve su viaje y sube su comprobante, y la lista de pasajeros del guía por punto de encuentro. Cada agencia tiene su propia cuenta en tours.rysthdesign.com. 14 días gratis, luego $19.99 al mes más IVA con 5 usuarios ($2.99 por usuario extra); sin instalación ni permanencia.`,
    "",
    "## Firma electrónica",
    "",
    `- [Firma electrónica](${abs("/firma-electronica/")}): firma electrónica para persona natural en archivo .p12, con validación de identidad por biometría desde el celular, sin ir a una oficina. Sirve para facturar en el SRI (emitida con RUC) y para firmar documentos. Atención en todo Ecuador.`,
    `- Precios finales, sin IVA aparte: ${precios}.`,
    "",
    "## Desarrollo web",
    "",
    `- [Desarrollo web y sistemas a medida en Guayaquil](${abs("/desarrollo-web-guayaquil/")}): sistemas web a medida (paneles de administración, pagos en línea, integraciones) desde USD ${aMedida.desde}, con propuesta por escrito.`,
    "",
    "## Guías",
    "",
    lineasGuias,
    "",
  ].join("\n");

  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
