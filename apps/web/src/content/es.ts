import type { DayPart } from '../lib/timeOfDay'
import type { Content } from './types'

const HELLO: Record<DayPart, string> = {
  morning: 'Buenos días',
  afternoon: 'Buenas tardes',
  sunset: 'Buenas tardes',
  night: 'Buenas noches',
}
const hello = (part: DayPart | null) => (part ? HELLO[part] : 'Hola')

export const es: Content = {
  meta: {
    title: 'Carlos Pérez · Ingeniero de software full-stack',
    description:
      'Portfolio de Carlos Pérez, ingeniero informático especializado en ingeniería del software. Aplicaciones web full-stack con React, TypeScript, Django REST Framework y Three.js.',
    locale: 'es_ES',
    ogImageAlt:
      'Portada del portfolio: el nombre Carlos Pérez junto a las iniciales C.P hechas de bolitas de arcilla.',
  },
  nav: {
    sections: {
      hero: 'Inicio',
      about: 'Sobre mí',
      experience: 'Experiencia',
      principles: 'Principios',
      stack: 'Stack',
      projects: 'Proyectos',
      certifications: 'Certificaciones',
      play: 'Juega',
      contact: 'Contacto',
    },
    skipToContent: 'Saltar al contenido',
    cv: 'CV',
    howItsBuilt: 'Cómo está hecho',
    home: 'Inicio',
    switchLanguage: 'English',
    themeLight: 'Cambiar a modo claro',
    themeDark: 'Cambiar a modo oscuro',
    soundOn: 'Activar sonido',
    soundOff: 'Silenciar',
    moldOn: 'Moldear',
    moldOff: 'Dejar de moldear',
    pause: 'Pausar animación',
    resume: 'Reanudar animación',
    terminal: 'Abrir terminal (Ctrl+K)',
    readMore: 'Leer más',
    readLess: 'Ver menos',
    sectionNav: 'Secciones',
  },
  loader: 'Moldeando',
  hero: {
    greeting: (part) => `${hello(part)}, soy`,
    personalGreeting: (company, part) => `${hello(part)}, equipo de ${company} 👋 Soy`,
    forCompany: (company) => `para ${company}`,
    role: 'Ingeniero de software full-stack',
    degree: 'Ingeniero informático · mención en Ingeniería del Software',
    tagline: 'Software que escala, se mantiene y se entiende.',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Ver CV',
    scrollHint: 'Desliza para moldear',
  },
  about: {
    title: 'Sobre mí',
    photoAlt: 'Foto de Carlos Pérez',
    paragraphs: [
      'Soy ingeniero informático con mención en Ingeniería del Software y desarrollo aplicaciones web full-stack de principio a fin: tomo requisitos, diseño la arquitectura y las interfaces, e implemento tanto el frontend como el backend. Cuando el problema lo pide, también construyo visualizaciones 3D con Three.js.',
      'Trabajo como desarrollador full-stack en CT Ingenieros, colaborando con Airbus Defence and Space en su departamento de innovación, donde creamos soluciones para retos tecnológicos del sector aeroespacial.',
      'Mi forma de trabajar se basa en la colaboración y la adaptabilidad: me siento cómodo tanto en entornos de alta exigencia como en equipos ágiles, y siempre busco formas de optimizar procesos y de que el código se pueda mantener durante años.',
    ],
    location: 'Sevilla, España',
    availability: 'Abierto a puestos híbridos en Sevilla o 100 % remotos.',
  },
  experience: {
    title: 'Experiencia',
    items: [
      {
        company: 'CT Ingenieros',
        client: 'Airbus Defence and Space',
        role: 'Desarrollador full-stack',
        period: 'feb. 2025 – actualidad',
        summary:
          'Desarrollo de proyectos para el departamento de innovación de Airbus DS, desde la toma de requisitos hasta el despliegue.',
        highlights: [
          'Impulsé, junto a otros compañeros, la evolución del departamento de aplicaciones de escritorio a aplicaciones web fluidas.',
          'Diseño de arquitecturas e implementación de frontend y backend con React, TypeScript, Django REST Framework y PostgreSQL.',
          'Visualizaciones 3D interactivas con Three.js.',
          'Estandarización del flujo de trabajo del departamento mediante metodologías ágiles.',
        ],
        tech: ['React', 'TypeScript', 'Django REST Framework', 'PostgreSQL', 'Three.js'],
      },
      {
        company: 'ESERO Spain',
        client: 'Agencia Espacial Europea (ESA)',
        role: 'Prácticas · gestión de proyectos educativos',
        period: 'feb. 2024 – sep. 2024',
        summary:
          'Proyecto de la ESA para acercar la ciencia y la tecnología espacial al ámbito educativo.',
        highlights: [
          'Gestión y organización de proyectos educativos científico-espaciales.',
          'Impartición de cursos de Python para profesorado.',
          'Difusión y divulgación del conocimiento científico-espacial en centros educativos.',
        ],
        tech: ['Python', 'Gestión de proyectos', 'Formación'],
      },
    ],
    educationTitle: 'Formación',
    education: {
      degree: 'Grado en Ingeniería Informática · mención en Ingeniería del Software',
      school: 'Universidad de Granada',
      period: '2019 – 2024',
    },
    languagesTitle: 'Idiomas',
    languages: ['Español · nativo', 'Inglés · B2 (Trinity)', 'Francés · B1 (EOI)'],
    certificationsTitle: 'Certificaciones',
    certificationsLink: (count) => `Ver las ${count} certificaciones`,
  },
  certifications: {
    title: 'Sigo aprendiendo',
    intro:
      'Cursos que he terminado, cada uno con su insignia verificable. Ahora mismo: IA aplicada al desarrollo con Claude, y gráficos 3D en la web.',
    issuers: {
      claudeAcademy: 'Claude Academy · Anthropic',
      ciscoNetworkingAcademy: 'Cisco Networking Academy',
      threejsJourney: 'Three.js Journey · Bruno Simon',
    },
    verify: 'Verificar',
    issued: (date) =>
      new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(date),
      ),
    badgeAlt: (name) => `Insignia del curso ${name}`,
  },
  principles: {
    title: 'Principios',
    intro: 'Cuatro ideas que guían cómo diseño y escribo software.',
    items: {
      clean: {
        title: 'Código limpio',
        body: 'El código se lee muchas más veces de las que se escribe. Nombres claros, funciones pequeñas y cero magia: que cualquiera del equipo lo entienda a la primera.',
        proof:
          'Este portfolio: TypeScript estricto, lint en cada commit y contenido tipado en dos idiomas.',
      },
      scalable: {
        title: 'Escalabilidad',
        body: 'Diseñar para que el sistema crezca sin tener que reescribirlo: responsabilidades separadas, contratos claros entre frontend y backend, y piezas que se pueden sustituir.',
        proof: 'SendaDigital: frontend en Angular y API en FastAPI como proyectos independientes.',
      },
      maintainable: {
        title: 'Mantenibilidad',
        body: 'Primero la estructura, luego el edificio. Tests, documentación de decisiones e integración continua para que el software aguante años de cambios.',
        proof:
          'Este portfolio: tests con Vitest, CI con GitHub Actions y registro de decisiones (ADR).',
      },
      agile: {
        title: 'Iterar en equipo',
        body: 'Entregas pequeñas, feedback temprano y mejora continua. Los requisitos cambian; el proceso tiene que estar preparado para ello.',
        proof:
          'Airbus DS: estandarizamos el flujo de trabajo del departamento con metodologías ágiles.',
      },
    },
  },
  stack: {
    title: 'Stack',
    intro:
      'Las tecnologías con las que tengo más experiencia, y las que he usado en mis proyectos.',
    highlights: {
      react: {
        name: 'React',
        body: 'Mi base para interfaces: componentes reutilizables, estado predecible y rendimiento cuidado. También React Native y Expo para móvil.',
      },
      typescript: {
        name: 'TypeScript',
        body: 'Tipos como documentación viva y como red de seguridad para refactorizar sin miedo.',
      },
      three: {
        name: 'Three.js',
        body: 'Visualización 3D en la web, desde escenas interactivas hasta shaders a medida como los de esta página.',
      },
      django: {
        name: 'Django REST Framework',
        body: 'APIs robustas y bien estructuradas, con autenticación, permisos y un panel de administración desde el primer día.',
      },
    },
    groupsTitle: 'Todo el stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Datos',
      quality: 'Calidad y herramientas',
      other: '3D y otros',
    },
  },
  projects: {
    title: 'Proyectos',
    intro: 'Una selección de proyectos, contados como casos de estudio.',
    labels: {
      client: 'Cliente',
      role: 'Mi papel',
      problem: 'Problema',
      solution: 'Solución',
      decisions: 'Decisiones clave',
      outcome: 'Resultado',
      stack: 'Stack',
      demo: 'Ver web',
      repo: 'Código',
      caseStudy: 'Ver caso de estudio',
    },
    items: {
      entescultor: {
        name: 'Entescultor',
        tagline: 'Aplicación web del escultor Indalecio Pérez Entrena.',
        client: 'Indalecio Pérez Entrena, escultor',
        role: 'Diseño del frontend y desarrollo full-stack',
        problem:
          'El escultor necesitaba un espacio propio en internet para mostrar su obra y su trayectoria con la calidad visual que merecen las piezas.',
        solution:
          'Una aplicación web con un frontend en React y Next.js y una API en Node.js y Express que sirve el contenido desde MongoDB.',
        decisions: [
          'Next.js para tener buenas métricas de carga y SEO en un sitio orientado a mostrar imágenes.',
          'MongoDB con Mongoose: un modelo de documentos flexible encaja con obras que tienen atributos distintos entre sí.',
          'Diseño del frontend a medida, centrado en que la obra sea la protagonista.',
        ],
        outcome: 'En producción en entescultor.com.',
        caseStudy: {
          summary:
            'Entescultor es la segunda versión de la web del escultor Indalecio Pérez Entrena. Sustituye a la web original, hecha en PHP, por un frontend en Next.js y una API propia en Express, y añade un panel de gestión para mantener series, obras, artículos, eventos y críticas sin tocar código.',
          screenshots: {
            home: {
              alt: 'Portada de entescultor.com: el nombre del escultor sobre un dibujo a lápiz en fondo oscuro, con el botón «Iniciar recorrido».',
              caption: 'Portada. Un recorrido guiado lleva por las series y obras del autor.',
            },
            series: {
              alt: 'Página de series con la serie Fragmentos: una escultura de mármol y acero junto al nombre de la serie.',
              caption: 'Series. Cada serie ocupa una pantalla y se recorren deslizando.',
            },
            work: {
              alt: 'Obra Victoria de la serie Fragmentos: talla en madera de pino y acero, con su material y sus dimensiones, 180 × 60 × 80.',
              caption:
                'Obra. Ficha con material y dimensiones, y un carrusel con varias fotos de la pieza.',
            },
            mobile: {
              alt: 'Portada de entescultor.com en un móvil, con la navegación plegada en un menú.',
              caption: 'Móvil. La navegación se pliega en un menú.',
            },
          },
          architecture: {
            intro:
              'Dos proyectos desplegados por separado en Vercel: el frontend y la API. Los datos viven en MongoDB y las imágenes en Cloudinary.',
            tiers: [
              {
                title: 'Frontend · Vercel',
                items: [
                  {
                    name: 'Next.js 13 (App Router) y React 18',
                    detail:
                      'Grupos de rutas para la web pública, el panel de gestión y la recuperación de contraseña.',
                  },
                  { name: 'Axios', detail: 'Un servicio por recurso que habla con la API.' },
                ],
              },
              {
                title: 'API · función serverless en Vercel',
                items: [
                  {
                    name: 'Express 4',
                    detail:
                      'Un router por recurso: series, obras, autor, artículos, eventos, críticas, usuarios y login.',
                  },
                  {
                    name: 'JWT y bcrypt',
                    detail: 'Login del panel y middleware que protege las rutas de escritura.',
                  },
                ],
              },
              {
                title: 'Servicios',
                items: [
                  {
                    name: 'MongoDB con Mongoose',
                    detail: 'Modelos por recurso; las obras referencian su serie.',
                  },
                  { name: 'Cloudinary', detail: 'Almacén y CDN de todas las imágenes.' },
                  {
                    name: 'Gmail SMTP con Nodemailer',
                    detail: 'Correo de recuperación de contraseña.',
                  },
                ],
              },
            ],
            flows: [
              'El navegador pide el contenido a la API en JSON y lo pinta con React.',
              'El panel de gestión envía altas y cambios con el token JWT en la cabecera Authorization.',
              'Las imágenes se suben desde el navegador directamente a Cloudinary; la API solo guarda la URL.',
              'La API lee y escribe en MongoDB con Mongoose, y une cada obra con su serie con populate.',
              'Para recuperar la contraseña, la API envía por correo un enlace con un token que caduca en una hora.',
            ],
          },
          challenges: [
            {
              title: 'Imágenes en un servidor sin disco',
              body: 'La primera versión guardaba las imágenes con Multer en una carpeta de la API. Al desplegarla como función serverless en Vercel, ese disco no persiste entre peticiones. Pasé el almacenamiento a Cloudinary y la subida al navegador, así la API no recibe archivos pesados y solo guarda URLs.',
            },
            {
              title: 'Contenido que se mantiene sin programar',
              body: 'Un panel de gestión con login (contraseñas con bcrypt y un JWT de un día) para crear, editar y borrar cada tipo de contenido. Las rutas de escritura pasan por un middleware que comprueba el token, y la contraseña se puede recuperar por correo.',
            },
            {
              title: 'Relaciones en una base de documentos',
              body: 'Las obras pertenecen a series y cada obra tiene atributos distintos. MongoDB da esa flexibilidad, y con populate de Mongoose cada obra llega con el nombre y la imagen de su serie, el equivalente a un JOIN.',
            },
            {
              title: 'Sustituir una web que ya existía',
              body: 'La web anterior tenía sus propias URLs. Una redirección permanente de /inicio.php a la portada evita enlaces rotos y conserva el posicionamiento.',
            },
          ],
          differently: [
            'TypeScript en el frontend y en la API, y validación de cada petición con un esquema (por ejemplo, Zod).',
            'Un único PATCH por recurso en lugar de un PUT por campo (título, alto, ancho…).',
            'Rutas sin ambigüedad: GET /obras/:serie y GET /obras/:id comparten patrón, así que Express nunca llega a la segunda.',
            'Tests de la API con Supertest, tests end-to-end con Playwright y CI desde el primer día.',
            'Server Components y next/image para cargar el contenido en el servidor y servir imágenes optimizadas.',
          ],
        },
      },
      matematicas: {
        name: 'Matemáticas',
        tagline:
          'Plataforma de ejercicios de matemáticas en PDF del profesor Juan Manuel Rubio Muñoz.',
        client: 'Juan Manuel Rubio Muñoz, profesor de matemáticas',
        role: 'Diseño y desarrollo',
        problem:
          'El profesor necesitaba una forma sencilla de poner sus ejercicios en PDF a disposición de su alumnado.',
        solution:
          'Una plataforma web donde el profesor publica sus hojas, en PDF o en LaTeX, organizadas por categorías, cursos y etiquetas. El alumnado las busca, ve una vista previa y las descarga.',
        decisions: [
          'Supabase para el login y la base de datos, con seguridad por filas (RLS) en PostgreSQL: el navegador lee el catálogo directamente y solo los administradores pueden escribir.',
          'Funciones serverless en Vercel para todo lo que necesita secretos: subir, descargar y compilar LaTeX.',
          'Los PDF en Cloudflare R2, detrás de una capa de almacenamiento que también funciona con disco local o Supabase Storage.',
        ],
        outcome: 'En uso, en fase de pruebas mientras el profesor añade el catálogo poco a poco.',
        caseStudy: {
          summary:
            'Matemáticas es la plataforma donde el profesor Juan Manuel Rubio Muñoz publica sus hojas de ejercicios. El alumnado navega por categorías y cursos, filtra por dificultad o tiempo, guarda favoritos y descarga los PDF con su cuenta. La web ya está en uso, en fase de pruebas mientras el profesor va subiendo el catálogo poco a poco.',
          screenshotsNote:
            'Las capturas usan datos de ejemplo: el catálogo real se está completando y el acceso está restringido durante las pruebas.',
          screenshots: {
            home: {
              alt: 'Portada de Matemáticas: el título «Ejercicios de Matemáticas» sobre una cuadrícula en 3D con símbolos matemáticos flotando, un buscador y el selector de curso.',
              caption:
                'Portada. Símbolos en 3D sobre una cuadrícula, buscador y selector del curso del alumno.',
            },
            category: {
              alt: 'Categoría Cálculo con sus subcategorías (Límites, Derivadas, Integrales) y tarjetas de documentos con curso, dificultad, tiempo, etiquetas y descargas.',
              caption:
                'Categoría. Árbol de subcategorías y documentos con curso, dificultad, tiempo estimado y etiquetas.',
            },
            document: {
              alt: 'Página del documento «Derivadas: regla de la cadena» con sus datos y un visor que muestra la página 1 de 2 de vista previa, de un total de 6.',
              caption:
                'Documento. El visor solo enseña una vista previa (2 de 6 páginas); el PDF completo se descarga con una cuenta.',
            },
            mobile: {
              alt: 'Portada de Matemáticas en un móvil, con el selector de curso, el título y el buscador.',
              caption: 'Móvil. La misma portada, con la navegación en un menú.',
            },
          },
          architecture: {
            intro:
              'Una SPA en React desplegada en Vercel junto a sus funciones serverless. Supabase pone el login y la base de datos, y los archivos viven en Cloudflare R2.',
            tiers: [
              {
                title: 'Frontend · Vercel',
                items: [
                  {
                    name: 'React 19, TypeScript y Vite',
                    detail:
                      'React Router para la web pública, el área del alumno y el panel de administración.',
                  },
                  {
                    name: 'TanStack Query',
                    detail: 'Un hook por recurso, con caché, sobre una capa de servicios.',
                  },
                  {
                    name: 'Tailwind CSS y shadcn/ui',
                    detail: 'Componentes accesibles sobre Radix, con tema claro y oscuro.',
                  },
                  {
                    name: 'react-pdf y Three.js',
                    detail: 'El visor de PDF y el fondo en 3D de la portada.',
                  },
                ],
              },
              {
                title: 'API · funciones serverless en Vercel',
                items: [
                  {
                    name: 'Subida, descarga y vista previa',
                    detail:
                      'Comprueban el token de Supabase y, para escribir, que el usuario sea administrador.',
                  },
                  {
                    name: 'Compilación de LaTeX',
                    detail:
                      'Envía el proyecto a un servicio de compilación y guarda el PDF resultante.',
                  },
                  {
                    name: 'SEO',
                    detail:
                      'Sitemap dinámico y vista previa de cada documento al compartir el enlace.',
                  },
                ],
              },
              {
                title: 'Servicios',
                items: [
                  {
                    name: 'Supabase',
                    detail: 'Login con correo o Google y PostgreSQL con seguridad por filas (RLS).',
                  },
                  {
                    name: 'Cloudflare R2',
                    detail: 'Los PDF y los proyectos LaTeX, servidos con enlaces firmados.',
                  },
                  { name: 'Resend', detail: 'Avisos por correo de documentos nuevos.' },
                ],
              },
            ],
            flows: [
              'El navegador lee categorías, cursos, etiquetas y documentos directamente de Supabase con la clave pública; las políticas RLS solo permiten leer el catálogo y reservan la escritura a los administradores.',
              'Para el visor, la API devuelve un enlace firmado que caduca a los 30 minutos, y el visor enseña solo las primeras páginas: 2 si el documento tiene menos de 10, o el 20 %.',
              'Al descargar, la API comprueba la sesión, suma la descarga y la guarda en el historial del alumno.',
              'El profesor sube un PDF o un proyecto LaTeX comprimido desde el panel; si es LaTeX, la API lo compila y guarda el PDF en R2.',
              'Al publicar un documento, se avisa por correo a quien tenga en favoritos su categoría, una categoría superior o su curso.',
              'Si el enlace de un documento lo pide WhatsApp, LinkedIn u otro bot, Vercel lo reconoce por el user-agent y sirve una página con su título y descripción.',
            ],
          },
          challenges: [
            {
              title: 'Políticas de acceso que se llamaban a sí mismas',
              body: 'Para saber si alguien es administrador, las políticas RLS consultaban la tabla de perfiles, y la propia tabla de perfiles tenía una política así: PostgreSQL entraba en recursión infinita. Lo resolví con una función is_admin() con SECURITY DEFINER, que consulta la tabla sin pasar por sus políticas, y la uso en todas las de escritura.',
            },
            {
              title: 'Abrir la web poco a poco',
              body: 'El catálogo se está completando y la web no podía abrirse a todo el mundo de golpe. Un modo de pruebas con lista de correos permitidos se comprueba tanto en el frontend como en la API, y se activa o desactiva con una variable de entorno, sin tocar código.',
            },
            {
              title: 'Almacenamiento intercambiable',
              body: 'Una capa con la misma interfaz (subir, leer, borrar, listar y enlace firmado) y tres implementaciones: disco local, Cloudflare R2 y Supabase Storage. En desarrollo no hace falta ninguna credencial de la nube, y cambiar de proveedor es cambiar una variable.',
            },
            {
              title: 'Una SPA que se comparte bien',
              body: 'Una SPA no tiene título ni descripción hasta que se ejecuta JavaScript, así que al compartir un documento se vería una tarjeta vacía. Una regla de Vercel detecta los bots por el user-agent y les sirve una función que genera las etiquetas Open Graph de ese documento.',
            },
            {
              title: 'Categorías sin límite de profundidad',
              body: 'Cada categoría apunta a su padre, así que el árbol puede tener los niveles que el profesor necesite. Filtrar una categoría incluye sus descendientes, y los avisos de novedades suben por la cadena para llegar a quien sigue una categoría superior.',
            },
          ],
          differently: [
            'Tests desde el principio, con Vitest para la lógica y Playwright para los flujos, y CI en cada cambio.',
            'Tipos generados desde el esquema de Supabase en lugar de escritos a mano.',
            'Búsqueda de texto completo en PostgreSQL en lugar de traer 200 documentos y filtrarlos en el navegador.',
            'Diseñar las políticas RLS con is_admin() desde la primera migración, en lugar de corregirlas después.',
          ],
        },
      },
      sendadigital: {
        name: 'SendaDigital',
        tagline: 'Web de senderismo con visualización de rutas en 3D. Trabajo Fin de Grado.',
        client: 'Trabajo Fin de Grado · ETSIIT, Universidad de Granada',
        role: 'Análisis, diseño, desarrollo y documentación',
        problem:
          'Planificar una ruta de senderismo a partir de un mapa plano no da una idea real del desnivel ni del terreno.',
        solution:
          'Una web donde consultar y compartir rutas, con visualización del recorrido en 3D sobre el relieve.',
        decisions: [
          'Frontend en Angular y TypeScript, y API REST en FastAPI, en repositorios separados para que evolucionen de forma independiente.',
          'MySQL como base de datos relacional para usuarios, rutas y sus relaciones.',
          'Diseño previo de la interfaz en Figma y planificación en Jira por sprints.',
        ],
        outcome: 'Proyecto defendido como Trabajo Fin de Grado en 2024.',
        caseStudy: {
          summary:
            'SendaDigital es mi Trabajo Fin de Grado: una web para descubrir, publicar y compartir rutas de senderismo. Cada ruta se sube como un archivo GPX y se ve sobre un mapa 3D del relieve, con su perfil de elevación, sus estadísticas y las fotos del recorrido colocadas donde se hicieron.',
          screenshots: {},
          architecture: {
            intro:
              'Dos repositorios: un frontend en Angular con renderizado en servidor y una API en FastAPI desplegada en Render, con MySQL como base de datos.',
            tiers: [
              {
                title: 'Frontend · Angular 17',
                items: [
                  {
                    name: 'Componentes standalone y SSR',
                    detail:
                      'Renderizado en servidor con Express. Un interceptor añade el token y unos guards protegen el perfil, la nueva ruta y la edición.',
                  },
                  {
                    name: 'MapTiler SDK (MapLibre GL)',
                    detail: 'Mapa con relieve 3D a partir de un modelo digital del terreno.',
                  },
                  {
                    name: 'togeojson, Chart.js y exifr',
                    detail:
                      'Convertir el GPX, dibujar el perfil de elevación y leer la posición GPS de las fotos.',
                  },
                ],
              },
              {
                title: 'API · FastAPI en Render',
                items: [
                  {
                    name: 'Routers de usuarios, rutas y verificación',
                    detail: 'Rutas, imágenes, seguidores, perfil y registro.',
                  },
                  {
                    name: 'JWT y bcrypt',
                    detail: 'Login con python-jose y contraseñas con passlib.',
                  },
                ],
              },
              {
                title: 'Datos',
                items: [
                  {
                    name: 'MySQL',
                    detail: 'Usuarios, rutas, imágenes y relaciones de seguimiento.',
                  },
                  {
                    name: 'Archivos de la API',
                    detail: 'Los GPX y las fotos, servidos como estáticos.',
                  },
                  { name: 'Gmail SMTP', detail: 'Correo de verificación al registrarse.' },
                ],
              },
            ],
            flows: [
              'Al elegir un GPX, el navegador lo convierte a GeoJSON y calcula distancia, desnivel positivo y negativo, altitud máxima y mínima, velocidad media y tiempo estimado antes de subir nada.',
              'La ruta se envía en un formulario multipart (los datos en JSON y el GPX); la API guarda el archivo y la fila en MySQL, y suma los kilómetros al total del usuario.',
              'De cada foto, el navegador lee las coordenadas EXIF y solo acepta las tomadas cerca del trazado; la API las guarda con su posición.',
              'Al abrir una ruta, el mapa descarga su GPX, lo dibuja tramo a tramo sobre el terreno 3D y encuadra el recorrido; debajo, Chart.js pinta el perfil de elevación.',
              'Al registrarse, la API guarda el usuario de forma provisional y envía un correo con un token; al abrir el enlace, la cuenta queda creada.',
              'El inicio muestra las rutas de los usuarios que sigues, y el explorador las sitúa todas en el mapa.',
            ],
          },
          challenges: [
            {
              title: 'Del GPX al relieve en 3D',
              body: 'Un GPX es XML con puntos de latitud, longitud y altitud. Lo convierto a GeoJSON en el navegador y lo dibujo sobre un mapa con un modelo digital del terreno, con la cámara inclinada; el mapa se ajusta y se limita al área de la ruta para que no se pierda.',
            },
            {
              title: 'Estadísticas sin esperar al servidor',
              body: 'La distancia sale de sumar la fórmula del haversine entre cada par de puntos, y el desnivel, de acumular las subidas y las bajadas. Todo se calcula en el navegador al elegir el archivo, así el usuario ve los datos de su ruta antes de publicarla.',
            },
            {
              title: 'Rutas que empiezan en el mismo sitio',
              body: 'Muchas rutas salen del mismo aparcamiento, y en el explorador sus marcadores quedaban uno encima de otro. Al guardar una ruta, si ya hay otra en ese punto, la API desplaza el marcador alrededor del original, ampliando el radio en cada vuelta, hasta encontrar un hueco libre.',
            },
            {
              title: 'Fotos en su lugar del recorrido',
              body: 'Las fotos del móvil guardan su posición GPS en los metadatos EXIF. Con exifr la leo antes de subirlas, descarto las que están lejos del trazado y coloco el resto en el mapa donde se hicieron.',
            },
          ],
          differently: [
            'Recalcular las estadísticas en el servidor a partir del GPX, en lugar de fiarse de las que envía el navegador.',
            'Guardar los GPX y las fotos en un almacenamiento de objetos (S3 o R2): en el plan gratuito de Render el disco no persiste entre despliegues.',
            'Un ORM con migraciones y un pool de conexiones, en lugar de SQL a mano y una conexión nueva por consulta.',
            'Consultas geográficas con índices espaciales para buscar rutas por zona.',
            'CORS limitado al dominio del frontend, y tests de la API con pytest y de los flujos con Playwright, con CI.',
          ],
        },
      },
    },
    caseStudy: {
      back: 'Volver a proyectos',
      screenshotsTitle: 'Capturas',
      architectureTitle: 'Arquitectura',
      flowsTitle: 'Cómo fluyen los datos',
      challengesTitle: 'Retos técnicos',
      differentlyTitle: 'Qué haría diferente hoy',
      stackTitle: 'Stack',
      openImage: 'Abrir la captura a tamaño completo',
    },
  },
  play: {
    title: 'Tu nombre en arcilla',
    intro:
      'Escribe tu nombre (o el de quien quieras) y mira cómo las bolitas lo moldean. Después puedes compartir el enlace.',
    label: 'Texto',
    placeholder: 'Tu nombre',
    submit: 'Moldear',
    copy: 'Copiar enlace',
    copied: '¡Enlace copiado!',
    copyFallback: 'Copia este enlace:',
    noWebgl: 'Tu navegador no permite la escena 3D, así que aquí va en letras normales.',
  },
  contact: {
    title: 'Hablemos',
    intro: '¿Tienes un proyecto, una oferta o simplemente quieres hablar de software? Escríbeme.',
    name: 'Tu nombre',
    email: 'Tu email',
    message: 'Tu mensaje',
    submit: 'Enviar',
    sending: 'Enviando…',
    sent: '¡Mensaje enviado! Te responderé lo antes posible.',
    error: 'No se ha podido enviar. Inténtalo de nuevo o escríbeme a',
    or: 'O encuéntrame en',
    availability: 'Híbrido en Sevilla o remoto.',
  },
  terminal: {
    title: 'Terminal',
    welcome: 'Hola 👋 Escribe help para ver los comandos (Tab completa, ↑ ↓ recorre el historial).',
    label: 'Comando',
    close: 'Cerrar terminal',
    helpTitle: 'Comandos disponibles:',
    help: {
      help: 'esta ayuda',
      whoami: 'quién soy, en cinco líneas',
      about: 'ir a Sobre mí',
      experience: 'ir a Experiencia',
      principles: 'ir a Principios',
      stack: 'ir a Stack',
      projects: 'ir a Proyectos',
      certifications: 'ir a Certificaciones',
      play: 'ir a Juega',
      contact: 'ir a Contacto',
      cv: 'abrir el CV',
      lang: 'cambiar de idioma (lang en)',
      theme: 'tema claro u oscuro (theme dark)',
      time: 'luz según la hora (time night, time auto)',
      sound: 'sonido (sound on)',
      pause: 'pausar o reanudar la escena',
      clay: 'moldear un texto en arcilla (clay Hola)',
      linkedin: 'abrir mi LinkedIn',
      github: 'abrir mi GitHub',
      email: 'escribirme un correo',
      'sudo hire carlos': '🤫',
      clear: 'limpiar la pantalla',
      exit: 'cerrar la terminal',
    },
    whoami: [
      'Carlos Pérez Cruz · Ingeniero de software full-stack',
      'Ahora: CT Ingenieros, para Airbus Defence and Space',
      'Stack: React · TypeScript · Three.js · Django REST Framework',
      'Formación: Ingeniería Informática (UGR) · Three.js Journey',
      'Sevilla · híbrido o remoto',
    ],
    hire: [
      '[sudo] contraseña para recruiter: ********',
      'Comprobando experiencia… ok',
      'Comprobando ganas de aprender… ok',
      '¡Contratación autorizada! Te llevo a Contacto ✈️',
    ],
    unknown: (command) => `${command}: comando no encontrado. Prueba con help.`,
    usage: (usage) => `Uso: ${usage}`,
    going: (target) => `→ ${target}`,
    done: 'Hecho.',
  },
  footer: {
    built: 'Hecho con React, TypeScript y Three.js.',
    source: 'Código fuente',
    rights: 'Carlos Pérez Cruz',
  },
  shapes: {
    pile: 'Un montón de bolitas de arcilla.',
    initials: 'Las iniciales C.P formadas con bolitas de arcilla.',
    desk: 'Un escritorio con un portátil con código en pantalla, una taza de café y un chihuahua negro debajo.',
    plant: 'Una planta en maceta que brota.',
    aircraft: 'Un Airbus A400M y un Eurofighter volando juntos.',
    satellite: 'Un satélite con paneles solares.',
    sphere: 'Una esfera perfecta: código limpio.',
    scalable: 'Columnas de bloques que crecen: escalabilidad.',
    scaffold: 'Un andamio: estructura y mantenibilidad.',
    agileLoop: 'Un ciclo con una flecha: iteración.',
    reactAtom: 'El átomo del logo de React.',
    tsLogo: 'El logo de TypeScript.',
    threeLogo: 'El triángulo del logo de Three.js.',
    djangoLogo: 'Las letras dj de Django.',
    sculpture: 'Una escultura abstracta sobre un pedestal.',
    mathShape: 'La expresión f(x).',
    mountains: 'Un relieve de montañas con una ruta.',
    pedestal: 'Un pedestal de arcilla.',
    paperPlane: 'Un avión de papel.',
    medal: 'Una medalla con su cinta.',
  },
  shapeText: (text) => `La palabra «${text}» hecha de bolitas de arcilla.`,
  cv: {
    title: 'Currículum',
    print: 'Descargar PDF',
    back: 'Volver al portfolio',
    summaryTitle: 'Perfil',
    summary:
      'Ingeniero informático con mención en Ingeniería del Software y experiencia en desarrollo full-stack en sectores de alta exigencia como el aeroespacial. Diseño arquitecturas e interfaces, tomo requisitos e implemento frontend y backend, con especial interés por la escalabilidad, la mantenibilidad y el código limpio.',
    experienceTitle: 'Experiencia',
    projectsTitle: 'Proyectos destacados',
    skillsTitle: 'Tecnologías',
    contactTitle: 'Contacto',
  },
  howItsBuilt: {
    title: 'Cómo está hecho',
    intro:
      'Este portfolio también es un proyecto de ingeniería. Aquí tienes la escena en directo, con controles para jugar con ella, y las decisiones técnicas que hay detrás.',
    back: 'Volver al portfolio',
    panel: {
      fps: 'FPS',
      frame: 'ms/frame',
      instances: 'Bolitas',
      calls: 'Draw calls',
      triangles: 'Triángulos',
      points: 'Puntos',
    },
    labHint:
      'Usa el panel de controles para cambiar de forma, el número de bolitas o activar el modo depuración. Con «dense» y «points» puedes comparar hasta 50.000 bolitas dibujadas como partículas.',
    sections: [
      {
        title: 'Una malla, miles de bolitas',
        body: [
          'Todas las bolitas son instancias de una única esfera low-poly dibujada con InstancedMesh: una sola draw call para miles de objetos.',
          'El material es un MeshPhysicalMaterial de rugosidad alta con sheen, extendido con onBeforeCompile. Así el morphing se inyecta en el vertex shader sin reescribir la iluminación de three.js.',
        ],
      },
      {
        title: 'Formas precalculadas',
        body: [
          'Las formas se generan una sola vez en Node con MeshSurfaceSampler: 20 formas de 6.000 puntos, cuantizadas a Int16 (840 KB).',
          'El orden de los puntos es aleatorio, así que cualquier prefijo es un submuestreo uniforme: en móvil se usan menos bolitas sin cambiar nada más.',
          'En el navegador, las formas se suben a la GPU como una textura de datos y el shader las lee con texelFetch según el índice de cada instancia.',
        ],
      },
      {
        title: 'El scroll como línea de tiempo',
        body: [
          'Cada bloque de contenido declara su forma con un atributo data-shape. Un director de escena, una función pura con tests, convierte el scroll en «forma de origen, forma de destino y progreso».',
          'Cada bolita tiene su propio retraso (en parte aleatorio y en parte según su altura) y una curva de muelle, por eso las formas se construyen de abajo arriba y con rebote.',
        ],
      },
      {
        title: 'Rendimiento y accesibilidad',
        body: [
          'PerformanceMonitor baja la calidad automáticamente (bolitas, resolución y oclusión ambiental) si el dispositivo no llega.',
          'Todo el contenido es HTML real. El canvas es decorativo, respeta prefers-reduced-motion y se puede pausar. Sin WebGL, la web sigue funcionando.',
        ],
      },
    ],
    architectureTitle: 'Arquitectura',
    adrTitle: 'Registro de decisiones (ADR)',
    adrs: [
      { id: '0001', title: 'Monorepo con npm workspaces', file: '0001-monorepo-npm-workspaces.md' },
      { id: '0002', title: 'HTML primero, 3D como capa decorativa', file: '0002-html-primero.md' },
      {
        id: '0003',
        title: 'Partículas con InstancedMesh y morphing en shader',
        file: '0003-instancedmesh-morphing.md',
      },
      {
        id: '0004',
        title: 'Formas precalculadas y cuantizadas',
        file: '0004-formas-precalculadas.md',
      },
      {
        id: '0005',
        title: 'Contenido tipado en TypeScript en lugar de MDX',
        file: '0005-contenido-tipado.md',
      },
      { id: '0006', title: 'Sin backend propio', file: '0006-sin-backend.md' },
      {
        id: '0007',
        title: 'Formas de texto generadas en el navegador',
        file: '0007-formas-de-texto-en-el-navegador.md',
      },
      {
        id: '0008',
        title: 'Canvas transparente y contenido por detrás de la escena',
        file: '0008-canvas-transparente-y-capas.md',
      },
      {
        id: '0009',
        title: 'Franja 3D fija y scroll por bloques en móvil',
        file: '0009-franja-3d-en-movil.md',
      },
      {
        id: '0010',
        title: 'Pre-renderizado en el build e idioma por navegador',
        file: '0010-prerenderizado-y-idioma.md',
      },
    ],
  },
  notFound: {
    title: 'Esta forma no existe',
    body: 'La página que buscas se ha deshecho en bolitas.',
    back: 'Volver al inicio',
  },
  error: {
    title: 'Algo se ha desmoronado',
    body: 'Ha fallado algo inesperado al cargar la página. Recargar suele bastar.',
    reload: 'Recargar',
    home: 'Ir al inicio',
  },
}
