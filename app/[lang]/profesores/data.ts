import type { StaticImageData } from "next/image";
import fotoDiaz from "@/public/equipo/jesus-alberto-diaz-cruz.jpg";
import fotoBarrientos from "@/public/equipo/jair-barrientos.jpg";

export type Profesor = {
  slug: string;
  nombre: string;
  foto: StaticImageData;
  perfil: string;
  correo: string;
};

export const profesores: Profesor[] = [
  {
    slug: "jesus-alberto-diaz-cruz",
    nombre: "Dr. Jesús Alberto Díaz Cruz",
    foto: fotoDiaz,
    perfil: "https://www.geologia.unam.mx/comunidad-igl/jesus-alberto-diaz-cruz",
    correo: "vertebrata.j@geologia.unam.mx",
  },
  {
    slug: "jair-barrientos",
    nombre: "Dr. Jair Israel Barrientos Lara",
    foto: fotoBarrientos,
    perfil: "https://www.geologia.unam.mx/comunidad-igl/jair-barrientos",
    correo: "jair@geologia.unam.mx",
  },
];

export const getProfesor = (slug: string) => profesores.find((p) => p.slug === slug);
