import type { Proyecto } from "./types";

export const heatMark: Proyecto = {
  slug: "heatmark",
  nombre: "HeatMark",
  resumen: {
    es: "Red neuronal convolucional que coloca landmarks bidimensionales de forma automática a partir de mapas de calor.",
    en: "Convolutional neural network that places two-dimensional landmarks automatically using heatmaps.",
  },
  descripcion: {
    es: "**HeatMark** es una red neuronal convolucional para la colocación automatizada de landmarks 2D en imágenes. Colocar landmarks a mano es lento y varía entre observadores; HeatMark busca hacerlo de forma rápida y reproducible para los análisis de morfometría geométrica.\n\n### Cómo funciona\n\n- **Modelo:** backbone preentrenado **EfficientNetB3** con un decodificador tipo U-Net con conexiones de salto.\n- **Salida:** un mapa de calor gaussiano por landmark; la posición final se obtiene con un refinamiento subpíxel (soft-argmax local).\n- **Función de pérdida:** *focal loss* para mapas de calor (al estilo CornerNet / CenterNet), combinada con una pérdida sobre coordenadas.\n- **Datos:** aumento de datos geométrico y fotométrico que transforma imágenes y landmarks a la vez, calculado una sola vez en disco y servido con `tf.data` para no dejar a la GPU esperando.\n- **Entrenamiento:** en dos fases, con ajuste fino (*fine-tuning*) del backbone y particiones que evitan filtrar variantes aumentadas de una misma imagen entre entrenamiento y prueba.\n\n### Resultados\n\nEl modelo devuelve los landmarks en formato **TPS**, compatible con el software de morfometría geométrica habitual, además de reportes con el error medio por landmark sobre el conjunto de prueba.",
    en: "**HeatMark** is a convolutional neural network for the automated placement of 2D landmarks on images. Placing landmarks by hand is slow and varies between observers; HeatMark aims to do it quickly and reproducibly for geometric morphometrics analyses.\n\n### How it works\n\n- **Model:** pre-trained **EfficientNetB3** backbone with a U-Net-style decoder using skip connections.\n- **Output:** one Gaussian heatmap per landmark; the final position comes from a sub-pixel refinement (local soft-argmax).\n- **Loss:** heatmap *focal loss* (CornerNet / CenterNet style), combined with a coordinate loss.\n- **Data:** geometric and photometric augmentation that transforms images and landmarks together, computed once on disk and served through `tf.data` so the GPU never waits on the CPU.\n- **Training:** two phases, with fine-tuning of the backbone and splits that keep augmented variants of the same image from leaking between training and test.\n\n### Results\n\nThe model outputs landmarks in **TPS** format, compatible with standard geometric morphometrics software, along with reports of the mean error per landmark on the test set.",
  },
  estado: { es: "En desarrollo", en: "In development" },
  colaboradores: ["kevin-isaac", "francisco-miranda-vazquez"],
  profesores: ["jesus-alberto-diaz-cruz"],
  rolesColaboradores: {
    "kevin-isaac": { es: "Desarrollador", en: "Developer" },
  },
};
