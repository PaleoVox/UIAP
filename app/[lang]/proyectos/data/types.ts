import type { StaticImageData } from "next/image";

export type TextoBilingue = { es: string; en: string };

export type EnlaceProyecto = {
  label: string;
  href: string;
};

export type Proyecto = {
  slug: string;
  nombre: string;
  resumen: TextoBilingue;
  descripcion: TextoBilingue;
  estado?: TextoBilingue;
  periodo?: string;

  // Slugs de colaboradores, definidos en app/[lang]/colaboradores/data.ts.
  colaboradores: string[];

  // Slugs de profesores, definidos en app/[lang]/profesores/data.ts.
  profesores?: string[];

  // Rol específico de un colaborador en este proyecto (sustituye al rol general).
  rolesColaboradores?: Record<string, TextoBilingue>;

  enlaces?: EnlaceProyecto[];
  imagen?: StaticImageData;
};
