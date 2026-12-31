import type { StaticImageData } from "next/image";
import fotoAlan from "@/public/equipo/alan-amaro.webp";
import fotoAngel from "@/public/equipo/angel-angeles.webp";
import fotoFrancisco from "@/public/equipo/francisco.webp";
import fotoKevin from "@/public/equipo/kevin-isaac.webp";
import fotoAdmin from "@/public/equipo/admin-zaid.webp";

export type RolColaborador = "lead_dev" | "trainee";

export type EnlaceColaborador = {
  label: string;
  href: string;
};

export type Colaborador = {
  slug: string;
  nombre: string;
  rol: RolColaborador;
  foto: StaticImageData;
  sitio?: string;
  correo?: string;

  // Campos opcionales: la ficha los muestra solo cuando existen.
  bio?: { es: string; en: string };
  areas?: { es: string[]; en: string[] };
  enlaces?: EnlaceColaborador[];
};

// Fuente única del equipo. Para añadir a alguien:
// 1) sube su foto a public/equipo/ y impórtala aquí;
// 2) añade un objeto al arreglo. La ruta /[lang]/colaboradores/[slug] se genera sola.
export const colaboradores: Colaborador[] = [
  {
    slug: "alan-gabriel-amaro-colin",
    nombre: "Alan Gabriel Amaro Colin",
    rol: "lead_dev",
    foto: fotoAlan,
    sitio: "https://amarox.dev",
  },
  {
    slug: "angel-angeles-cortes",
    nombre: "Ángel Ángeles Cortés",
    rol: "lead_dev",
    foto: fotoAngel,

    bio: {
      es: "Soy egresado de la carrera de Física de la UNAM y Main Developer en la Unidad de Inteligencia Artificial en Paleontología (UIAP). También trabajo como ingeniero de Innovación en Universal Cargo, donde implemento soluciones y aplicaciones con inteligencia artificial. Antes automaticé procesos con modelos de lenguaje grande (LLMs) en HR Ratings, implementé modelos de aprendizaje profundo para clasificación, segmentación y detección de nanopartículas en el LIACEI del Instituto de Física de la UNAM, y desarrollé librerías en Python y R para el análisis biogeográfico de especies en la Colección Nacional de Peces. Soy desarrollador de XML2TPS, un convertidor de archivos XML a TPS, y de ConnectR, una librería para calcular índices biogeográficos. Me interesan la ciencia de datos, la visión por computadora y los LLMs.",
      en: "I am a graduate of the Physics program at UNAM and Main Developer at the Artificial Intelligence Unit in Paleontology (UIAP). I also work as an Innovation Engineer at Universal Cargo, where I implement AI-powered solutions and applications. Previously, I automated processes with large language models (LLMs) at HR Ratings, implemented deep learning models for object classification, segmentation, and detection at LIACEI, part of UNAM's Institute of Physics, and developed Python and R libraries for the biogeographic analysis of species at the National Fish Collection. I am a developer of XML2TPS, an XML-to-TPS file converter, and ConnectR, a library for calculating biogeographic indices. I am interested in data science, computer vision, and LLMs.",
    },
    areas: {
      es: [
        "Visión por computadora",
        "Aprendizaje profundo",
        "Modelos de lenguaje grande (LLMs)",
        "Ciencia de datos y modelado estadístico",
        "Desarrollo de software científico",
      ],
      en: [
        "Computer vision",
        "Deep learning",
        "Large language models (LLMs)",
        "Data science and statistical modeling",
        "Scientific software development",
      ],
    },
    enlaces: [
      { label: "GitHub", href: "https://github.com/4ngel19" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ángel-ángeles-16430a1b5" },
    ],
  },
  {
    slug: "francisco-miranda-vazquez",
    nombre: "Francisco Miranda Vázquez",
    rol: "lead_dev",
    foto: fotoFrancisco,
    sitio: "https://web-page-two-phi.vercel.app/",

    bio: {
      es: "Soy egresado de la carrera de Física de la UNAM y colaboro de manera activa en la Unidad de Inteligencia Artificial en Paleontología (UIAP), donde me enfoco en el desarrollo de software científico y en la aplicación de modelos de aprendizaje profundo para resolver u optimizar tareas dentro del campo de la paleontología. Me interesa la investigación en paleontología computacional y la creación de herramientas que faciliten el análisis de datos en este campo.",
      en: "I am a graduate of the Physics program at UNAM and actively collaborate in the Artificial Intelligence Unit in Paleontology (UIAP), where I focus on scientific software development and the application of deep learning models to solve or optimize tasks within the field of paleontology. I am interested in research in computational paleontology and in creating tools that facilitate data analysis in this field.",
    },
    areas: {
      es: [
        "Paleontología computacional",
        "Aprendizaje profundo",
        "Análisis de datos",
        "Desarrollo de software científico",
      ],
      en: [
        "Computational paleontology",
        "Deep learning",
        "Data analysis",
        "Scientific software development",
      ],
    },
    enlaces: [
      { label: "GitHub", href: "https://github.com/MVFran" },
      { label: "LinkedIn", href: "https://linkedin.com/in/francisco-miranda-vazquez" },
    ],
  },
  {
    slug: "kevin-isaac",
    nombre: "Kevin Isaac",
    rol: "lead_dev",
    foto: fotoKevin,
    bio: {
      es: "Egresado de **Ciencias de la Computación** de la UNAM y Main Developer en la **Unidad de Inteligencia Artificial en Paleontología (UIAP)**.\n\n### Trayectoria\n\n- **Industria:** ingeniero de Inteligencia Artificial e Innovación en **Coffee Develop Solutions**, donde diseño e implemento soluciones de IA agéntica para industrias que suelen operar con procesos más analógicos.\n- **Docencia:** años como ayudante en la Facultad de Ciencias de la UNAM en materias como compiladores, estructuras de datos avanzadas y cómputo concurrente, entre otras.\n- **Software científico:** desarrollo de herramientas para paleontología, entre ellas [MultiMapR](/es/proyectos/multimapr), un paquete de R para mapear y visualizar caracteres en filogenias, y [HeatMark](/es/proyectos/heatmark), una red neuronal convolucional para la colocación automatizada de landmarks bidimensionales.\n\n### Intereses\n\nLa paleontología, en particular la aplicación de la **inteligencia artificial al análisis de datos fósiles**, además de la investigación en **visión por computadora** y **aprendizaje profundo**.",
      en: "Graduate of **Computer Science** at UNAM and Main Developer at the **Artificial Intelligence in Paleontology Unit (UIAP)**.\n\n### Background\n\n- **Industry:** Artificial Intelligence and Innovation Engineer at **Coffee Develop Solutions**, where I design and implement agentic AI solutions for industries that have traditionally relied on more analog processes.\n- **Teaching:** years as a teaching assistant at the UNAM Faculty of Sciences, in subjects such as compilers, advanced data structures and concurrent computing, among others.\n- **Scientific software:** development of tools for paleontology, including [MultiMapR](/en/proyectos/multimapr), an R package for mapping and visualizing characters on phylogenies, and [HeatMark](/en/proyectos/heatmark), a convolutional neural network for the automated placement of 2D landmarks.\n\n### Interests\n\nPaleontology, particularly the application of **artificial intelligence to fossil data analysis**, as well as research in **computer vision** and **deep learning**.",
    },
    areas: {
      es: [
        "Paleontología computacional",
        "Aprendizaje profundo",
        "Modelos de lenguaje grande (LLMs)",
        "Estructuras de datos avanzadas",
        "Cómputo concurrente",
        "Desarrollo de sistemas con IA agéntica",
      ],
      en: [
        "Computational paleontology",
        "Deep learning",
        "Large language models (LLMs)",
        "Advanced data structures",
        "Concurrent computing",
        "Development of systems with agentic AI",
      ],
    },
    enlaces: [
      { label: "GitHub", href: "https://github.com/IsaacAE" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-isaac-alcantara-estrada/" },
    ],
  },
  {
    slug: "admin-zaid-ibanez",
    nombre: "Admin Zaid Ibáñez Martínez",
    rol: "lead_dev",
    foto: fotoAdmin,
    sitio: "https://azimstudio.vercel.app",
    correo: "zaidibanez@ciencias.unam.mx",

    bio: {
      es: "Físico en formación por la UNAM y desarrollador de software científico. En la UIAP trabajo en Paleo-CNN, un proyecto de clasificación de restos fósiles a partir de mallas 3D, y en el catálogo web del dataset. Me interesan el aprendizaje profundo, la ciencia de datos y la visualización 3D aplicada al registro fósil.",
      en: "Physics student at UNAM and scientific software developer. At UIAP I work on Paleo-CNN, a project for classifying fossil remains from 3D meshes, and on the dataset's web catalog. I am interested in deep learning, data science and 3D visualization applied to the fossil record.",
    },
    areas: {
      es: [
        "Aprendizaje profundo",
        "Ciencia de datos",
        "Software científico",
        "Visualización 3D",
      ],
      en: [
        "Deep learning",
        "Data science",
        "Scientific software",
        "3D visualization",
      ],
    },
    enlaces: [
      { label: "GitHub", href: "https://github.com/azimstudio" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/zaid-iba%C3%B1ez-00a29b20b/" },
    ],
  },
];

export const getColaborador = (slug: string) => colaboradores.find((c) => c.slug === slug);
