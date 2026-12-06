---
layout: ../../layouts/Guia.astro
title: "Cómo llevar el inventario de un negocio pequeño (método simple) | RysthDesign"
description: "Un método simple para llevar el inventario de un negocio pequeño: códigos, variantes por talla o color, entradas y salidas, conteos y reposición. Sin cuaderno ni Excel desordenado."
h1: "Cómo llevar el inventario de un negocio pequeño"
resumen: "Para llevar bien el inventario de un negocio pequeño necesitas cinco cosas: un código para cada producto (y cada talla o color), un conteo inicial, registrar cada entrada (compras) y cada salida (entregas), contar de nuevo cada cierto tiempo y saber qué reponer antes de que se acabe. Lo importante no es la herramienta, sino que cada movimiento quede anotado en un solo lugar."
categoria: microerp
publicado: "2026-12-05"
actualizado: "2026-12-05"
preguntas:
  - pregunta: "¿Cada cuánto debo contar mi inventario?"
    respuesta: "Los productos que más vendes, cada semana o cada quince días. El resto, una vez al mes. Si los números coinciden casi siempre, puedes espaciar los conteos."
  - pregunta: "¿Cómo llevo el stock de un producto con tallas o colores?"
    respuesta: "Cada combinación (por ejemplo, camiseta negra talla M) es una variante con su propio código y su propio stock. Así sabes exactamente cuál se te está acabando."
  - pregunta: "¿Cuándo debo descontar el stock: al vender o al entregar?"
    respuesta: "Al entregar el producto. Si descuentas al recibir el pedido y el cliente cancela, el número queda mal. Lo que sí conviene es ver cuántas unidades ya están prometidas en pedidos pendientes."
  - pregunta: "¿Excel sirve para llevar el inventario?"
    respuesta: "Sirve al inicio, con pocos productos y una sola persona. Cuando hay varias personas vendiendo o muchos pedidos por día, se vuelve fácil cometer errores."
---

Muchos negocios pequeños saben cuánto venden, pero no cuánto les queda. El resultado: vender algo que ya no hay, comprar de más lo que no rota o descubrir faltantes cuando ya es tarde. Este método funciona con cualquier herramienta, desde una hoja de cálculo hasta un sistema.

## 1. Dale un código a cada producto

El nombre no basta: dos productos pueden llamarse igual («Carro a fricción») y tener precios distintos. Asigna un **código corto** a cada uno, por ejemplo una abreviatura de la categoría y un número: `JG-101`, `JG-102`.

Si vendes por **talla, color o tamaño**, cada combinación es una **variante** con su propio código y su propio stock. «Camiseta negra M» y «Camiseta negra L» se llevan por separado.

## 2. Haz un conteo inicial

Cuenta lo que tienes hoy, producto por producto, y anótalo como tu **stock inicial**. Hazlo en un momento sin ventas (al abrir o al cerrar). Ese número es tu punto de partida: todo lo demás se suma o se resta desde ahí.

## 3. Registra cada entrada y cada salida

El inventario solo cuadra si **cada movimiento queda anotado**:

- **Entradas:** cada compra a un proveedor, con la cantidad que realmente llegó.
- **Salidas:** cada producto que entregas a un cliente.
- **Devoluciones:** lo que el cliente te regresa y vuelve a la venta.
- **Ajustes:** productos dañados, perdidos o regalados, con un motivo.

La regla de oro: **descuenta el stock cuando entregas**, no cuando el cliente te escribe. Así un pedido cancelado no te descuadra los números.

## 4. Separa lo disponible de lo prometido

Si vendes bajo pedido, tienes productos en tu bodega que ya le prometiste a alguien. Para no venderlos dos veces, mira siempre:

- **En bodega:** lo que físicamente tienes.
- **Prometido:** lo que está en pedidos confirmados que aún no entregas.
- **Disponible:** lo que de verdad puedes ofrecer.

## 5. Cuenta otra vez cada cierto tiempo

Aunque registres todo, siempre aparecen diferencias: errores al anotar, productos dañados, pérdidas. Cuenta los productos que más vendes cada **una o dos semanas** y el resto **una vez al mes**. Si encuentras diferencias, regístralas como ajuste con su motivo.

## 6. Define cuándo reponer

Para cada producto que vendes seguido, decide un **mínimo**: la cantidad a la que debes volver a pedir. Si un producto tarda una semana en llegar y vendes 5 por semana, tu mínimo debería ser al menos 5. Revisa la lista de lo que está bajo el mínimo antes de hacer cada compra.

## Errores que descuadran el inventario

- Vender sin anotar «porque era solo uno».
- Anotar en dos lugares distintos (cuaderno y Excel, o el celular de cada vendedor).
- Descontar al recibir el pedido en vez de al entregarlo.
- No registrar las devoluciones ni los productos dañados.

## Cómo lo hace MicroERP

En [MicroERP](/microerp/) cada producto tiene su código y sus variantes por talla, color o tamaño. Registras tus compras, el stock **baja solo al entregar** cada pedido y el panel te muestra lo que está por acabarse. Si ya tienes tus productos en Excel, se cargan desde una plantilla. Puedes probarlo con una tienda de ejemplo en la [demo gratis](https://demo.rysthdesign.com).

Si todavía llevas todo en hojas de cálculo, mira [cuándo conviene pasar de Excel a un sistema](/guias/excel-vs-sistema-de-inventario/).
