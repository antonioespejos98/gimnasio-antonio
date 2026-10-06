# Antonio · Gimnasio

Aplicación web móvil independiente con las rutinas de martes, jueves y sábado.

## Qué incluye

- Las tres rutinas completas con imágenes, incluido el trabajo de cuádriceps, isquios y gemelos del sábado.
- Registro de peso corporal y flexiones máximas, con resumen y gráfica de evolución.
- Historial de peso y flexiones con fecha y valor editables, además de borrado confirmado.
- Importación inicial de los registros del Manager cuando ambas aplicaciones se abren en el mismo navegador y dominio.
- Un campo para anotar el peso en cada ejercicio del bloque principal (no aparece en calentamientos ni estiramientos).
- Un campo opcional para indicar las repeticiones realizadas en cada ejercicio.
- Cálculo de carga semanal como suma de `peso × repeticiones` entre lunes y domingo; sin repeticiones indicadas, el registro cuenta una vez.
- Un historial fechado para esos ejercicios: cada día puedes registrar o actualizar una marca y ver la diferencia respecto a la primera.
- Edición de fechas y borrado confirmado de marcas por si necesitas corregir el historial.
- Guardado automático al escribir, con doble copia en `localStorage` e IndexedDB.
- Recuperación automática desde la copia de seguridad del navegador si falla o desaparece `localStorage`.
- Solicitud de almacenamiento persistente al navegador móvil para reducir el riesgo de borrado automático.
- Descarga de una copia JSON con todos los pesos, flexiones e historiales.
- Restauración de la copia JSON en el mismo móvil, otro navegador o un dispositivo nuevo.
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

> Los datos se guardan en el navegador del dispositivo. No uses navegación privada. Si borras manualmente los datos del sitio, cambias de navegador o cambias de móvil, no se transfieren automáticamente porque GitHub Pages no incluye una base de datos en la nube.
