# AXEN — Landing page

## Estructura
- `index.html`: estructura y contenido.
- `css/styles.css`: estilos responsive con tipografía Roboto.
- `js/script.js`: menú, selección de modelo, formulario WhatsApp y galería modal.
- `assets/img/`: logotipo y fotografías de producto.
- `assets/img/aplicaciones/`: fotografías de las aplicaciones.

## Recursos
El logotipo y la imagen del abanico se actualizaron con los archivos originales adjuntados. La misma fotografía del ventilador se usa en ambas tarjetas de modelo porque se proporcionó una sola fotografía de producto; reemplaza una de ellas si recibes una foto distinta y específica del otro modelo. Las imágenes de aplicaciones se recortaron de la galería corporativa del PDF para retirar las etiquetas y textos integrados en la parte inferior. Al seleccionar una tarjeta se abre un modal con la imagen ampliada y su descripción.

## WhatsApp
El formulario prepara el mensaje y abre `wa.me`. El visitante debe revisar y confirmar el envío desde WhatsApp. No hay almacenamiento ni envío a servidor.

## Ejecutar en Visual Studio Code
1. Descomprime `AXEN-Landing-Page-Actualizada.zip`.
2. Abre la carpeta `AXEN` en Visual Studio Code.
3. Instala la extensión **Live Server**.
4. Haz clic derecho en `index.html` y selecciona **Open with Live Server**.


## Actualizaciones: video, Instagram y distribuidores

### Video de AXEN
El video de YouTube está integrado en la sección `#video-axen` mediante un iframe adaptable.

### Feed de Instagram
La sección `#instagram-axen` está preparada para SociableKIT. Para activar las publicaciones reales:

1. Entra a [SociableKIT](https://www.sociablekit.com/free-instagram-feed-widget-website/) y crea un widget de Instagram Profile/Feed para `@abanicosaxen`.
2. Conecta la cuenta de Instagram siguiendo los pasos de la plataforma. La cuenta debe ser pública; si es privada, no podrá mostrarse el feed.
3. Copia el identificador `data-embed-id` que aparece en el código de inserción generado.
4. Abre `js/script.js` y reemplaza `PEGAR_AQUI_EL_ID_DEL_WIDGET` en la constante `SOCIABLEKIT_EMBED_ID` por el identificador real. No pegues el nombre de usuario en ese campo: debe ser el ID generado por SociableKIT.
5. Guarda el archivo y vuelve a cargar la página.

El plan gratuito de SociableKIT permite probar un widget, pero la sincronización es manual y muestra la marca del proveedor. La sincronización automática está incluida en sus planes de pago; consulta sus condiciones vigentes antes de contratar.

### Sección de distribuidores
La sección `#distribuidores` incluye los dos niveles y los requisitos que proporcionaste. El botón de contacto abre WhatsApp al número comercial +57 301 295 3600 con un mensaje preparado. El visitante debe confirmar el envío en WhatsApp.
