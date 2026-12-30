import type { ImageMetadata } from "astro";
import microtoursPanel from "@/assets/images/trabajos/microtours-panel.png";
import microerpProductos from "@/assets/images/trabajos/microerp-productos.png";

export interface Complemento {
  nombre: string;
  precio: string;
}

// Nivel de un plan por suscripción (sin instalación).
export interface Nivel {
  nombre: string;
  mensual: number;
  anual?: number;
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
  // Precio especial para los primeros clientes.
  fundador?: string;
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
    landing: "/microerp/",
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
    categoria: "Cupos, reservas y abonos para agencias",
    captura: microtoursPanel,
    capturaAlt: "Inicio de MicroTours con la próxima salida, sus cupos libres, lo cobrado en el mes y lo que deben los clientes",
    landing: "/microtours/",
    mensaje: "Hola, vi MicroTours en su web y quiero probarlo gratis 14 días con mi agencia.",
    setup: 0,
    mensual: 29,
    niveles: [
      { nombre: "Agencia", mensual: 29, incluye: ["Hasta 300 pasajeros al mes", "5 usuarios"] },
      { nombre: "Operadora", mensual: 49, incluye: ["Más de 300 pasajeros al mes", "Usuarios ilimitados"] },
    ],
    fundador: "Precio fundador: $19.99/mes + IVA por 12 meses para las 3 primeras agencias, en el plan Agencia, a cambio de su opinión y un testimonio.",
    prueba: 14,
    nota: "14 días gratis · sin instalación",
    paraQuien:
      "Para agencias y operadoras que venden full days y tours en grupo. Ve cuántos cupos quedan en cada salida, registra los abonos y sabe cuánto debe cada pasajero. Su cliente recibe un enlace donde ve su viaje y sube su comprobante.",
    incluye: [
      "Cupos de cada salida, sin vender uno de más",
      "Grupos y familias en una sola reserva",
      "Abonos y saldo de cada pasajero",
      "Enlace para su cliente: ve su viaje y sube su comprobante",
      "Puntos de encuentro con su hora, y el bus de cada salida",
      "Lista de pasajeros para el guía, en el celular o impresa",
      "Usuarios para el administrador, vendedores y guías",
      "Una guía paso a paso al entrar, y soporte por WhatsApp",
    ],
    complementos: [
      { nombre: "Usuario extra en el plan Agencia", precio: "+$2.99/mes" },
      { nombre: "Ajustes a su agencia: campos, reportes o pantallas propias", precio: "se cotiza aparte" },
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
