import type { Content } from './types'

export const es: Content = {
  meta: {
    title: 'Carlos Pérez · Ingeniero de software full-stack',
    description:
      'Portfolio de Carlos Pérez, ingeniero informático especializado en ingeniería del software. Aplicaciones web full-stack con React, TypeScript, Django REST Framework y Three.js.',
    locale: 'es_ES',
  },
  nav: {
    sections: {
      hero: 'Inicio',
      about: 'Sobre mí',
      experience: 'Experiencia',
      principles: 'Principios',
      stack: 'Stack',
      projects: 'Proyectos',
      guestbook: 'Libro de visitas',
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
    sectionNav: 'Secciones',
  },
  loader: 'Moldeando',
  hero: {
    greeting: 'Hola, soy',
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
    certifications: [
      {
        name: 'Three.js Journey',
        issuer: 'Bruno Simon',
        date: 'Diciembre 2026',
        url: 'https://threejs-journey.com/certificate/view/53367/threejs-journey',
      },
    ],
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
        proof: 'Este portfolio: tests con Vitest y Playwright, CI y registro de decisiones (ADR).',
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
      },
      matematicas: {
        name: 'Matemáticas',
        tagline: 'Plataforma de ejercicios de matemáticas del profesor Juan Manuel Rubio Muñoz.',
        client: 'Juan Manuel Rubio Muñoz, profesor de matemáticas',
        role: 'Diseño y desarrollo',
        problem:
          'El profesor necesitaba una forma sencilla de poner sus ejercicios en PDF a disposición de su alumnado.',
        solution:
          'Una aplicación web ligera y rápida, desplegada en Vercel, que organiza y sirve los ejercicios en PDF.',
        decisions: [
          'SPA con Vite: carga casi instantánea y despliegue estático sin servidor que mantener.',
          'Diseño tipográfico cuidado para que la lectura sea cómoda.',
        ],
        outcome: 'En producción y en uso por el alumnado.',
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
      },
    },
  },
  guestbook: {
    title: 'Libro de visitas',
    intro:
      'Deja tu bolita de arcilla. Cada visita se suma a una escultura colectiva que va creciendo poco a poco.',
    name: 'Nombre',
    message: 'Mensaje (opcional)',
    color: 'Color',
    colors: { terracotta: 'Terracota', sage: 'Salvia', lavender: 'Lavanda', mustard: 'Mostaza' },
    submit: 'Lanzar mi bolita',
    sending: 'Lanzando…',
    thanks: '¡Gracias! Tu bolita ya está en la escultura.',
    pending: 'Tu bolita aparecerá para todos cuando la revise.',
    error: 'No se ha podido enviar. Inténtalo de nuevo en un rato.',
    demoNotice:
      'Modo demo: el backend no está conectado y tu bolita solo se guarda en este navegador.',
    count: (n) => (n === 1 ? '1 bolita en la escultura' : `${n} bolitas en la escultura`),
    recent: 'Últimas visitas',
    empty: 'Todavía no hay visitas. ¡Sé la primera persona!',
  },
  contact: {
    title: 'Hablemos',
    intro: '¿Tienes un proyecto, una oferta o simplemente quieres hablar de software? Escríbeme.',
    name: 'Tu nombre',
    message: 'Tu mensaje',
    submit: 'Enviar',
    sent: 'Se ha abierto tu cliente de correo con el mensaje listo para enviar.',
    or: 'O encuéntrame en',
    availability: 'Híbrido en Sevilla o remoto.',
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
    pedestal: 'Un pedestal para la escultura colectiva.',
    paperPlane: 'Un avión de papel.',
  },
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
          'Las formas se generan una sola vez en Node con MeshSurfaceSampler: 19 formas de 6.000 puntos, cuantizadas a Int16 (798 KB).',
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
      {
        title: 'Libro de visitas',
        body: [
          'Una API en Django REST Framework con moderación previa, limitación de peticiones por IP, filtro de lenguaje y Cloudflare Turnstile.',
          'Las visitas aprobadas ocupan huecos precalculados sobre el monograma CP, de abajo arriba, así que la escultura crece con cada visita.',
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
      {
        id: '0006',
        title: 'Libro de visitas con DRF y moderación previa',
        file: '0006-libro-de-visitas-drf.md',
      },
    ],
  },
  notFound: {
    title: 'Esta forma no existe',
    body: 'La página que buscas se ha deshecho en bolitas.',
    back: 'Volver al inicio',
  },
}
