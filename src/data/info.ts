
export const experiences = [
  {
    title: "Backend Developer",
    company: "Callpicker",
    period: "March 2024 - Present",
    description: [
      "- Developed and documented APIs using CakePHP and Retell AI to build Voice AI Agents for integration with Callpicker's calling products.", 
      "- Built an API with CakePHP and Node.js to create AI Agents integrated with the OpenAI API and Chatwoot, and implemented the architecture for managing multiple chat agents and automated conversations.", 
      "- Implemented event retry architectures, message queues, and delayed messages using RabbitMQ and Redis.", 
      "- Implemented browser-based calling using WebRTC.", 
      "- Performed multiple tests on the projects developed by the team.", 
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Grupo Copico",
    period: "July 2023 - February 2024",
    description: [
      "- Developed new components in Copico's POS system using ActionScript to enable product transfers, merchandise ordering, and sales reporting across distributed systems spanning dozens of branches and companies.",
      "- Developed and updated Copico's online store website and mobile app to improve location selection, product search, and delivery logistics, using Google Maps, React Native, and Laravel.",
      "- Migrated a billing project from PHP 5 to a more organized and modular structure using Laravel 7, improving maintainability and performance.",
      "- Developed Laravel APIs to enable communication and data transfer between Copico's multiple systems, including desktop applications, the mobile app, and web applications.",
      "- Created and updated MySQL queries and stored procedures for sales recording, inventory updates, and product transfers between branches.",
    ],
  },
  {
    title: "Web Developer",
    company: "SECTECH",
    period: "April 2022 - June 2023",
    description: [
      "- Collaborated with a team to analyze and define project requirements.",
      "- Developed and maintained projects using Laravel and Bootstrap to support the fiscal oversight process in the State of Mexico.",
      "- Worked with forms, report generation using Jasper Reports, and role and permission-based access management.",
    ],
  },
  {
    title: "Web Developer (Internship)",
    company: "H. Ayuntamiento de Tuxtla Gutiérrez",
    period: "September 2021 - January 2022",
    description: [
      "- Developed a website using Laravel, Bootstrap, and MySQL to automate the municipality's vendor registration process, helping streamline the workflow and reduce associated costs.",
      "- Collaborated in defining requirements, designing and building the database.",
      "- Worked with Laravel libraries to generate PDF and Excel reports.",
    ],
  },
];

export const education = [
  {
    degree: "Software Development Engineering",
    university: "Polytechnic University of Chiapas",
    period: "2018 - 2022",
    description: "",
  },
];

export const projects = [
  {
    title: "Movichiapas",
    description: "Movichiapas is a mobile application for finding and viewing transportation routes in cities across Chiapas.",
    detailedDescription: "I developed the mobile app using React Native Expo and Maplibre to display maps and transportation routes. I built the API with Laravel, PostgreSQL, and PostGIS to retrieve routes near one or two user-defined points. I worked with OpenStreetMap data to obtain geographic information for Chiapas, Mexico, processed the data, and deployed it on a server using Mbtileserver for map rendering and Photon Geocoding for place search.",
    tags: ["React Native", "Expo", "Laravel", "PostgreSQL", "PostGIS", "Open Street Map", "Mbtileserver", "Photon Geocoding", "Maplibre", "Digital Ocean", "NGINX"],
    images: Array.from({ length: 7 }, (_, i) =>
      `/projects/movichiapas/${i+1}.jpg`
    ),
    githubLinks: [],
    demoLink: "https://play.google.com/store/apps/details?id=com.hugoruiz.movichiapas&pcampaignid=web_share",
  },
  {
    title: "Measurea",
    description: "Mobile application to calculate the area of any shape by simply drawing it.",
    detailedDescription: "I developed this application using React Native, Redux, and animations. I performed mathematical calculations and implemented formulas to compute the area of shapes based on the device's pixel measurements.",
    tags: ["React Native", "Redux", "Reanimated", "React Native Skia"],
    images: Array.from({ length: 5 }, (_, i) =>
      `/projects/measurea/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/mesure", "text": "View Source"},
    ],
    demoLink: "https://play.google.com/store/apps/details?id=com.mesure&pcampaignid=web_share",
  },
  {
    title: "Kiu",
    description: "Kiu is a web app that lets businesses and clients manage queues online.",
    detailedDescription: "Businesses can handle clients in real time, while clients can join and track queues from anywhere. I built this web application using Laravel, real-time sockets with Laravel Reverb, Tailwind CSS, and Google authentication. I worked with routes, controllers, middleware, and validations.",
    tags: ["Laravel", "Laravel Breeze", "Laravel Reverb", "Laravel Socialite", "Tailwind CSS", "Google Login", "Sockets"],
    images: Array.from({ length: 9 }, (_, i) =>
      `/projects/kiu/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/kiu", "text": "View Source"},
    ],
    demoLink: "",
  },
  {
    title: "Java Visualizer",
    description: "A Java desktop application that let's you visualize Java code execution, allowing to step through code, track variable changes, and generate GIFs of execution flow.",
    detailedDescription: "This project is a Java desktop application that allows users to input Java code, execute it, and visualize its execution. The application shows variable changes, method calls, and provides an interactive way to step through the code execution. Additionally, it can generate GIFs of the code's execution to help visualize the flow. I developed this application using Java, JavaFX, and Maven. I applied different code analysis techniques to capture the execution flow and changes in variable values, including bytecode analysis with the ASM library and Java source code analysis with JavaParser. Finally, I displayed the captured information in a code editor-style interface using MonacoFX.",
    tags: ["Java", "Java FX", "Maven", "Code analysis", "ASM", "JavaParser", "MonacoFX"],
    images: Array.from({ length: 1 }, (_, i) =>
      `/projects/javavisualizer/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/java-visualizer", "text": "View Source"},
    ],
    demoLink: "",
  },
  {
    title: "Mi espacio ideal",
    description: "Mi Espacio Ideal is a website where users can find and post information about properties for rent or sale: land, apartments, houses, and other properties.",
    detailedDescription: "This application allows users to add properties with images and detailed information, perform searches, and sign in with Google. I developed the application using Laravel as the API and React on the frontend. I worked with PHP 8, Laravel Socialite, MySQL, form validations, file uploads, image optimization, React, and Redux.",
    tags: ["PHP 8", "Laravel", "Laravel Socialite", "MySQL", "React", "Redux", "React Hook Form"],
    images: Array.from({ length: 6 }, (_, i) =>
      `/projects/miespacioideal/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/miespacioideal-api", "text": "View Source API"},
      {"link": "https://github.com/hugoruiz00/miespacioideal-front", "text": "View Source Front"},
    ],
    demoLink: "",
  },
  {
    title: "Snipcenter",
    description: "Snipcenter is a web application where developers can find and share code snippets for specific functionalities.",
    detailedDescription: "I built this application as a community platform where users can register to share, discover, vote on, and discuss useful, reusable code snippets. I created this site using Laravel, Blade, Tailwind CSS, and CKEditor.",
    tags: ["PHP 8", "Laravel", "Blade", "MySQL", "Tailwind CSS", "CKEditor"],
    images: Array.from({ length: 6 }, (_, i) =>
      `/projects/snipcenter/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/snipcenter", "text": "View Source"},
    ],
    demoLink: "",
  },
  {
    title: "AControl",
    description: "Desktop application to keep track of registered people and payments of an organization.",
    detailedDescription: "AControl is a desktop application designed to help organizations manage and track member contributions and payments. It allows administrators to register people, record payments, monitor payment status, and identify pending contributions. The application was built using Java, JavaFX, and Hibernate.",
    tags: ["Java", "Java FX", "Hibernate"],
    images: Array.from({ length: 3 }, (_, i) =>
      `/projects/acontrol/${i+1}.png`
    ),
    githubLinks: [
      {"link": "https://github.com/hugoruiz00/acontrol", "text": "View Source"},
    ],
    demoLink: "",
  },
  {
    title: "Triangle POS",
    description: "Contributed to an open-source project by implementing internationalization (i18n) support.",
    detailedDescription: "Triangle POS is an open source Inventory Management with POS system built with Laravel 10, Bootstrap 4, and Livewire 3. I contributed by implementing full internationalization (i18n) support, adding English and Spanish translations and making it easy to extend the system with additional languages across interfaces, messages, and packages.",
    tags: ["Open Source", "Laravel", "Bootstrap", "Livewire", "i18n"],
    images: Array.from({ length: 1 }, (_, i) =>
      `/projects/trianglepos/${i+1}.jpg`
    ),
    githubLinks: [
      {"link": "https://github.com/FahimAnzamDip/triangle-pos/pull/74/files", "text": "View Contribution"},
      {"link": "https://github.com/FahimAnzamDip/triangle-pos", "text": "View Source Project"},
    ],
    demoLink: "",
  },
];

export const skills = {
  "Backend": ["PHP", "Laravel", "Livewire", "CakePHP", "Node.js", "Express", "Java", "Java FX", "Hibernate", "Maven", "Rest APIs", "MySQL", "PostgreSQL", "Redis"],
  "Frontend & Mobile": ["React", "React Native", "React Native Expo", "HTML", "CSS", "Javascript", "Typescript", "Tailwind CSS", "Bootstrap", "Redux", "MapLibre"],
  "Infrastructure, DevOps & Tools": ["NGINX", "Digital Ocean", "Hetzner", "Git", "GitHub", "Chatwoot", "RabbitMQ", "WebSockets", "Jasper Reports", "UML"],
  "AI": ["Chat & Voice AI Agent Development", "Retell AI", "OpenAI API", "LM Studio"],
};