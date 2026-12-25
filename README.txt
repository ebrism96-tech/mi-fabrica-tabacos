MI FÁBRICA DE TABACOS — VERSIÓN 11

Incluye:
- Registro semanal de torcido, rechazados, revisión, anillado y armado de cajas.
- Pago de torcido solo por puros buenos; rechazo y penalización editable por registro.
- Ventas por unidad, mazo o caja; cobros parciales.
- Gastos, tareas, trabajadores, vitolas, tarifas y copias de seguridad.
- Cálculo aproximado de costo por puro fabricado: tabaco por gramos + capa + otros materiales por puro + torcido + revisión + anillado + parte del armado de caja.
- Registro separado de puros comprados ya terminados, con costo de compra por puro.
- Guarda el costo calculado al registrar cada venta para que cambiar tarifas después no cambie ventas antiguas.

CONFIGURACIÓN INICIAL DEL COSTO APROXIMADO
1. Abre Ajustes y tarifas.
2. Introduce el costo aproximado de 1 kg del tabaco usado para tripa/capote. No tienes que registrar cada compra.
3. En Tipos de puros, edita cada vitola e introduce el peso aproximado de tabaco usado por puro (en gramos, sin contar la capa), el costo aproximado de la capa por puro, otros materiales por puro y la mano de obra de torcido.
4. La aplicación añade la revisión (tarifa de tabaco + tarifa de capa), el anillado según los anillos de la vitola y una parte del armado de caja según el tamaño de caja configurado.
5. Al registrar una venta, elige “Fabricados en mi taller” o “Comprados ya terminados”. Para comprados, introduce el costo real de compra por puro.

FÓRMULA POR PURO FABRICADO
Tabaco = gramos por puro × costo por kg ÷ 1000.
Costo material = tabaco + capa + otros materiales por puro (por ejemplo, anillo, celofán u otros insumos).
Costo mano de obra = torcido + revisión + anillado + parte proporcional del armado de caja.
Costo estimado completo = material + mano de obra.

IMPORTANTE
- Es una estimación operativa sencilla, no una contabilidad fiscal ni un inventario de materias primas.
- No se lleva inventario; no descuenta existencias ni impide vender cantidades mayores a las fabricadas.
- No registres el mismo gasto de material dos veces: el costo estimado por puro sirve para calcular el margen de la venta; si además registras compras de material como gasto, el resumen semanal de beneficio puede reflejar esos gastos por separado. Usa el margen por venta para comparar precio y costo unitario, y el resumen semanal como control operativo.
- Los datos se guardan en el almacenamiento local del navegador del iPhone. Exporta una copia de seguridad regularmente. Si borras los datos de Safari o cambias de dispositivo, restaura el archivo JSON.
- La migración busca claves locales v10 y anteriores y conserva una copia de respaldo antes de pasar a v11.
- Los registros anteriores a esta versión no tienen un costo por venta guardado; no se les inventa un costo retroactivo.
- Muchos registros históricos pueden eliminarse y volver a introducirse si se equivocan; no todos los movimientos antiguos tienen todavía un formulario completo de edición.

INSTALACIÓN / ACTUALIZACIÓN EN GITHUB PAGES
1. Descarga el ZIP y descomprímelo.
2. Sube los seis archivos de esta carpeta a la misma carpeta raíz de tu repositorio: index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png y README.txt.
3. Reemplaza los archivos anteriores cuando GitHub pregunte; no borres el repositorio.
4. Abre la página publicada en Safari. Si ya la tenías instalada, cierra la aplicación y vuelve a abrirla con conexión para que cargue la versión nueva.
5. Antes de empezar, entra en Copia de seguridad y exporta los datos actuales.

La aplicación se puede usar desde el icono de inicio del iPhone. El código publicado en GitHub Pages puede ser visible si el repositorio/página es público; los registros de trabajo se guardan localmente en el navegador del dispositivo, no en GitHub.
