import { About, Blog, Contact, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Younes",
  lastName: "Bakkali Terghi",
  name: "Younes Bakkali Terghi",
  role: "Élève Ingénieur en Génie Informatique | Développeur Full Stack",
  avatar: "/images/avatar.jpg",
  email: "younessbakkali09@gmail.com",
  location: "Africa/Casablanca", // IANA timezone pour le calcul de l'heure
  languages: ["Français (B2)", "Anglais (B2)", "Arabe (Maternelle)"],
  locale: "fr",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Suivez les projets de {person.firstName}</>,
  description: <>Développement logiciel, architectures web, microservices et ingénierie informatique</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/bakk04",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/younes-bakkali-terghi",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "CV (PDF)",
    icon: "document",
    link: "/CV_Younes_Bakkali_Terghi.pdf",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Accueil",
  title: `${person.name} | Portfolio`,
  description: `Portfolio de ${person.name}, élève ingénieur en génie informatique et réseaux et développeur Full Stack à l'EMSI Rabat.`,
  headline: <>Élève Ingénieur & Développeur Full Stack</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AgroMind AI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Projet à la une
        </Text>
      </Row>
    ),
    href: "/work/agromind-ai",
  },
  subline: (
    <>
      Younes Bakkali Terghi — 5ème année à l'{" "}
      <Text as="span" size="xl" weight="strong">EMSI Rabat</Text>, passionné par Java / Spring Boot, les architectures Full Stack et les systèmes connectés. À la recherche d'un stage PFE 2027.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "À propos",
  title: `À propos – ${person.name}`,
  description: `Découvrez le parcours, les compétences et les expériences de ${person.name}.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Présentation",
    description: (
      <>
        Élève ingénieur en 5ème année à l'EMSI Rabat (spécialité Développement Digital et Systèmes d'Information), je conçois des applications web et logicielles robustes en Java / Spring Boot et technologies Full Stack modernes. Rigoureux et orienté solutions, je suis activement à la recherche d'un stage de fin d'études (PFE 2027).
      </>
    ),
  },
  work: {
    display: true,
    title: "Expérience professionnelle",
    experiences: [
      {
        company: "Ministère de l'Économie et des Finances (MEF)",
        timeframe: "07/2026 – 08/2026",
        role: "Stagiaire Développeur Full Stack — Direction DAAG | Rabat",
        achievements: [
          <>
            Conception et développement d'une plateforme de e-recrutement (Next.js, microservices, Prisma) pour moderniser les recrutements de la direction.
          </>,
          <>
            Mise en place de couches de sécurité avancées (authentification, gestion des accès) et intégration d'une fonctionnalité basée sur le RAG.
          </>,
        ],
        images: [],
      },
      {
        company: "Beinterim",
        timeframe: "07/2024 – 08/2024",
        role: "Stagiaire Développeur Full Stack & IA — Salé",
        achievements: [
          <>
            Développement d'une plateforme full-stack réduisant le temps de tri des candidatures de 40%, avec un modèle ML (Parsing CV) atteignant 85% de précision.
          </>,
          <>
            Architecture backend et API REST n'ayant connu aucune interruption de service durant le stage.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Formation",
    institutions: [
      {
        name: "EMSI (École Marocaine des Sciences de l'Ingénieur) | Rabat",
        description: (
          <>
            Diplôme d'Ingénieur en Génie Informatique et Réseaux (2024 – 2027 prévu) — 5ème année, spécialité Développement Digital & Systèmes d'Information (année de PFE).
          </>
        ),
      },
      {
        name: "EMSI | Rabat",
        description: (
          <>
            Classes Préparatoires Intégrées (Sciences de l'Ingénieur) (2022 – 2024).
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Compétences techniques",
    skills: [
      {
        title: "Backend & Architecture",
        description: (
          <>Développement d'architectures backend robustes, microservices et APIs RESTful performantes.</>
        ),
        tags: [
          { name: "Java", icon: "java" },
          { name: "Spring Boot", icon: "springboot" },
          { name: "ASP.NET", icon: "dotnet" },
          { name: "Python", icon: "python" },
          { name: "Node.js", icon: "nodejs" },
          { name: "Django", icon: "django" },
          { name: "API REST", icon: "rocket" },
          { name: "Microservices", icon: "grid" },
        ],
      },
      {
        title: "Frontend & Mobile",
        description: (
          <>Conception d'interfaces web réactives, PWA et applications mobiles.</>
        ),
        tags: [
          { name: "React.js", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "JavaScript", icon: "javascript" },
          { name: "HTML / Tailwind CSS", icon: "tailwind" },
          { name: "React Native", icon: "react" },
          { name: "C++", icon: "cplusplus" },
        ],
      },
      {
        title: "Bases de données",
        description: (
          <>Modélisation et administration de bases de données relationnelles et NoSQL.</>
        ),
        tags: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "MySQL", icon: "mysql" },
          { name: "Oracle", icon: "oracle" },
          { name: "SQL Server", icon: "database" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "Cassandra", icon: "database" },
          { name: "Redis", icon: "redis" },
        ],
      },
      {
        title: "Tests & Outils",
        description: (
          <>Automatisation des tests logiciels, conteneurisation et méthodologies de gestion agiles.</>
        ),
        tags: [
          { name: "Postman", icon: "postman" },
          { name: "Selenium", icon: "selenium" },
          { name: "Playwright", icon: "playwright" },
          { name: "Git", icon: "git" },
          { name: "Docker", icon: "docker" },
          { name: "Agile / Scrum", icon: "check" },
        ],
      },
      {
        title: "Certifications",
        description: (
          <>Certifications professionnelles et académiques validées.</>
        ),
        tags: [
          { name: "Java SE 17 Developer (Oracle)", icon: "java" },
          { name: "Python Data Science (Coursera)", icon: "python" },
          { name: "React Native & Android Native (Coursera)", icon: "react" },
          { name: "Méthodologies Agile / Scrum (Certifié)", icon: "check" },
          { name: "Programmation C++ (EPFL)", icon: "cplusplus" },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Articles & Veille Technique",
  description: `Publications et retours d'expérience par ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Projets",
  title: `Projets – ${person.name}`,
  description: `Projets et réalisations techniques de ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Galerie",
  title: `Galerie – ${person.name}`,
  description: `Collection visuelle et réalisations de ${person.name}`,
  images: [],
};

const contact: Contact = {
  path: "/contact",
  label: "Contact",
  title: `Contact – ${person.name}`,
  description: `Prendre contact avec ${person.name} : email, téléphone, LinkedIn, GitHub et localisation.`,
};

export { person, social, newsletter, home, about, blog, work, gallery, contact };
