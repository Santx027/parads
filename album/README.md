# Para ti — edición Navidad 2026

Experiencia React + TypeScript + Vite. Incluye capítulos, tarjetas interactivas, reproductores oficiales, opción de silencio, boleto PNG y contador. **Borrador pendiente de recursos y pruebas:** no está publicado ni se han verificado los reproductores en un navegador. No incluye fotos personales ni flyer oficial. No es un sistema de acceso seguro.

## Preparación

Instala Node.js 20 o superior. En la carpeta del proyecto ejecuta `npm install`, luego `npm run assets` para descargar portadas desde Apple y Spotify (requiere internet) y `npm run dev`. Si falla una descarga, guarda la portada autorizada manualmente con el nombre indicado en `src/config/config.ts`. No se descargan canciones. Comprueba que las imágenes correspondan a las ediciones deseadas. El script no sobrescribe archivos existentes.

## Personalizar

Edita `src/config/config.ts`: nombres, mensajes, rutas, enlaces y estado de compra. Pon tu foto en `public/assets/photos/nosotros.webp` (o cambia la ruta). Consigue el cartel oficial de Medellín 2027 con autorización y guárdalo como `public/assets/festival/portamerica-oficial-2027.webp`. No uses un cartel de otra edición. Mientras falte se mostrará un aviso. El boleto es una invitación conmemorativa; si ya compraste, activa `purchased` y escribe `ticketType`. Nunca incluyas QR ni datos de reserva. Para audio propio autorizado, coloca archivos en `public/assets/music/` y asigna su ruta a `audio` en cada pista; si queda vacío se usa el reproductor oficial. Los embeds pueden requerir inicio de sesión o mostrar solo avances; prueba en el iPhone real. El botón de sonido oculta y desmonta el reproductor. No hay reproducción automática.

## Publicar en Vercel

1. Sube el contenido a un repositorio GitHub (no subas `node_modules` ni `dist`). Si no tienes computador, puedes crear los archivos en GitHub desde Safari, pero es más sencillo subir el proyecto desde un computador o editor móvil compatible con ZIP.
2. En https://vercel.com/new importa el repositorio. Selecciona Vite, comando `npm run build`, salida `dist`. El build intenta descargar portadas faltantes; es preferible subirlas ya verificadas.
3. Despliega y copia el enlace de producción en tu sitio de regalos. Los cambios al repositorio vuelven a desplegarse en la misma URL.
4. Revisa la experiencia en 360, 390, 430, 768 y 1440 px, los botones, audio, foto, flyer, contador y descarga PNG. Verifica que el enlace compartido no muestre el festival.

## Privacidad

El título y metadatos de vista previa son neutros y se solicita no indexar. Esto no impide que alguien inspeccione el código o los archivos públicos: el regalo no está protegido por contraseña. No publiques datos sensibles ni fotos sin consentimiento. Para secreto real, utiliza alojamiento con control de acceso y evita repositorios públicos. La fecha del contador es mediodía de Colombia el 17 de abril; puedes ajustarla.

## Estado de verificación

La estructura y el flujo están implementados. Es necesario instalar dependencias y ejecutar build y pruebas en navegador con conexión a internet. La identidad cromática de las portadas aún no se ha validado visualmente: los fondos son aproximaciones editoriales, no muestras verificadas. Consulta SOURCES.md.
