# Antonio · Gimnasio

Aplicación web móvil independiente con las rutinas de martes, jueves y sábado.

## Qué incluye

- Las tres rutinas completas con imágenes.
- Registro de peso corporal y flexiones máximas, con resumen y gráfica de evolución.
- Historial de peso y flexiones con fecha y valor editables, además de borrado confirmado.
- Importación inicial de los registros del Manager cuando ambas aplicaciones se abren en el mismo navegador y dominio.
- Un campo para anotar el peso en cada ejercicio del bloque principal (no aparece en calentamientos ni estiramientos).
- Un historial fechado para esos ejercicios: cada día puedes registrar o actualizar una marca y ver la diferencia respecto a la primera.
- Edición de fechas y borrado confirmado de marcas por si necesitas corregir el historial.
- Guardado automático en el dispositivo mediante `localStorage`.
- Instalación como aplicación desde el navegador del móvil.
- Funcionamiento sin conexión después de la primera visita.
- Rutas relativas compatibles con GitHub Pages, incluso si se publica dentro de un subdirectorio.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio.
3. En el repositorio, abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main`, la carpeta `/ (root)` y pulsa **Save**.

Guía oficial: [configurar una fuente de publicación para GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Cuando GitHub termine el despliegue, la app estará disponible en una dirección similar a:

`https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`

Abre esa dirección una vez con conexión. Después podrás añadirla a la pantalla de inicio y la rutina seguirá disponible si el gimnasio tiene mala cobertura.

> Los pesos se guardan en el navegador del dispositivo. Si borras los datos del navegador o cambias de móvil, no se transfieren automáticamente.
