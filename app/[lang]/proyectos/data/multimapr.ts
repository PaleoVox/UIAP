import type { Proyecto } from "./types";

export const multiMapR: Proyecto = {
  slug: "multimapr",
  nombre: "MultiMapR",
  resumen: {
    es: "Paquete de R para mapear y visualizar caracteres discretos en filogenias, con reconstrucción de estados ancestrales y figuras listas para publicar.",
    en: "R package for mapping and visualizing discrete characters on phylogenies, with ancestral state reconstruction and publication-ready figures.",
  },
  descripcion: {
    es: "**MultiMapR** proyecta uno o varios caracteres morfológicos, ecológicos o moleculares directamente sobre un árbol filogenético, ya sea en los terminales o mediante reconstrucción de estados ancestrales.\n\n### Qué permite hacer\n\n- **Mapeo simple** de caracteres en los terminales, como figuras o como ramas coloreadas.\n- **Reconstrucción ancestral** por mayoría ponderada por profundidad o por parsimonia de Fitch (ACCTRAN, DELTRAN y Unambiguous).\n- **Tres topologías:** filograma, cladograma y árbol circular (fan).\n- **Datos flexibles:** árboles en Newick, NEXUS o TNT; matrices en CSV, TNT o NEXUS, con soporte para polimorfismos y estados faltantes o inaplicables.\n- **Exportación** a PNG (300 dpi) y PDF vectorial listos para publicación.\n\n### Dos formas de usarlo\n\n- **Menú interactivo en consola** con `execute_phylogeny()`.\n- **Interfaz gráfica** en Shiny con `run_multimapr_app()`: vista previa en vivo, gráficas de calidad de datos, comparación ACCTRAN / DELTRAN e interfaz en español e inglés.\n\nEl paquete se desarrolla de forma abierta y está disponible en GitHub bajo licencia GPL-3. Autores: Kevin Isaac Alcántara Estrada, Jatziri Linares Rios y Jesús Alberto Díaz Cruz.",
    en: "**MultiMapR** projects one or more morphological, ecological or molecular characters directly onto a phylogenetic tree, either at the terminals or through ancestral state reconstruction.\n\n### What it does\n\n- **Simple mapping** of characters at the terminals, as figures or as coloured branches.\n- **Ancestral reconstruction** with depth-weighted majority or Fitch parsimony (ACCTRAN, DELTRAN and Unambiguous).\n- **Three topologies:** phylogram, cladogram and fan tree.\n- **Flexible input:** trees in Newick, NEXUS or TNT; matrices in CSV, TNT or NEXUS, with support for polymorphisms and missing or inapplicable states.\n- **Export** to 300 dpi PNG and vector PDF, ready for publication.\n\n### Two ways to use it\n\n- **Interactive console menu** through `execute_phylogeny()`.\n- **Graphical interface** built with Shiny through `run_multimapr_app()`: live preview, data-quality plots, ACCTRAN / DELTRAN comparison and a Spanish / English interface.\n\nThe package is developed in the open and available on GitHub under the GPL-3 license. Authors: Kevin Isaac Alcántara Estrada, Jatziri Linares Rios and Jesús Alberto Díaz Cruz.",
  },
  estado: { es: "En desarrollo", en: "In development" },
  colaboradores: ["kevin-isaac"],
  profesores: ["jesus-alberto-diaz-cruz"],
  rolesColaboradores: {
    "kevin-isaac": { es: "Autor y mantenedor", en: "Author and maintainer" },
  },
  enlaces: [{ label: "GitHub", href: "https://github.com/IsaacAE/MultiMapR" }],
};
