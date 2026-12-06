---
layout: ../../layouts/Guia.astro
title: "Qué es el archivo .p12 de la firma electrónica y cómo usarlo | RysthDesign"
description: "Qué es el archivo .p12 de tu firma electrónica, para qué sirve su clave, cómo firmar un PDF o facturar en el SRI con él, y cómo cuidarlo para que nadie firme por ti."
h1: "Qué es el archivo .p12 de la firma electrónica y cómo usarlo"
resumen: "El archivo .p12 es tu firma electrónica en forma de archivo: guarda tu certificado digital y tu clave privada, protegidos con una contraseña. Con él firmas PDF y emites facturas electrónicas en el SRI. Para usarlo siempre necesitas el archivo y su clave, por eso hay que guardarlos bien y no compartirlos."
categoria: firma
publicado: "2026-12-05"
actualizado: "2026-12-05"
preguntas:
  - pregunta: "¿Qué es un archivo .p12?"
    respuesta: "Es el formato de archivo de la firma electrónica. Contiene tu certificado digital y tu clave privada, protegidos con una contraseña."
  - pregunta: "¿Qué hago si olvidé la clave de mi archivo .p12?"
    respuesta: "La clave no se puede recuperar a partir del archivo. Normalmente hay que revocar la firma y sacar una nueva, así que guárdala en un lugar seguro desde el primer día."
  - pregunta: "¿Puedo usar mi .p12 en el celular?"
    respuesta: "Sí, algunas aplicaciones permiten firmar desde el celular, pero lo más común es usarlo en la computadora o cargarlo en tu sistema de facturación."
  - pregunta: "¿Puedo tener mi firma en más de una computadora?"
    respuesta: "Sí, puedes copiar el archivo .p12. Pero cada copia es un riesgo: tenla solo donde la necesites y guarda un respaldo seguro."
---

Cuando sacas tu firma electrónica en archivo, lo que recibes es un archivo con extensión **.p12** (a veces aparece como .pfx). Ese archivo *es* tu firma.

## Qué contiene el archivo .p12

El .p12 guarda dos cosas, protegidas con una contraseña:

- **Tu certificado digital:** tus datos (nombre, cédula y, si corresponde, RUC), quién emitió la firma y hasta cuándo vale.
- **Tu clave privada:** la parte secreta con la que se firma. Nunca sale del archivo.

La **contraseña** del archivo es lo que impide que otra persona lo use. Sin ella, el archivo no sirve.

## Para qué sirve

- **Facturar en el SRI:** lo cargas en tu sistema de facturación y este firma cada factura. Para esto la firma debe tener tu RUC (lee [firma electrónica para facturar](/guias/firma-electronica-para-facturar-sri/)).
- **Firmar documentos PDF:** contratos, solicitudes o informes.
- **Trámites en línea** de instituciones que piden firma electrónica.

## Cómo firmar un PDF con tu .p12

Puedes usar **FirmaEC**, la aplicación gratuita del Gobierno de Ecuador para firmar y verificar documentos, u otros programas que acepten certificados .p12.

El proceso general es:

1. Abres el programa y eliges el documento PDF.
2. Seleccionas tu archivo **.p12** y escribes su **contraseña**.
3. Eliges dónde aparece la firma en la página.
4. Guardas el documento firmado. El original queda sin cambios.

La persona que reciba el PDF puede verificar la firma en el mismo programa.

## Cómo usarlo para facturar

En tu sistema de facturación busca la configuración de firma electrónica, sube el archivo **.p12** y escribe su **contraseña**. Desde ahí, cada factura sale firmada sola.

Cuando renueves la firma, **reemplaza el archivo** en el sistema por el nuevo.

## Cómo cuidar tu archivo .p12

- **No lo envíes por chats o correos abiertos** junto con su contraseña.
- **Guarda una copia de respaldo** en un lugar seguro (por ejemplo, una memoria USB que no uses para otra cosa).
- **No anotes la contraseña junto al archivo.**
- **Si crees que alguien más la tiene**, pide que revoquen tu firma y saca una nueva.

## Archivo .p12 o token

El token es un dispositivo USB que guarda la firma y no permite copiarla. Es más seguro, pero menos práctico: hay que conectarlo cada vez. Para facturar y firmar PDF, la mayoría de personas usa el archivo .p12. Si aún no tienes tu firma, aquí explicamos [cómo sacarla paso a paso](/guias/como-sacar-firma-electronica-ecuador/).
