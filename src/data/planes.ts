import type { ImageMetadata } from "astro";
import microtours from "@/assets/images/trabajos/microtours.webp";
import microerpProductos from "@/assets/images/trabajos/microerp-productos.png";

export interface Complemento {
  nombre: string;
  precio: string;
}

// Nivel de un plan por suscripción (sin instalación).
export interface Nivel {
  nombre: string;
  mensual: number;
  anual: number;
  incluye: string[];
}

export interface Plan {
  slug: string;
  nombre: string;
  categoria: string;
  captura?: ImageMetadata;
  // Oculto: no se muestra en la web (precios, schema), pero se conserva.
  oculto?: boolean;
  capturaAlt: string;
  // Página propia con el detalle del sistema (landing).
  landing?: string;
  // Mensaje de WhatsApp del botón principal («Pedir una demo» o «Empezar mi prueba gratis»).
  mensaje: string;
  // 0 = sin instalación (suscripción con `niveles`).
  setup: number;
  // Mensualidad más baja (en suscripción, la del primer nivel).
  mensual: number;
  // Pago por un año completo (12 meses por el precio de 10), con la implementación incluida.
  anual?: number;
  // Días de prueba gratis (solo suscripción).
  prueba?: number;
  niveles?: Nivel[];
  // Escalón de precio: se respeta hacia atrás para quien ya entró.
  nota: string;
  paraQuien: string;
  incluye: string[];
  complementos: Complemento[];
}

const todos: Plan[] = [
  {
    slug: "microerp",
    nombre: "MicroERP",
    categoria: "Pedidos, cobros e inventario",
    captura: microerpProductos,
    capturaAlt: "Productos de una tienda de prueba en MicroERP, con foto, referencia, precio, costo y unidades en bodega",
    landing: "/microerp",
    mensaje: "Hola, vi MicroERP en su web y quiero más información para mi negocio.",
    setup: 99,
    mensual: 14.99,
    anual: 149.9,
    // Quitar al terminar diciembre: el precio de lanzamiento solo es de este mes.
    nota: "Diciembre: $75 con el primer mes incluido",
    paraQuien:
      "Para negocios que venden por Instagram, Facebook, TikTok, WhatsApp o en su local, y envían a domicilio. Registra cada pedido, sabe quién le debe y qué falta entregar, y el stock baja solo al entregar.",
    incluye: [
      "Pedidos de redes, WhatsApp y local en un solo lugar",
      "Enlace del pedido: su cliente ve su saldo y sube el comprobante",
      "Quién le debe y qué falta cobrar o entregar",
      "Stock por talla, color o código, con foto",
      "Compras al proveedor y pagos por abonos",
      "Hasta 5 usuarios, cada uno con su rol",
      "Sus productos cargados: hasta 1000 desde la plantilla de Excel",
      "Le enseñamos a usarlo y soporte si algo falla",
    ],
    complementos: [
      { nombre: "Facturación electrónica SRI (hasta 500 al mes)", precio: "+$6.99/mes · próximamente" },
      { nombre: "Tienda en línea", precio: "+$9.99/mes · próximamente" },
      { nombre: "Productos escritos por nosotros, sin plantilla (100 incluidos)", precio: "+$20 por cada 100" },
      { nombre: "Ajustes a su negocio: campos, reportes o pantallas propias", precio: "se cotiza aparte" },
    ],
  },
  {
    slug: "microtours",
    nombre: "MicroTours",
    // Oculto desde el 5 dic 2026: por ahora solo se vende MicroERP.
    oculto: true,
    categoria: "Sistema de reservas",
    captura: microtours,
    capturaAlt: "Web de reservas de MicroTours para una agencia de tours",
    mensaje: "Hola, me interesa MicroTours para mi agencia. ¿Me muestras una demo?",
    setup: 300,
    mensual: 25,
    nota: "Lanzamiento · primeros 2 clientes",
    paraQuien:
      "Para agencias de viajes y operadoras turísticas que venden excursiones con cupos limitados. Vende asientos por salida desde tu web y desde WhatsApp, sin sobreventa.",
    incluye: [
      "Web de reservas para tu agencia, sin que el cliente cree cuenta",
      "Cupos por salida, cero sobreventa",
      "Ticket en PDF con QR que el guía valida desde el celular",
      "Abonos parciales, comprobantes y cobro de saldo al abordar",
      "Manifiesto de pasajeros listo para imprimir",
      "Roles para dueño, vendedor y guía",
      "Reportes de ventas por vendedor y por fechas",
    ],
    complementos: [
      { nombre: "Pago con tarjeta (Payphone)", precio: "+$50 · $10/mes" },
      { nombre: "Facturación electrónica SRI", precio: "desde $15/mes" },
    ],
  },
];

// $14.99, $149.90 o $99: con centavos solo si los tiene.
export const precio = (valor: number) => `$${Number.isInteger(valor) ? valor : valor.toFixed(2)}`;

// Lo que se muestra en la web.
export const planes: Plan[] = todos.filter((plan) => !plan.oculto);

export const aMedida = {
  nombre: "Sistema Web a Medida",
  desde: 500,
  descripcion:
    "Lógica propia, paneles de administración, pagos o integraciones con otros sistemas.",
};
