# NEXT26 · Memoria digital interactiva

Memoria digital académica de la participación de **Yazmin Ariana Esquivel Marquez** en el **Congreso NEXT26 (2026)**. Presenta el programa documentado, una línea de tiempo cronológica, conferencias y talleres con apuntes elaborados, evidencias fotográficas reales, conclusiones, puntos de interés, meta personal y agradecimientos. El programa oficial se contrastó con `CongresoNEXT26/Programa de Actividades Congreso NEXT UTXJ 2026.pdf`.

---

## 1. Descripción general

Este proyecto convierte la carpeta original `CongresoNEXT26` en una experiencia web navegable y reflexiva. La página distingue con claridad entre:

- Actividades en las que participé (21 conferencias y 1 taller).
- Actividades programadas que **no se realizaron** (2).
- El **martes 24 de noviembre**, jornada en la que **no fui seleccionada para asistir** y, por lo tanto, no tengo actividades, evidencias ni apuntes.

Todo el contenido se construyó exclusivamente con los archivos almacenados en la carpeta del congreso. No se agregaron fotografías ajenas ni evidencias artificiales.

## 2. Objetivo académico

Documentar y reflexionar sobre mi participación en el Congreso NEXT26 como parte de la formación en Ingeniería en Tecnologías de la Información e Innovación Digital, integrando evidencias, apuntes conceptuales y reflexión personal en una memoria digital útil para revisión del docente y para mi portafolio académico.

## 3. Datos de la estudiante

| Dato | Valor |
| --- | --- |
| Universidad | Universidad Tecnológica de Xicotepec de Juárez (UTXJ) |
| Programa | Ingeniería en Tecnologías de la Información e Innovación Digital |
| Estudiante | Yazmin Ariana Esquivel Marquez |
| Matrícula | 240235 |
| Grupo | 7A-IDGDS |
| Cuatrimestre | Séptimo |
| Asignatura | Optativa I. Bases de Datos en la Nube |

## 4. Docente

**M.T.I. Marco A. Ramírez Hernández**

## 5. Tecnologías utilizadas

- React 18
- Vite 8
- JavaScript (JSX)
- CSS personalizado (sin framework de estilos)
- Iconos SVG propios (sin dependencias adicionales)

Se eligió esta combinación para mantener un proyecto ligero, fácil de mantener y compatible con GitHub Pages. No se usaron Tailwind, Framer Motion ni librerías de carrusel: las animaciones, filtros y galerías se implementaron con CSS y React.

## 6. Características principales

- Portada académica con ficha de la estudiante y datos del docente.
- Menú fijo, indicador de progreso de lectura y desplazamiento suave.
- Programa por días con agenda, tipo de actividad, modalidad, ubicación y estado de participación.
- Vista alternable entre “Mi participación” y “Programa oficial”, con las 48 filas del PDF oficial.
- Visualización y ampliación de las tarjetas originales del programa.
- Línea de tiempo cronológica con filtros por día y por tipo de actividad.
- Tarjetas expandibles con apuntes, conceptos, aplicaciones, relación con la carrera y reflexión.
- Galería de evidencias con filtros, carrusel por actividad y visor ampliado con teclado.
- Distinción visual de conferencias, talleres, actividades canceladas y del martes sin participación.
- Secciones de conclusiones, puntos de interés, meta personal y agradecimientos.
- Botón de impresión / guardado como PDF que ignora los filtros activos e incluye todas las evidencias; botón de regreso al inicio.
- Diseño responsive y accesible: etiquetas alt, navegación por teclado, `aria-expanded`, foco visible y respeto a `prefers-reduced-motion`.

Indicadores calculados a partir de los datos reales:

| Indicador | Valor |
| --- | --- |
| Conferencias con participación | 21 |
| Talleres con participación | 1 |
| Evidencias incorporadas | 30 |
| Jornadas con participación | 4 |
| Jornadas sin actividades asignadas | 1 |
| Actividades canceladas | 2 |
| Filas del programa oficial | 48 |

## 7. Estructura de carpetas

```text
Linea_Del_Tiempo/
├── index.html              # archivo autónomo: ábrelo directamente
├── index.vite.html         # entrada para desarrollo/regeneración
├── package.json
├── vite.config.js
├── scripts/
│   └── build-standalone.mjs
├── README.md
├── REFERENCIAS.md
├── public/
│   └── images/
│       ├── programa/       # tarjetas originales de información de cada actividad
│       ├── conferencias/   # fotografías de ponencias presenciales
│       ├── talleres/       # fotografías del taller presencial
│       ├── ponentes/       # registros visuales de conferencias magistrales
│       └── evidencias/
│           └── lunes/      # capturas de las conferencias virtuales
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    │   ├── Icons.jsx
    │   ├── Navigation.jsx
    │   ├── Hero.jsx
    │   ├── Program.jsx
    │   ├── Timeline.jsx
    │   ├── Gallery.jsx
    │   ├── Reflections.jsx
    │   └── Lightbox.jsx
    └── data/
        └── congress.js     # actividades, ponentes, apuntes y evidencias
```

## 8. Uso sin instalación (recomendado)

**No necesitas ejecutar nada.** Abre directamente:

`CongresoNEXT26/Linea_Del_Tiempo/index.html`

El archivo `index.html` es autónomo: incluye el CSS, el JavaScript y las 54 imágenes incrustadas como datos. Funciona con doble clic, sin servidor, sin conexión a internet y sin instalar dependencias. Puedes copiar ese único archivo a otra ubicación y seguirá mostrando todo.

