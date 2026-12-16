# Práctica 13 de ASI · El laboratorio de prompts

Página estática de Ampliación de Sistemas Informáticos, 2.º DAM, Grupo 1. Compara cuatro respuestas de ChatGPT y Gemini a la tarea de preparar un examen de Historia de España sobre los Reyes Católicos, de 90 minutos y exactamente tres partes. La rúbrica es provisional y pertenece al grupo.

## Abrir la web

Abre [index.html](index.html) en un navegador moderno con JavaScript. No hay paso de compilación ni dependencias de ejecución. Para probar el portapapeles en un contexto seguro se puede ejecutar desde la raíz del proyecto:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Visita la dirección local del puerto 3000 y detén la prueba con Ctrl+C. El sitio funciona con HTML5, CSS3 y JavaScript nativo. Los PDF se abren con el visor disponible en el dispositivo. Las fuentes tipográficas, ilustraciones e iconos se sirven desde el propio proyecto. Solo se necesita conexión para abrir las referencias y conversaciones externas.

## Estructura y edición

| Ruta | Uso |
| --- | --- |
| [index.html](index.html) | Portada, índice, apartados 1–7, rúbrica, verificaciones, conclusión y uso de IA. |
| [styles.css](styles.css) | Tipografía, colores, composición, tamaños adaptables, foco y movimiento reducido. |
| [evidencias.js](evidencias.js) | Prompts y respuestas transcritos de los documentos. El mismo texto final alimenta los apartados 3 y 4. |
| [app.js](app.js) | Índice modal, filtros, copia, gráfico, progreso y navegación. Los desplegables usan HTML nativo. |
| [assets/](assets/) | Imágenes WebP, marcas en SVG y tipos WOFF2 con sus licencias. |
| [PROMPT.md](PROMPT.md) | Solicitud de desarrollo, con el formato Markdown restaurado. |
| `.nojekyll` | Publicación directa de los archivos estáticos, incluidos los Markdown. |

La tabla HTML es el origen de las seis vistas del gráfico. Si se revisan las notas, hay que recalcular la columna de totales y revisar las justificaciones y la conclusión. El 10 del examen y los 20 puntos de la rúbrica miden cosas distintas.

## Evidencias originales

| Experimento | Documento | Material asociado |
| --- | --- | --- |
| 1. Prompt débil | [ChatGPT, 5 páginas](01-prompt-debil.pdf) | El mapa se consulta en la p. 4 del documento. |
| 2. RTF | [ChatGPT, 2 páginas](02-prompt-estructurado.pdf) | [Examen para imprimir](Examen_Reyes_Catolicos_EBAU.pdf) |
| 3. Meta-prompt | [ChatGPT, 21 páginas](03-meta-prompt-chatgpt.pdf) | [Solucionario](SOLUCIONARIO.pdf) |
| 4. Segundo asistente | [Gemini, 8 páginas](04-meta-prompt-gemini.pdf) | Mismo prompt corregido del experimento 3. |

Se revisaron las 42 páginas, los títulos de los documentos y los metadatos de autor. En los tres primeros PDF se leyeron las capturas. En los demás se extrajo el texto. Se mantienen los originales y su ortografía, incluida «Catolícos» en la respuesta del grupo. En la web cambian la distribución de tablas, saltos y viñetas. Las funciones internas del examen interactivo aparecen transcritas como evidencia. La copia PDF es estática.

En el tercer registro, las pp. 1–3 recogen las preguntas y la petición, las pp. 3–5 el prompt generado, las pp. 5–11 los intentos, las pp. 11–13 la corrección y las pp. 13–21 el resultado. No se repitieron experimentos. La red de desarrollo bloqueó las cuatro conversaciones enlazadas, de modo que no se pudo comprobar su disponibilidad pública ni revisar posibles datos personales externos. Los modelos son los comunicados por el grupo.

## Referencias

La consulta de las páginas de GitHub Pages estaba bloqueada desde la red de desarrollo. Se leyeron sus archivos fuente oficiales en la revisión `028cf735` de IAconceptos.

