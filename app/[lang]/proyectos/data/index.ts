import type { Proyecto } from "./types";
import { morphoNet } from "./morpho-net";
import { paleoCnn } from "./paleo-cnn";
import { paleoMesh } from "./paleo-mesh";

// Agrega aquí cada proyecto nuevo:
// 1) crea un archivo en esta carpeta;
// 2) impórtalo arriba;
// 3) añádelo al arreglo.
export const proyectos: Proyecto[] = [morphoNet, paleoCnn, paleoMesh];

export const getProyecto = (slug: string) => proyectos.find((p) => p.slug === slug);

export type { Proyecto } from "./types";