## 9. Regenerar el archivo autónomo

Solo es necesario si cambias los datos o el diseño. Requiere Node.js 20.19 o superior.

```bash
cd "CongresoNEXT26/Linea_Del_Tiempo"
npm install
npm run build
```

`npm run build` compila con Vite y vuelve a generar `index.html` con todo incrustado. La entrada de desarrollo se conserva en `index.vite.html`.

## 10. Modo desarrollo (opcional)

```bash
npm run dev
```

Por defecto Vite abre `http://localhost:5173`. También existe `npm run build:vite` y `npm run preview` para revisar la compilación clásica en `dist/`, aunque para entregar basta el `index.html` autónomo.

## 11. Organización de las evidencias

Las evidencias originales se conservaron intactas en las carpetas por día (`Lunes`, `Martes`, `Miercoles`, `Jueves`, `Viernes`). Dentro del proyecto se copiaron —sin modificar— a `public/images/`, agrupadas por tipo:

- **Lunes:** 8 capturas de conferencias virtuales.
- **Martes:** ninguna; no hubo participación.
- **Miércoles:** 5 registros de conferencias presenciales. La sexta conferencia está documentada como cancelada.
- **Jueves:** 2 registros de la conferencia magistral y 4 del taller en laboratorio.
- **Viernes:** 11 registros de conferencias magistrales. La primera conferencia está documentada como cancelada.

Las tarjetas `InformaciónDeLa...` se copiaron a `public/images/programa/` y sirven para reconstruir la agenda personal. El programa oficial se tomó del PDF `Programa de Actividades Congreso NEXT UTXJ 2026.pdf`, ubicado en la carpeta original; ese PDF incluye jornadas y actividades en las que no participé, por lo que se muestra en una vista documental separada. No se incrementó el número de imágenes con capturas duplicadas innecesarias, salvo la tarjeta de la última conferencia del viernes, que en la carpeta original está disponible como captura de pantalla.

## 12. Metodología de elaboración de los apuntes

No existían archivos de apuntes personales. Para cada actividad con participación se elaboró una síntesis original a partir de:

1. El título oficial y la descripción visible en la tarjeta de información.
2. La temática principal y los conceptos tecnológicos relacionados.
3. El contenido legible en las fotografías y capturas (diapositivas, consolas, evidencias de sesión).
4. Conocimientos disciplinares generales, presentados como explicación complementaria y **nunca** como declaraciones de los ponentes.

Cada apunte se organiza en: tema principal, mis apuntes (2–3 párrafos), conceptos importantes (4), aplicaciones prácticas, relación con mi carrera y reflexión personal. Se incluye una nota discreta que aclara que el texto es una síntesis, no una transcripción. No se inventaron citas, ejercicios, demostraciones ni herramientas específicas. Las dos conferencias canceladas no tienen apuntes ni evidencias personales.

### Verificación con el programa oficial

Al cotejar el PDF oficial se ajustaron estos datos:

- `Dra. Yenny Villuendas-Rey` (antes solo “Yenny Villuendas”).
- `Ing. René Jesús Nochebuena Guerrero` (antes solo “René Jesús Guerrero”).
- Título `Sí todo está saliendo bien, algo estás haciendo mal` (se restauró la tilde inicial).
- El martes sí tiene actividades programadas en el PDF, pero no se le atribuyó participación, evidencia ni aprendizaje.
- El viernes incluye una demostración de proyectos integradores y la clausura; aparecen en la vista oficial, no en la agenda personal.

Las filas del PDF que no muestran ponente o título se conservan como “sin título en el programa oficial” o “sin registro personal”; no se completaron con suposiciones.

## 13. Publicación en GitHub Pages

Como `index.html` es autónomo, la publicación es muy simple:

1. Sube el repositorio.
2. En **Settings → Pages**, elige la rama principal y la carpeta raíz como fuente.
3. Asegúrate de que `index.html` esté en la raíz del repositorio o de la carpeta publicada.

No se necesita GitHub Actions ni instalar dependencias en el servidor. El archivo ya contiene estilos, script e imágenes. Alternativamente, puedes publicar el contenido de `dist/` generado con `npm run build:vite`.

## 14. Recurso Archify complementario

Además de la memoria web, se generó una línea de tiempo independiente y validada con Archify en:

`.archify/timeline-next26-20261130-214114/next26-timeline-v3.html`

Resume las 25 posiciones cronológicas (24 actividades documentadas más el martes sin asignación) en cinco carriles por jornada. Sus horarios y estados provienen de las mismas evidencias locales; los apuntes extensos y las galerías permanecen en la memoria web.

## 15. Limitaciones y verificaciones

- No se encontró un archivo independiente llamado “programa oficial”; la agenda se construyó con las tarjetas de información de cada actividad, que son la fuente disponible en la carpeta original.
- No se encontró un archivo de logotipo oficial independiente; el emblema `NEXT26` de la portada es un recurso tipográfico creado para esta memoria y no sustituye una identidad oficial.
- En dos tarjetas del viernes el nombre del ponente tiene baja resolución. Se conservó la parte legible y se indicó la limitación en la interfaz. Conviene verificar esos nombres contra el programa oficial si se consigue una copia.
- No hay constancias ni documentos adicionales fuera de las imágenes listadas.
- Compilación verificada con `npm run build` y auditoría de dependencias sin vulnerabilidades (`npm audit`).

---

**Yazmin Ariana Esquivel Marquez · 240235 · 7A-IDGDS**
