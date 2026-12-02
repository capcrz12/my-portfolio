import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Carlos Pérez · Full-stack software engineer',
    description:
      'Portfolio of Carlos Pérez, computer engineer specialised in software engineering. Full-stack web applications with React, TypeScript, Django REST Framework and Three.js.',
    locale: 'en_GB',
  },
  nav: {
    sections: {
      hero: 'Home',
      about: 'About',
      experience: 'Experience',
      principles: 'Principles',
      stack: 'Stack',
      projects: 'Projects',
      guestbook: 'Guestbook',
      contact: 'Contact',
    },
    skipToContent: 'Skip to content',
    cv: 'CV',
    howItsBuilt: 'How it’s built',
    home: 'Home',
    switchLanguage: 'Español',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
    soundOn: 'Turn sound on',
    soundOff: 'Mute',
    moldOn: 'Mould',
    moldOff: 'Stop moulding',
    pause: 'Pause animation',
    resume: 'Resume animation',
    sectionNav: 'Sections',
  },
  loader: 'Moulding',
  hero: {
    greeting: 'Hi, I’m',
    role: 'Full-stack software engineer',
    degree: 'Computer engineer · Software Engineering track',
    tagline: 'Software that scales, lasts and reads well.',
    ctaProjects: 'See projects',
    ctaCv: 'View CV',
    scrollHint: 'Scroll to mould',
  },
  about: {
    title: 'About me',
    photoAlt: 'Photo of Carlos Pérez',
    paragraphs: [
      'I’m a computer engineer who specialised in Software Engineering, and I build full-stack web applications end to end: I gather requirements, design the architecture and the interfaces, and implement both frontend and backend. When the problem calls for it, I also build 3D visualisations with Three.js.',
      'I work as a full-stack developer at CT Ingenieros, collaborating with Airbus Defence and Space in its innovation department, where we build solutions for technological challenges in the aerospace sector.',
      'My way of working is built on collaboration and adaptability: I’m comfortable both in high-pressure environments and in agile teams, and I’m always looking for ways to streamline processes and keep code maintainable for years.',
    ],
    location: 'Seville, Spain',
    availability: 'Open to hybrid roles in Seville or fully remote positions.',
  },
  experience: {
    title: 'Experience',
    items: [
      {
        company: 'CT Ingenieros',
        client: 'Airbus Defence and Space',
        role: 'Full-stack developer',
        period: 'Feb 2025 – present',
        summary:
          'Building projects for the Airbus DS innovation department, from requirements gathering to deployment.',
        highlights: [
          'Together with other teammates, drove the department’s shift from desktop applications to smooth web applications.',
          'Architecture design and frontend and backend implementation with React, TypeScript, Django REST Framework and PostgreSQL.',
          'Interactive 3D visualisations with Three.js.',
          'Standardised the department’s workflow around agile methodologies.',
        ],
        tech: ['React', 'TypeScript', 'Django REST Framework', 'PostgreSQL', 'Three.js'],
      },
      {
        company: 'ESERO Spain',
        client: 'European Space Agency (ESA)',
        role: 'Intern · educational project management',
        period: 'Feb 2024 – Sep 2024',
        summary: 'An ESA project that brings space science and technology into education.',
        highlights: [
          'Managed and organised space-science educational projects.',
          'Taught Python courses for teachers.',
          'Promoted and communicated space-science knowledge in schools.',
        ],
        tech: ['Python', 'Project management', 'Training'],
      },
    ],
    educationTitle: 'Education',
    education: {
      degree: 'BSc in Computer Engineering · Software Engineering track',
      school: 'University of Granada',
      period: '2019 – 2024',
    },
    languagesTitle: 'Languages',
    languages: ['Spanish · native', 'English · B2 (Trinity)', 'French · B1 (EOI)'],
    certificationsTitle: 'Certifications',
    certifications: [
      {
        name: 'Three.js Journey',
        issuer: 'Bruno Simon',
        date: 'December 2026',
        url: 'https://threejs-journey.com/certificate/view/53367/threejs-journey',
      },
    ],
  },
  principles: {
    title: 'Principles',
    intro: 'Four ideas that guide how I design and write software.',
    items: {
      clean: {
        title: 'Clean code',
        body: 'Code is read far more often than it is written. Clear names, small functions and no magic, so anyone on the team gets it the first time.',
        proof:
          'This portfolio: strict TypeScript, linting on every commit and typed content in two languages.',
      },
      scalable: {
        title: 'Scalability',
        body: 'Design so the system can grow without being rewritten: separated responsibilities, clear contracts between frontend and backend, and replaceable parts.',
        proof: 'SendaDigital: an Angular frontend and a FastAPI API as independent projects.',
      },
      maintainable: {
        title: 'Maintainability',
        body: 'Scaffolding first, then the building. Tests, recorded decisions and continuous integration so software survives years of change.',
        proof:
          'This portfolio: Vitest and Playwright tests, CI and architecture decision records (ADRs).',
      },
      agile: {
        title: 'Iterate as a team',
        body: 'Small deliveries, early feedback and continuous improvement. Requirements change; the process has to be ready for it.',
        proof: 'Airbus DS: we standardised the department’s workflow around agile methodologies.',
      },
    },
  },
  stack: {
    title: 'Stack',
    intro:
      'The technologies I have the most experience with, and the ones I’ve used in my projects.',
    highlights: {
      react: {
        name: 'React',
        body: 'My foundation for interfaces: reusable components, predictable state and careful performance. Also React Native and Expo for mobile.',
      },
      typescript: {
        name: 'TypeScript',
        body: 'Types as living documentation and as a safety net to refactor without fear.',
      },
      three: {
        name: 'Three.js',
        body: '3D on the web, from interactive scenes to custom shaders like the ones on this page.',
      },
      django: {
        name: 'Django REST Framework',
        body: 'Robust, well-structured APIs with authentication, permissions and an admin panel from day one.',
      },
    },
    groupsTitle: 'The whole stack',
    groups: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Data',
      quality: 'Quality and tooling',
      other: '3D and more',
    },
  },
  projects: {
    title: 'Projects',
    intro: 'A selection of projects, told as case studies.',
    labels: {
      client: 'Client',
      role: 'My role',
      problem: 'Problem',
      solution: 'Solution',
      decisions: 'Key decisions',
      outcome: 'Outcome',
      stack: 'Stack',
      demo: 'Visit site',
      repo: 'Code',
    },
    items: {
      entescultor: {
        name: 'Entescultor',
        tagline: 'Web application for the sculptor Indalecio Pérez Entrena.',
        client: 'Indalecio Pérez Entrena, sculptor',
        role: 'Frontend design and full-stack development',
        problem:
          'The sculptor needed his own place on the web to show his work and career with the visual quality the pieces deserve.',
        solution:
          'A web application with a React and Next.js frontend and a Node.js and Express API serving content from MongoDB.',
        decisions: [
          'Next.js for good loading metrics and SEO on an image-driven site.',
          'MongoDB with Mongoose: a flexible document model suits artworks with different attributes.',
          'A bespoke frontend design where the artwork is always the star.',
        ],
        outcome: 'Live at entescultor.com.',
      },
      matematicas: {
        name: 'Matemáticas',
        tagline: 'Maths exercises platform for teacher Juan Manuel Rubio Muñoz.',
        client: 'Juan Manuel Rubio Muñoz, maths teacher',
        role: 'Design and development',
        problem:
          'The teacher needed a simple way to make his PDF exercises available to his students.',
        solution:
          'A light, fast web application deployed on Vercel that organises and serves the PDF exercises.',
        decisions: [
          'A Vite SPA: near-instant loading and static hosting with no server to maintain.',
          'Careful typography so reading is comfortable.',
        ],
        outcome: 'Live and used by students.',
      },
      sendadigital: {
        name: 'SendaDigital',
        tagline: 'Hiking website with 3D route visualisation. Bachelor’s thesis.',
        client: 'Bachelor’s thesis · ETSIIT, University of Granada',
        role: 'Analysis, design, development and documentation',
        problem: 'Planning a hike from a flat map gives no real sense of elevation or terrain.',
        solution:
          'A website to browse and share routes, with the track visualised in 3D over the terrain.',
        decisions: [
          'Angular and TypeScript frontend and a FastAPI REST API, in separate repositories so they can evolve independently.',
          'MySQL as a relational database for users, routes and their relationships.',
          'Interface designed first in Figma and planned in Jira sprints.',
        ],
        outcome: 'Defended as my bachelor’s thesis in 2024.',
      },
    },
  },
  guestbook: {
    title: 'Guestbook',
    intro:
      'Leave your clay bead. Every visit joins a collective sculpture that grows little by little.',
    name: 'Name',
    message: 'Message (optional)',
    color: 'Colour',
    colors: { terracotta: 'Terracotta', sage: 'Sage', lavender: 'Lavender', mustard: 'Mustard' },
    submit: 'Throw my bead',
    sending: 'Throwing…',
    thanks: 'Thank you! Your bead is now part of the sculpture.',
    pending: 'Your bead will appear for everyone once I’ve reviewed it.',
    error: 'It couldn’t be sent. Please try again in a while.',
    demoNotice:
      'Demo mode: the backend isn’t connected, so your bead is only saved in this browser.',
    count: (n) => (n === 1 ? '1 bead in the sculpture' : `${n} beads in the sculpture`),
    recent: 'Latest visits',
    empty: 'No visits yet. Be the first!',
  },
  contact: {
    title: 'Let’s talk',
    intro: 'Got a project, a role or just want to talk software? Drop me a line.',
    name: 'Your name',
    message: 'Your message',
    submit: 'Send',
    sent: 'Your email client has opened with the message ready to send.',
    or: 'Or find me on',
    availability: 'Hybrid in Seville or remote.',
  },
  footer: {
    built: 'Built with React, TypeScript and Three.js.',
    source: 'Source code',
    rights: 'Carlos Pérez Cruz',
  },
  shapes: {
    pile: 'A heap of clay beads.',
    initials: 'The initials C.P made of clay beads.',
    desk: 'A desk with a laptop showing code, a cup of coffee and a little black chihuahua underneath.',
    plant: 'A potted plant sprouting.',
    aircraft: 'An Airbus A400M and a Eurofighter flying side by side.',
    satellite: 'A satellite with solar panels.',
    sphere: 'A perfect sphere: clean code.',
    scalable: 'Growing columns of blocks: scalability.',
    scaffold: 'Scaffolding: structure and maintainability.',
    agileLoop: 'A loop with an arrow: iteration.',
    reactAtom: 'The atom from the React logo.',
    tsLogo: 'The TypeScript logo.',
    threeLogo: 'The triangle from the Three.js logo.',
    djangoLogo: 'The letters dj from Django.',
    sculpture: 'An abstract sculpture on a plinth.',
    mathShape: 'The expression f(x).',
    mountains: 'Mountain terrain with a route.',
    pedestal: 'A plinth for the collective sculpture.',
    paperPlane: 'A paper plane.',
  },
  cv: {
    title: 'Résumé',
    print: 'Download PDF',
    back: 'Back to portfolio',
    summaryTitle: 'Profile',
    summary:
      'Computer engineer with a Software Engineering track and full-stack experience in demanding sectors such as aerospace. I design architectures and interfaces, gather requirements and implement frontend and backend, with a strong focus on scalability, maintainability and clean code.',
    experienceTitle: 'Experience',
    projectsTitle: 'Selected projects',
    skillsTitle: 'Technologies',
    contactTitle: 'Contact',
  },
  howItsBuilt: {
    title: 'How it’s built',
    intro:
      'This portfolio is an engineering project too. Here’s the live scene, with controls to play with it, and the technical decisions behind it.',
    back: 'Back to portfolio',
    panel: {
      fps: 'FPS',
      frame: 'ms/frame',
      instances: 'Beads',
      calls: 'Draw calls',
      triangles: 'Triangles',
      points: 'Points',
    },
    labHint:
      'Use the control panel to switch shapes, change the number of beads or turn on debug mode. With “dense” and “points” you can compare up to 50,000 beads drawn as particles.',
    sections: [
      {
        title: 'One mesh, thousands of beads',
        body: [
          'Every bead is an instance of a single low-poly sphere drawn with InstancedMesh: one draw call for thousands of objects.',
          'The material is a high-roughness MeshPhysicalMaterial with sheen, extended with onBeforeCompile, so the morphing is injected into the vertex shader without rewriting three.js lighting.',
        ],
      },
      {
        title: 'Pre-baked shapes',
        body: [
          'Shapes are generated once in Node with MeshSurfaceSampler: 19 shapes of 6,000 points, quantised to Int16 (798 KB).',
          'Point order is random, so any prefix is a uniform subsample: mobile uses fewer beads without changing anything else.',
          'In the browser the shapes are uploaded to the GPU as a data texture, and the shader reads them with texelFetch using each instance’s index.',
        ],
      },
      {
        title: 'Scroll as a timeline',
        body: [
          'Each content block declares its shape with a data-shape attribute. A scene director, a pure, tested function, turns scroll into “source shape, target shape and progress”.',
          'Each bead has its own delay (partly random, partly based on its height) and a spring curve, which is why shapes build up from the bottom with a bounce.',
        ],
      },
      {
        title: 'Performance and accessibility',
        body: [
          'PerformanceMonitor automatically lowers quality (beads, resolution and ambient occlusion) when the device can’t keep up.',
          'All content is real HTML. The canvas is decorative, respects prefers-reduced-motion and can be paused. Without WebGL the site still works.',
        ],
      },
      {
        title: 'Guestbook',
        body: [
          'A Django REST Framework API with pre-moderation, per-IP rate limiting, a language filter and Cloudflare Turnstile.',
          'Approved visits take pre-computed slots on the CP monogram, from the bottom up, so the sculpture grows with every visit.',
        ],
      },
    ],
    architectureTitle: 'Architecture',
    adrTitle: 'Architecture decision records (ADR)',
    adrs: [
      {
        id: '0001',
        title: 'Monorepo with npm workspaces',
        file: '0001-monorepo-npm-workspaces.md',
      },
      { id: '0002', title: 'HTML first, 3D as a decorative layer', file: '0002-html-primero.md' },
      {
        id: '0003',
        title: 'Particles with InstancedMesh and shader morphing',
        file: '0003-instancedmesh-morphing.md',
      },
      { id: '0004', title: 'Pre-baked, quantised shapes', file: '0004-formas-precalculadas.md' },
      {
        id: '0005',
        title: 'Typed TypeScript content instead of MDX',
        file: '0005-contenido-tipado.md',
      },
      {
        id: '0006',
        title: 'Guestbook with DRF and pre-moderation',
        file: '0006-libro-de-visitas-drf.md',
      },
    ],
  },
  notFound: {
    title: 'This shape doesn’t exist',
    body: 'The page you’re looking for has crumbled into beads.',
    back: 'Back home',
  },
}
