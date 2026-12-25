MI FÁBRICA DE TABACOS — VERSIÓN 12

Incluye:
- Registro semanal de torcido, rechazados, revisión, anillado y armado de cajas.
- Pago de torcido solo por puros buenos; rechazo y penalización editable por registro.
- Ventas por unidad, mazo o caja; cobros parciales.
- Gastos, tareas, trabajadores, vitolas, tarifas y copias de seguridad.
- Ficha de vitola completa: nombre, largo, ring (grosor), anillos, peso en gramos, costo de capa, otros materiales y mano de obra de torcido.
- Cálculo de costo por puro según el formato de venta (ver fórmula abajo).
- Registro separado de puros comprados ya terminados, con costo de compra por puro.
- Guarda el costo calculado al registrar cada venta para que cambiar tarifas después no cambie ventas antiguas.

CONFIGURACIÓN INICIAL DEL COSTO APROXIMADO
1. Abre Ajustes y tarifas.
2. Introduce el costo aproximado de 1 kg del tabaco usado para tripa/capote. No tienes que registrar cada compra.
3. En Tipos de puros, edita cada vitola e introduce:
   - Largo y ring (opcional, informativo)
   - Peso aproximado de tabaco interior por puro (gramos, sin capa)
   - Costo aproximado de la capa por puro
   - Otros materiales por puro
   - Mano de obra de torcido por puro
   - Cantidad de anillos que lleva esa vitola
4. Al registrar una venta, elige “Fabricados en mi taller” o “Comprados ya terminados”. Para comprados, introduce el costo real de compra por puro.

LÓGICA DE COSTO SEGÚN FORMATO (V12)
- Pago al trabajador: solo se usa la mano de obra de torcido de la vitola.
- Venta suelta o en mazo: material (tabaco + capa + otros) + mano de obra de torcido.
  NO se incluye anillo, armado de caja ni habilitaciones.
- Venta en caja (producto terminado): material + mano de obra + anillo(s) + armado de caja + habilitaciones.

HABILITACIONES
- En Ajustes puedes fijar un costo de habilitaciones por caja (caja vacía + vitolina + huevos + cédula de garantía + papel + cinta, etc.).
- Ese total se reparte automáticamente en el costo de cada venta en formato caja.
- Si compras el material a granel, también puedes registrar un gasto de categoría “Habilitaciones”.
- No registres el mismo dinero dos veces: usa la tarifa por caja para el margen unitario, o el gasto en lote para el control de caja, no ambos para la misma compra.

FÓRMULA POR PURO
Tabaco = gramos por puro × costo por kg ÷ 1000.
Material base = tabaco + capa + otros materiales.
Habilitaciones (solo caja) = tarifa habilitaciones por caja ÷ puros de esa caja.
Mano de obra base = tarifa de torcido de la vitola.
Terminado (solo caja) = (anillos × tarifa anillo) + (tarifa armado caja ÷ puros de esa caja).

IMPORTANTE
- Es una estimación operativa sencilla, no una contabilidad fiscal ni un inventario de materias primas.
- No se lleva inventario; no descuenta existencias ni impide vender cantidades mayores a las fabricadas.
- No registres el mismo gasto de material dos veces: el costo estimado por puro sirve para calcular el margen de la venta; si además registras compras de material como gasto, el resumen semanal de beneficio puede reflejar esos gastos por separado.
- Los datos se guardan en el almacenamiento local del navegador del iPhone. Exporta una copia de seguridad regularmente. Si borras los datos de Safari o cambias de dispositivo, restaura el archivo JSON.
- La migración busca claves locales v11 y anteriores y conserva una copia de respaldo antes de pasar a v12.
- Los registros anteriores a esta versión no tienen un costo por venta guardado; no se les inventa un costo retroactivo.
- Muchos registros históricos pueden eliminarse y volver a introducirse si se equivocan; no todos los movimientos antiguos tienen todavía un formulario completo de edición.

INSTALACIÓN / ACTUALIZACIÓN EN GITHUB PAGES
1. Descarga el ZIP y descomprímelo.
2. Sube los seis archivos de esta carpeta a la misma carpeta raíz de tu repositorio: index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png y README.txt.
3. Reemplaza los archivos anteriores cuando GitHub pregunte; no borres el repositorio.
4. Abre la página publicada en Safari. Si ya la tenías instalada, cierra la aplicación y vuelve a abrirla con conexión para que cargue la versión nueva.
5. Antes de empezar, entra en Copia de seguridad y exporta los datos actuales.

La aplicación se puede usar desde el icono de inicio del iPhone. El código publicado en GitHub Pages puede ser visible si el repositorio/página es público; los registros de trabajo se guardan localmente en el navegador del dispositivo, no en GitHub.
