# Antonio · Gimnasio

Aplicación web móvil independiente con las rutinas de martes, jueves, viernes y sábado.

Esta carpeta es autosuficiente: no necesita archivos de la carpeta del Manager. Para actualizar una publicación existente, reemplaza sus archivos en el mismo repositorio y ubicación, conservando la dirección de la app. Las claves de almacenamiento e IndexedDB se mantienen para conservar los registros del móvil.

## Qué incluye

- Cuatro rutinas completas con imágenes: empuje el martes, tirón el jueves, piernas el viernes y torso el sábado.
- El viernes reúne prensa para cuádriceps, curl femoral, gemelos, aductores en máquina y patada de glúteo. Los tres ejercicios trasladados desde el sábado conservan sus identificadores de almacenamiento originales, pesos, repeticiones e historiales, también al restaurar copias antiguas.
- Patada de glúteo en máquina y en polea como variantes deslizables con registros independientes e imágenes propias. Los ejercicios nuevos tienen 3 series de 12 repeticiones (por pierna en las patadas), 70 % del 1RM y 90 segundos de descanso.
- Registro de peso corporal y flexiones máximas, con resumen y gráfica de evolución.
- Historial de peso y flexiones con fecha y valor editables, además de borrado confirmado.
- Importación inicial de los registros del Manager cuando ambas aplicaciones se abren en el mismo navegador y dominio.
- Un campo para anotar el peso en cada ejercicio del bloque principal (no aparece en calentamientos ni estiramientos).
- Un campo opcional para indicar las repeticiones realizadas en cada ejercicio.
- Alternativas en la misma fila: desliza horizontalmente o usa las flechas para cambiar de ejercicio. También puedes enfocar el carrusel y usar las flechas del teclado.
- Cada variante tiene pesos, repeticiones, historial y 1RM propios. Se recuerda la última variante seleccionada; el curl en máquina del jueves y el del sábado mantienen registros separados.
- Variantes añadidas: banca plana en máquina, press inclinado en máquina, elevaciones laterales con mancuernas, curl de bíceps en máquina y press militar en máquina, con ilustraciones nuevas disponibles sin conexión. Heredan las series, repeticiones y descansos de su ejercicio original.
- El progreso cuenta cada fila una sola vez si alguna de sus variantes tiene peso anotado; la carga semanal suma todos los registros realizados, incluidas las alternativas.
- 1RM estimado visible en cada ejercicio del bloque principal a partir del último registro por fecha: fórmula de Epley `peso × (1 + repeticiones / 30)`, redondeada a una décima; con una repetición se muestra el peso registrado.
- Cargas aproximadas del 70 % y 80 % del 1RM junto a cada estimación, redondeadas a una décima de kg a partir del cálculo sin redondear.
- Para estimar el 1RM se necesita un peso positivo y entre 1 y 15 repeticiones de una sola serie cercana al fallo. Si faltan datos en el último registro, se pide completarlos en el historial. Con más de 10 repeticiones se indica menor precisión. El resultado conserva el criterio del peso anotado (por mancuerna o total); en fondos y dominadas solo es válido si se anota peso corporal más lastre, sin asistencia.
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
- Actualización automática de la aplicación instalada cuando se publica una versión nueva.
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
