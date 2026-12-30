import type { Proyecto } from "./types";
import premioIgl from "@/public/proyectos/paleo-mesh-igl-2026.webp";

export const paleoMesh: Proyecto = {
  slug: "paleo-mesh",
  nombre: "Paleo-Mesh",
  resumen: {
    es: "Visualizador web de mallas 3D de fósiles con biblioteca digital y metadatos paleontológicos.",
    en: "Web viewer for 3D fossil meshes with a digital library and paleontological metadata.",
  },
  descripcion: {
    es: "Paleo-Mesh es un visor web de mallas 3D para fósiles con biblioteca digital integrada. Permite cargar, rotar y cortar mallas, así como consultar metadatos paleontológicos sin instalar software.\n\nEl proyecto surgió como trabajo de investigación, con Zaid Ibáñez como primer autor y responsable del desarrollo full-stack.\n\nObtuvo el primer lugar en la presentación de ponencias del área de Paleontología de la 4.ª Reunión de Estudiantes del IGL (septiembre de 2026).",
    en: "Paleo-Mesh is a web viewer for 3D fossil meshes with an integrated digital library. It allows users to load, rotate and slice meshes, and to consult paleontological metadata without installing software.\n\nThe project began as a research project, with Zaid Ibáñez as first author and lead full-stack developer.\n\nIt won first place in the Paleontology area presentation session at the 4th IGL Student Meeting (September 2026).",
  },
  estado: { es: "En desarrollo", en: "In development" },
  periodo: "2026",
  colaboradores: ["admin-zaid-ibanez", "alan-gabriel-amaro-colin"],
  profesores: ["jesus-alberto-diaz-cruz", "jair-barrientos"],
  rolesColaboradores: {
    "alan-gabriel-amaro-colin": { es: "Consultor", en: "Consultant" },
  },
  imagen: premioIgl,
  enlaces: [
    { label: "Sitio web", href: "https://mesh.amarox.dev" },
  ],
};
