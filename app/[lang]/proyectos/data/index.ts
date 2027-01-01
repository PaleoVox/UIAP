import type { Proyecto } from "./types";
import { heatMark } from "./heatmark";
import { morphoNet } from "./morpho-net";
import { multiMapR } from "./multimapr";
import { paleoCnn } from "./paleo-cnn";
import { paleoMesh } from "./paleo-mesh";

// Agrega aquí cada proyecto nuevo:
// 1) crea un archivo en esta carpeta;
// 2) impórtalo arriba;
// 3) añádelo al arreglo.
export const proyectos: Proyecto[] = [morphoNet, paleoCnn, paleoMesh, multiMapR, heatMark];

export const getProyecto = (slug: string) => proyectos.find((p) => p.slug === slug);

export type { Proyecto } from "./types";
