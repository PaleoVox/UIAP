import type { Proyecto } from "./types";

export const paleoCnn: Proyecto = {
  slug: "paleo-cnn",
  nombre: "Paleo-CNN",
  resumen: {
    es: "Clasificación de restos fósiles a partir de mallas 3D con aprendizaje profundo y aumento de datos tafonómico.",
    en: "Classification of fossil remains from 3D meshes using deep learning and taphonomic data augmentation.",
  },
  descripcion: {
    es: "Paleo-CNN es un proyecto de clasificación de restos fósiles a partir de mallas 3D. El flujo de trabajo incluye la adquisición y curación del dataset Ozboneviz, la voxelización de las mallas, el aumento de datos tafonómico mediante PaleoVox y el entrenamiento de una red neuronal convolucional 3D.\n\nComo parte del proyecto se desarrolló un catálogo web del dataset para uso interno que permite explorar especies, tipos de hueso, modalidades y particiones de entrenamiento, validación y prueba. El modelo se encuentra en desarrollo.",
    en: "Paleo-CNN is a project for classifying fossil remains from 3D meshes. The workflow includes acquiring and curating the Ozboneviz dataset, voxelizing the meshes, taphonomic data augmentation through PaleoVox, and training a 3D convolutional neural network.\n\nAs part of the project, an internal web catalog of the dataset was developed to explore species, bone types, modalities and training, validation and test splits. The model is currently in development.",
  },
  estado: { es: "En desarrollo", en: "In development" },
  periodo: "2026 — presente",
  colaboradores: ["admin-zaid-ibanez", "alan-gabriel-amaro-colin"],
  profesores: ["jesus-alberto-diaz-cruz", "jair-barrientos"],
  rolesColaboradores: {
    "alan-gabriel-amaro-colin": { es: "Consultor", en: "Consultant" },
  },
};
