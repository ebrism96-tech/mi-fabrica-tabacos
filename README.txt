MI FÁBRICA DE TABACOS — INSTALACIÓN EN IPHONE

La aplicación es una web app privada y gratuita. No tiene cuenta, servidor ni mensualidad. Los datos se guardan localmente en el navegador de este iPhone.

IMPORTANTE: para que Safari permita instalarla como aplicación con icono y funcione sin conexión, hay que publicarla en un alojamiento HTTPS. El paquete está preparado para GitHub Pages gratuito. GitHub es un servicio externo; tendrás que crear/iniciar sesión en tu cuenta y subir estos archivos. El repositorio debe ser privado si quieres mantener el código privado, pero GitHub Pages gratuito normalmente requiere repositorio público en cuentas gratuitas. Por eso, para que la app no quede expuesta como web pública, no publiques información personal: los datos de la fábrica no se suben a GitHub, solo los archivos de la aplicación. El enlace de la app será accesible para quien lo conozca, pero cada dispositivo mantiene sus propios datos locales.

PASOS GENERALES:
1. Entra en https://github.com y crea una cuenta o inicia sesión.
2. Crea un repositorio nuevo llamado mi-fabrica-tabacos. Para GitHub Pages gratuito, selecciona Public si la cuenta gratuita no permite Pages desde repositorio privado.
3. Sube TODOS los archivos de esta carpeta a la raíz del repositorio: index.html, manifest.webmanifest, sw.js, icon-192.png e icon-512.png.
4. En el repositorio abre Settings > Pages. En Build and deployment selecciona Deploy from a branch, rama main y carpeta /(root). Guarda.
5. Espera a que GitHub Pages publique la página. La dirección será similar a https://TU-USUARIO.github.io/mi-fabrica-tabacos/.
6. En el iPhone abre esa dirección con Safari. Pulsa Compartir > Añadir a pantalla de inicio > Añadir.
7. Abre el icono Mi Fábrica desde la pantalla de inicio.

USO:
- Entra primero en Tipos de puros y crea los tipos con su tarifa por unidad.
- En Trabajadores puedes cambiar los nombres de los cuatro puestos; Jesús aparece inicialmente en el primero.
- Registra producción por semana y trabajador.
- En Trabajo de Jesús introduce tabacos y capas revisadas: $0.06 por tabaco y $0.02 por capa.
- Registra ventas por fecha, importe total y si ya se cobraron.
- Registra en Otros gastos solo gastos que no sean salarios ni servicios de Jesús.
- Mis ganancias calcula ventas menos producción, servicios de Jesús y otros gastos; tu parte es el 30% del neto positivo.
- Copia de seguridad permite descargar y restaurar todos los registros en JSON. Guarda las copias en iCloud Drive.

LIMITACIONES IMPORTANTES:
- Los datos se guardan en el almacenamiento local de Safari en ese iPhone. No hay sincronización automática entre dispositivos ni acceso compartido.
- Si borras los datos del sitio/navegador o pierdes el teléfono, los registros pueden desaparecer. Haz copias frecuentes.
- Las ventas se asignan a la semana de la fecha de venta, la producción y servicios a la semana elegida. El resumen semanal es una estimación contable simple, no un sistema fiscal.