- [Práctica 13](https://mosqueteroweb.github.io/IAconceptos/practicas/practica-13/) · [Enunciado en GitHub](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/practicas/practica-13.md).
- [Segunda parte](https://mosqueteroweb.github.io/IAconceptos/practicas/segunda-parte/) · [Normas comunes en GitHub](https://github.com/mosqueteroweb/IAconceptos/blob/main/docs/practicas/segunda-parte.md).

### Historia

La página enlaza los pasajes utilizados. Para localizar un texto extenso que GitHub no muestre íntegro, abre el archivo en modo Raw y busca el término indicado.

- William H. Prescott, *The History of the Reign of Ferdinand and Isabella the Catholic*, edición de Project Gutenberg reproducida en GITenberg. [Volumen I](https://github.com/GITenberg/The-History-of-the-Reign-of-Ferdinand-and-Isabella-the-Catholic-Volume-1_6918/blob/master/6918-8.txt), primera parte, capítulos V y VII, sucesión aragonesa y bula de Sixto IV. [Volumen II](https://github.com/GITenberg/The-History-of-the-Reign-of-Ferdinand-and-Isabella-the-Catholic-Volume-2_6967/blob/master/6967-8.txt), primera parte, capítulo XVIII, Tordesillas, y segunda parte, capítulo I, Barcelona. [Volumen III](https://github.com/GITenberg/The-History-of-the-Reign-of-Ferdinand-and-Isabella-the-Catholic-Volume-3_6968/blob/master/6968-8.txt), segunda parte, capítulos XV, XXIII y XXVI, Gaeta, Navarra y Cortes.
- *Encyclopædia Britannica*, 11.ª ed. (1911), [transcripción digital de Wikisource en formato TAB](https://github.com/lxs602/1911-and-1922-Encyclopaedia-Britannica). «Boabdil», IV, p. 94. «Canary Islands», V, p. 174. «Navarre», XIX, p. 282. «Spain», XXV, p. 548. «Torquemada, Thomas», XXVII, p. 59. Se consultaron también las transcripciones de [Boabdil](https://github.com/GITenberg/Encyclopaedia-Britannica-11th-Edition-Volume-4-Slice-1-Bisharin--to--Bohea-_33550/blob/master/33550.txt#L14216-L14229), [Canarias](https://github.com/GITenberg/Encyclopaedia-Britannica-11th-Edition-Volume-5-Slice-2-Camorra--to--Cape-Colony-_33052/blob/master/33052.txt#L7735-L7737) y [España](https://github.com/thiscouldbebetter/Books-Encyclopedia_Britannica/blob/master/Volumes/Volume_25.txt#L112658-L112660).
- Son fuentes históricas de época, con limitaciones de enfoque y de transcripción. Prescott respalda la bula de 1478 y el acto de las Cortes de Burgos de 1515. Las entradas antiguas mencionan 1479 y 1516 respectivamente. Queda por precisar el alcance de esas diferencias con un manual actual.

### Ilustraciones y tipografía

- Retrato de los monarcas y cuatro ilustraciones de las tarjetas creados expresamente con el generador de imágenes de OpenAI en Codex Web. Son recreaciones decorativas sin valor de fuente histórica. El matraz, el trazado orbital y los pictogramas de interfaz se dibujaron en SVG para esta página. El mapa de la primera conversación solo aparece en el PDF aportado, sin atribución visible en la captura. Revisar los derechos de ese material antes de difundirlo.
- Marcas de OpenAI y Google Gemini de [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/tree/13.21.0), colección CC0. Los nombres y marcas pertenecen a sus titulares.
- DM Sans y Source Serif 4, distribución latina de Fontsource. Licencias locales [DM Sans](assets/fonts/dm-sans-LICENSE.txt) y [Source Serif 4](assets/fonts/source-serif-4-LICENSE.txt), SIL Open Font License 1.1.

## Revisión y publicación en GitHub Pages

1. Revisa la documentación y redacta tu versión individual. Indica el tipo de equipo real del aula sin publicar identificadores. Comprueba los enlaces compartidos fuera de tu sesión y revisa la privacidad y los derechos de las evidencias. No hay capturas del escritorio completo con reloj y fecha entre los materiales. La práctica admite enlaces compartidos o capturas completas.
2. **Valida en clase antes de subir la entrega.** Muestra las conversaciones reales y una fuente abierta. Prepara la explicación de cada parte de un prompt para la prueba del profesor.
3. Solo con autorización, sube los archivos a la raíz de la rama elegida del repositorio público. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, selecciona esa rama y **/(root)** y guarda. No se han cambiado la visibilidad ni la configuración de publicación.
4. Abre la URL que proporcione GitHub Pages. Prueba las rutas relativas de los seis PDF, los enlaces externos, el índice, el gráfico y la copia desde el sitio publicado.
5. Para la práctica 13 el ZIP individual de EducaMadrid contiene únicamente el PDF de portada con los datos personales, título, módulo, grupo y enlace a la página. Sigue la nomenclatura oficial. No modifiques la web después de la entrega sin consultar al profesor.

## Comprobaciones locales

Se probó en Chromium bajo una subruta, entre 320 y 1920 píxeles. Se revisaron las anclas, los PDF, los filtros, el índice y Escape, el portapapeles, los desplegables, las seis vistas del gráfico y el retorno al inicio. Se comprobaron los totales 15, 20, 19 y 14 y el límite de la conclusión (114 palabras). Las pruebas automatizadas de accesibilidad con axe-core complementan la revisión visual. No se ha probado en dispositivos físicos ni en un despliegue público.
