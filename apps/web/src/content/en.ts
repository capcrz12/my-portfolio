import type { DayPart } from '../lib/timeOfDay'
import type { Content } from './types'

const HELLO: Record<DayPart, string> = {
  morning: 'Good morning',
  afternoon: 'Good afternoon',
  sunset: 'Good evening',
  night: 'Good evening',
}
const hello = (part: DayPart | null) => (part ? HELLO[part] : 'Hi')

export const en: Content = {
  meta: {
    title: 'Carlos Pérez · Full-stack software engineer',
    description:
      'Portfolio of Carlos Pérez, computer engineer specialised in software engineering. Full-stack web applications with React, TypeScript, Django REST Framework and Three.js.',
    locale: 'en_GB',
    ogImageAlt:
      'Portfolio cover: the name Carlos Pérez next to the initials C.P made of clay beads.',
  },
  nav: {
    sections: {
      hero: 'Home',
      about: 'About',
      experience: 'Experience',
      principles: 'Principles',
      stack: 'Stack',
      projects: 'Projects',
      certifications: 'Certifications',
      play: 'Play',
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
    terminal: 'Open terminal (Ctrl+K)',
    readMore: 'Read more',
    readLess: 'Show less',
    sectionNav: 'Sections',
  },
  loader: 'Moulding',
  hero: {
    greeting: (part) => `${hello(part)}, I’m`,
    personalGreeting: (company, part) => `${hello(part)}, ${company} team 👋 I’m`,
    forCompany: (company) => `for ${company}`,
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
    certificationsLink: (count) => `See all ${count} certifications`,
  },
  certifications: {
    title: 'Still learning',
    intro:
      'Courses I have completed, each with a verifiable badge. Right now: AI-assisted development with Claude, and 3D graphics on the web.',
    issuers: {
      claudeAcademy: 'Claude Academy · Anthropic',
      ciscoNetworkingAcademy: 'Cisco Networking Academy',
      threejsJourney: 'Three.js Journey · Bruno Simon',
    },
    verify: 'Verify',
    issued: (date) =>
      new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(date),
      ),
    badgeAlt: (name) => `${name} course badge`,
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
          'This portfolio: Vitest tests, CI with GitHub Actions and architecture decision records (ADRs).',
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
      caseStudy: 'Read the case study',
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
        caseStudy: {
          summary:
            'Entescultor is the second version of sculptor Indalecio Pérez Entrena’s website. It replaces the original PHP site with a Next.js frontend and a custom Express API, and adds an admin panel to manage series, works, articles, events and reviews without touching code.',
          screenshots: {
            home: {
              alt: 'entescultor.com home page: the sculptor’s name over a pencil drawing on a dark background, with a “Start tour” button.',
              caption: 'Home. A guided tour walks through the artist’s series and works.',
            },
            series: {
              alt: 'Series page showing the Fragmentos series: a marble and steel sculpture next to the series name.',
              caption: 'Series. Each series fills a screen and you scroll through them.',
            },
            work: {
              alt: 'The work Victoria from the Fragmentos series: carved pine and steel, with its material and dimensions, 180 × 60 × 80.',
              caption:
                'Work. A card with material and dimensions, and a carousel with several photos of the piece.',
            },
            mobile: {
              alt: 'entescultor.com home page on a phone, with the navigation collapsed into a menu.',
              caption: 'Mobile. Navigation collapses into a menu.',
            },
          },
          architecture: {
            intro:
              'Two projects deployed separately on Vercel: the frontend and the API. Data lives in MongoDB and images in Cloudinary.',
            tiers: [
              {
                title: 'Frontend · Vercel',
                items: [
                  {
                    name: 'Next.js 13 (App Router) and React 18',
                    detail:
                      'Route groups for the public site, the admin panel and password recovery.',
                  },
                  { name: 'Axios', detail: 'One service per resource talking to the API.' },
                ],
              },
              {
                title: 'API · serverless function on Vercel',
                items: [
                  {
                    name: 'Express 4',
                    detail:
                      'One router per resource: series, works, author, articles, events, reviews, users and login.',
                  },
                  {
                    name: 'JWT and bcrypt',
                    detail: 'Admin login and a middleware that protects write routes.',
                  },
                ],
              },
              {
                title: 'Services',
                items: [
                  {
                    name: 'MongoDB with Mongoose',
                    detail: 'One model per resource; works reference their series.',
                  },
                  { name: 'Cloudinary', detail: 'Storage and CDN for every image.' },
                  { name: 'Gmail SMTP with Nodemailer', detail: 'Password recovery email.' },
                ],
              },
            ],
            flows: [
              'The browser fetches content from the API as JSON and renders it with React.',
              'The admin panel sends creates and updates with the JWT in the Authorization header.',
              'Images are uploaded from the browser straight to Cloudinary; the API only stores the URL.',
              'The API reads and writes MongoDB through Mongoose, and joins each work with its series using populate.',
              'To recover a password, the API emails a link with a token that expires in one hour.',
            ],
          },
          challenges: [
            {
              title: 'Images on a server without a disk',
              body: 'The first version stored images with Multer in a folder of the API. Once deployed as a serverless function on Vercel, that disk does not persist between requests. I moved storage to Cloudinary and the upload to the browser, so the API never receives heavy files and only stores URLs.',
            },
            {
              title: 'Content that can be maintained without coding',
              body: 'An admin panel with login (bcrypt passwords and a one-day JWT) to create, edit and delete every type of content. Write routes go through a middleware that checks the token, and the password can be recovered by email.',
            },
            {
              title: 'Relations in a document database',
              body: 'Works belong to series and each work has different attributes. MongoDB gives that flexibility, and Mongoose’s populate brings each work with its series’ name and image, the equivalent of a JOIN.',
            },
            {
              title: 'Replacing a site that already existed',
              body: 'The previous site had its own URLs. A permanent redirect from /inicio.php to the home page avoids broken links and keeps search ranking.',
            },
          ],
          differently: [
            'TypeScript in the frontend and the API, and every request validated against a schema (for example, Zod).',
            'A single PATCH per resource instead of one PUT per field (title, height, width…).',
            'Unambiguous routes: GET /obras/:serie and GET /obras/:id share a pattern, so Express never reaches the second one.',
            'API tests with Supertest, end-to-end tests with Playwright and CI from day one.',
            'Server Components and next/image to load content on the server and serve optimised images.',
          ],
        },
      },
      matematicas: {
        name: 'Matemáticas',
        tagline: 'PDF maths exercises platform for teacher Juan Manuel Rubio Muñoz.',
        client: 'Juan Manuel Rubio Muñoz, maths teacher',
        role: 'Design and development',
        problem:
          'The teacher needed a simple way to make his PDF exercises available to his students.',
        solution:
          'A web platform where the teacher publishes his worksheets, as PDF or LaTeX, organised by category, school year and tag. Students search them, see a preview and download them.',
        decisions: [
          'Supabase for login and the database, with row-level security (RLS) in PostgreSQL: the browser reads the catalogue directly and only admins can write.',
          'Serverless functions on Vercel for everything that needs secrets: uploads, downloads and LaTeX compilation.',
          'PDFs on Cloudflare R2, behind a storage layer that also works with local disk or Supabase Storage.',
        ],
        outcome: 'In use, in a testing phase while the teacher adds the catalogue bit by bit.',
        caseStudy: {
          summary:
            'Matemáticas is the platform where teacher Juan Manuel Rubio Muñoz publishes his worksheets. Students browse by category and school year, filter by difficulty or time, save favourites and download the PDFs with their account. The site is already in use, in a testing phase while the teacher uploads the catalogue bit by bit.',
          screenshotsNote:
            'The screenshots use sample data: the real catalogue is still being filled in and access is restricted during testing.',
          screenshots: {
            home: {
              alt: 'Matemáticas home page: the title “Ejercicios de Matemáticas” over a 3D grid with floating maths symbols, a search box and the school-year selector.',
              caption:
                'Home. 3D symbols over a grid, search and the student’s school-year selector.',
            },
            category: {
              alt: 'The Calculus category with its subcategories (Limits, Derivatives, Integrals) and document cards showing school year, difficulty, time, tags and downloads.',
              caption:
                'Category. Subcategory tree and documents with school year, difficulty, estimated time and tags.',
            },
            document: {
              alt: 'Page of the document “Derivadas: regla de la cadena” with its details and a viewer showing preview page 1 of 2, out of 6.',
              caption:
                'Document. The viewer only shows a preview (2 of 6 pages); the full PDF is downloaded with an account.',
            },
            mobile: {
              alt: 'Matemáticas home page on a phone, with the school-year selector, the title and the search box.',
              caption: 'Mobile. The same home page, with navigation in a menu.',
            },
          },
          architecture: {
            intro:
              'A React SPA deployed on Vercel alongside its serverless functions. Supabase provides login and the database, and files live on Cloudflare R2.',
            tiers: [
              {
                title: 'Frontend · Vercel',
                items: [
                  {
                    name: 'React 19, TypeScript and Vite',
                    detail:
                      'React Router for the public site, the student area and the admin panel.',
                  },
                  {
                    name: 'TanStack Query',
                    detail: 'One cached hook per resource, on top of a services layer.',
                  },
                  {
                    name: 'Tailwind CSS and shadcn/ui',
                    detail: 'Accessible components built on Radix, with light and dark themes.',
                  },
                  {
                    name: 'react-pdf and Three.js',
                    detail: 'The PDF viewer and the 3D background on the home page.',
                  },
                ],
              },
              {
                title: 'API · serverless functions on Vercel',
                items: [
                  {
                    name: 'Upload, download and preview',
                    detail:
                      'They check the Supabase token and, for writes, that the user is an admin.',
                  },
                  {
                    name: 'LaTeX compilation',
                    detail:
                      'Sends the project to a compilation service and stores the resulting PDF.',
                  },
                  {
                    name: 'SEO',
                    detail:
                      'Dynamic sitemap and a preview card for each document when its link is shared.',
                  },
                ],
              },
              {
                title: 'Services',
                items: [
                  {
                    name: 'Supabase',
                    detail: 'Email or Google login, and PostgreSQL with row-level security (RLS).',
                  },
                  {
                    name: 'Cloudflare R2',
                    detail: 'PDFs and LaTeX projects, served through signed links.',
                  },
                  { name: 'Resend', detail: 'Email alerts about new documents.' },
                ],
              },
            ],
            flows: [
              'The browser reads categories, school years, tags and documents straight from Supabase with the public key; RLS policies only allow reading the catalogue and keep writes for admins.',
              'For the viewer, the API returns a signed link that expires after 30 minutes, and the viewer only shows the first pages: 2 if the document has fewer than 10, otherwise 20%.',
              'On download, the API checks the session, counts the download and saves it to the student’s history.',
              'The teacher uploads a PDF or a zipped LaTeX project from the panel; for LaTeX, the API compiles it and stores the PDF on R2.',
              'When a document is published, everyone who has its category, a parent category or its school year in their favourites gets an email.',
              'When WhatsApp, LinkedIn or another bot requests a document link, Vercel spots it by its user-agent and serves a page with the document’s title and description.',
            ],
          },
          challenges: [
            {
              title: 'Access policies that called themselves',
              body: 'To know whether someone is an admin, the RLS policies queried the profiles table, and the profiles table itself had a policy like that: PostgreSQL went into infinite recursion. I fixed it with an is_admin() function using SECURITY DEFINER, which reads the table without going through its policies, and used it in every write policy.',
            },
            {
              title: 'Opening the site gradually',
              body: 'The catalogue is still being filled in, so the site couldn’t open to everyone at once. A testing mode with an allowlist of emails is checked in both the frontend and the API, and is switched on or off with an environment variable, without touching code.',
            },
            {
              title: 'Swappable storage',
              body: 'One layer with the same interface (upload, read, delete, list and signed link) and three implementations: local disk, Cloudflare R2 and Supabase Storage. Development needs no cloud credentials, and switching provider means changing one variable.',
            },
            {
              title: 'An SPA that shares well',
              body: 'An SPA has no title or description until JavaScript runs, so a shared document would show an empty card. A Vercel rule spots bots by their user-agent and sends them to a function that generates the Open Graph tags for that document.',
            },
            {
              title: 'Categories of any depth',
              body: 'Each category points to its parent, so the tree can have as many levels as the teacher needs. Filtering by a category includes its descendants, and new-document alerts walk up the chain to reach anyone following a parent category.',
            },
          ],
          differently: [
            'Tests from the start, with Vitest for the logic and Playwright for the flows, and CI on every change.',
            'Types generated from the Supabase schema instead of written by hand.',
            'Full-text search in PostgreSQL instead of fetching 200 documents and filtering them in the browser.',
            'RLS policies designed with is_admin() from the first migration, rather than fixed afterwards.',
          ],
        },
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
        caseStudy: {
          summary:
            'SendaDigital is my bachelor’s thesis: a website to discover, publish and share hiking routes. Each route is uploaded as a GPX file and shown on a 3D terrain map, with its elevation profile, its stats and the photos from the hike placed where they were taken.',
          screenshots: {},
          architecture: {
            intro:
              'Two repositories: an Angular frontend with server-side rendering and a FastAPI API deployed on Render, with MySQL as the database.',
            tiers: [
              {
                title: 'Frontend · Angular 17',
                items: [
                  {
                    name: 'Standalone components and SSR',
                    detail:
                      'Server-side rendering with Express. An interceptor adds the token and guards protect the profile, new-route and edit pages.',
                  },
                  {
                    name: 'MapTiler SDK (MapLibre GL)',
                    detail: 'A map with 3D relief from a digital elevation model.',
                  },
                  {
                    name: 'togeojson, Chart.js and exifr',
                    detail:
                      'Converting the GPX, drawing the elevation profile and reading the photos’ GPS position.',
                  },
                ],
              },
              {
                title: 'API · FastAPI on Render',
                items: [
                  {
                    name: 'Users, routes and verification routers',
                    detail: 'Routes, images, followers, profile and sign-up.',
                  },
                  {
                    name: 'JWT and bcrypt',
                    detail: 'Login with python-jose and passwords with passlib.',
                  },
                ],
              },
              {
                title: 'Data',
                items: [
                  {
                    name: 'MySQL',
                    detail: 'Users, routes, images and follow relationships.',
                  },
                  {
                    name: 'API files',
                    detail: 'GPX files and photos, served as static files.',
                  },
                  { name: 'Gmail SMTP', detail: 'Verification email on sign-up.' },
                ],
              },
            ],
            flows: [
              'When a GPX file is chosen, the browser converts it to GeoJSON and works out distance, elevation gain and loss, highest and lowest altitude, average speed and estimated time before uploading anything.',
              'The route is sent as a multipart form (the data as JSON plus the GPX); the API stores the file and the MySQL row, and adds the kilometres to the user’s total.',
              'For each photo, the browser reads the EXIF coordinates and only accepts those taken near the track; the API stores them with their position.',
              'When a route is opened, the map downloads its GPX, draws it segment by segment over the 3D terrain and frames the track; below, Chart.js draws the elevation profile.',
              'On sign-up, the API stores the user provisionally and emails a token; opening the link creates the account.',
              'The home page shows routes from the users you follow, and the explorer places them all on the map.',
            ],
          },
          challenges: [
            {
              title: 'From GPX to 3D relief',
              body: 'A GPX file is XML with latitude, longitude and altitude points. I convert it to GeoJSON in the browser and draw it over a map with a digital elevation model and a tilted camera; the map fits and is limited to the route’s area so it doesn’t get lost.',
            },
            {
              title: 'Stats without waiting for the server',
              body: 'Distance comes from adding up the haversine formula between each pair of points, and elevation from accumulating climbs and descents. Everything is computed in the browser when the file is chosen, so users see their route’s data before publishing it.',
            },
            {
              title: 'Routes that start in the same place',
              body: 'Many routes start from the same car park, and their markers in the explorer ended up on top of each other. When a route is saved and another one already sits at that point, the API moves the marker around the original, widening the radius on each lap, until it finds a free spot.',
            },
            {
              title: 'Photos where they were taken',
              body: 'Phone photos store their GPS position in their EXIF metadata. With exifr I read it before uploading, discard those far from the track and place the rest on the map where they were taken.',
            },
          ],
          differently: [
            'Recalculate the stats on the server from the GPX, instead of trusting the ones the browser sends.',
            'Store GPX files and photos in object storage (S3 or R2): on Render’s free plan the disk doesn’t persist between deploys.',
            'An ORM with migrations and a connection pool, instead of hand-written SQL and a new connection per query.',
            'Geographic queries with spatial indexes to search routes by area.',
            'CORS limited to the frontend’s domain, plus API tests with pytest and flow tests with Playwright, with CI.',
          ],
        },
      },
    },
    caseStudy: {
      back: 'Back to projects',
      screenshotsTitle: 'Screenshots',
      architectureTitle: 'Architecture',
      flowsTitle: 'How data flows',
      challengesTitle: 'Technical challenges',
      differentlyTitle: 'What I’d do differently today',
      stackTitle: 'Stack',
      openImage: 'Open the screenshot at full size',
    },
  },
  play: {
    title: 'Your name in clay',
    intro: 'Type your name (or anyone’s) and watch the beads mould it. Then share the link.',
    label: 'Text',
    placeholder: 'Your name',
    submit: 'Mould it',
    copy: 'Copy link',
    copied: 'Link copied!',
    copyFallback: 'Copy this link:',
    noWebgl: 'Your browser can’t show the 3D scene, so here it is in plain letters.',
  },
  contact: {
    title: 'Let’s talk',
    intro: 'Got a project, a role or just want to talk software? Drop me a line.',
    name: 'Your name',
    email: 'Your email',
    message: 'Your message',
    submit: 'Send',
    sending: 'Sending…',
    sent: 'Message sent! I’ll get back to you soon.',
    error: 'The message could not be sent. Try again or write to me at',
    or: 'Or find me on',
    availability: 'Hybrid in Seville or remote.',
  },
  terminal: {
    title: 'Terminal',
    welcome: 'Hi 👋 Type help to see the commands (Tab completes, ↑ ↓ browse history).',
    label: 'Command',
    close: 'Close terminal',
    helpTitle: 'Available commands:',
    help: {
      help: 'this help',
      whoami: 'who I am, in five lines',
      about: 'go to About',
      experience: 'go to Experience',
      principles: 'go to Principles',
      stack: 'go to Stack',
      projects: 'go to Projects',
      certifications: 'go to Certifications',
      play: 'go to Play',
      contact: 'go to Contact',
      cv: 'open the CV',
      lang: 'switch language (lang es)',
      theme: 'light or dark theme (theme dark)',
      time: 'light by time of day (time night, time auto)',
      sound: 'sound (sound on)',
      pause: 'pause or resume the scene',
      clay: 'mould a text in clay (clay Hello)',
      linkedin: 'open my LinkedIn',
      github: 'open my GitHub',
      email: 'send me an email',
      'sudo hire carlos': '🤫',
      clear: 'clear the screen',
      exit: 'close the terminal',
    },
    whoami: [
      'Carlos Pérez Cruz · Full-stack software engineer',
      'Now: CT Ingenieros, for Airbus Defence and Space',
      'Stack: React · TypeScript · Three.js · Django REST Framework',
      'Education: BSc Computer Engineering (UGR) · Three.js Journey',
      'Seville · hybrid or remote',
    ],
    hire: [
      '[sudo] password for recruiter: ********',
      'Checking experience… ok',
      'Checking eagerness to learn… ok',
      'Hire authorised! Taking you to Contact ✈️',
    ],
    unknown: (command) => `${command}: command not found. Try help.`,
    usage: (usage) => `Usage: ${usage}`,
    going: (target) => `→ ${target}`,
    done: 'Done.',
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
    pedestal: 'A clay plinth.',
    paperPlane: 'A paper plane.',
    medal: 'A medal with its ribbon.',
  },
  shapeText: (text) => `The word “${text}” made of clay beads.`,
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
          'Shapes are generated once in Node with MeshSurfaceSampler: 20 shapes of 6,000 points, quantised to Int16 (840 KB).',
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
      { id: '0006', title: 'No backend of its own', file: '0006-sin-backend.md' },
      {
        id: '0007',
        title: 'Text shapes generated in the browser',
        file: '0007-formas-de-texto-en-el-navegador.md',
      },
      {
        id: '0008',
        title: 'Transparent canvas and content behind the scene',
        file: '0008-canvas-transparente-y-capas.md',
      },
      {
        id: '0009',
        title: 'Fixed 3D band and block-by-block scroll on mobile',
        file: '0009-franja-3d-en-movil.md',
      },
      {
        id: '0010',
        title: 'Build-time pre-rendering and browser language',
        file: '0010-prerenderizado-y-idioma.md',
      },
    ],
  },
  notFound: {
    title: 'This shape doesn’t exist',
    body: 'The page you’re looking for has crumbled into beads.',
    back: 'Back home',
  },
  error: {
    title: 'Something crumbled',
    body: 'Something unexpected went wrong while loading the page. Reloading usually fixes it.',
    reload: 'Reload',
    home: 'Go home',
  },
}
