// Las guías del sitio (src/pages/guias/*.md): el índice, las relacionadas al
// pie de cada guía, el menú y llms.txt salen de esta lista. Al agregar una
// guía, agrégala aquí también. (Vive en src/lib porque src/data está en
// .gitignore.)
export type CategoriaGuia = "firma" | "microerp";

export interface GuiaResumen {
  slug: string;
  titulo: string;
  descripcion: string;
  categoria: CategoriaGuia;
}

export const categorias: Record<CategoriaGuia, { nombre: string; pagina: string; etiqueta: string }> = {
  firma: { nombre: "Firma electrónica", pagina: "/firma-electronica/", etiqueta: "Firma electrónica" },
  microerp: { nombre: "Pedidos e inventario", pagina: "/microerp/", etiqueta: "Pedidos e inventario" },
};

export const guias: GuiaResumen[] = [
  {
    slug: "como-sacar-firma-electronica-ecuador",
    titulo: "Cómo sacar la firma electrónica en Ecuador, paso a paso",
    descripcion: "Requisitos, pasos y cuánto demora sacar tu firma electrónica en línea desde el celular, sin ir a una oficina.",
    categoria: "firma",
  },
  {
    slug: "firma-electronica-para-facturar-sri",
    titulo: "Firma electrónica para facturar en el SRI: qué necesitas",
    descripcion: "Qué firma electrónica sirve para la facturación electrónica del SRI, por qué debe llevar tu RUC y qué más necesitas para emitir facturas.",
    categoria: "firma",
  },
  {
    slug: "cuanto-cuesta-firma-electronica-ecuador",
    titulo: "¿Cuánto cuesta la firma electrónica en Ecuador?",
    descripcion: "Precios de la firma electrónica por vigencia, de 7 días a 5 años, y cómo elegir la que te conviene sin pagar de más.",
    categoria: "firma",
  },
  {
    slug: "que-es-archivo-p12-firma-electronica",
    titulo: "Qué es el archivo .p12 de la firma electrónica y cómo usarlo",
    descripcion: "Qué es el archivo .p12, para qué sirve su clave, cómo firmar un PDF o facturar con él y cómo cuidarlo.",
    categoria: "firma",
  },
  {
    slug: "como-llevar-inventario-negocio-pequeno",
    titulo: "Cómo llevar el inventario de un negocio pequeño",
    descripcion: "Un método simple para saber cuánto stock tienes de cada producto, talla o color, sin cuaderno ni Excel desordenado.",
    categoria: "microerp",
  },
  {
    slug: "controlar-pedidos-whatsapp-instagram",
    titulo: "Cómo controlar los pedidos que te llegan por WhatsApp e Instagram",
    descripcion: "Cómo ordenar los pedidos de redes sociales para no olvidar entregas ni cobros, aunque te escriban por varios chats a la vez.",
    categoria: "microerp",
  },
  {
    slug: "comprobantes-de-transferencia",
    titulo: "Cómo no perder los comprobantes de transferencia de tus clientes",
    descripcion: "Cómo pedir, revisar y guardar los comprobantes de transferencia para saber quién pagó, quién abonó y quién te debe.",
    categoria: "microerp",
  },
  {
    slug: "excel-vs-sistema-de-inventario",
    titulo: "Excel o sistema de inventario: cuándo te conviene cambiar",
    descripcion: "Hasta dónde sirve Excel para llevar ventas e inventario, las señales de que ya no alcanza y cómo pasar a un sistema sin perder tus datos.",
    categoria: "microerp",
  },
];

export const urlGuia = (slug: string) => `/guias/${slug}/`;
