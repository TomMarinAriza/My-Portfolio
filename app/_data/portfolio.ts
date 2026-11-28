export type Project = {
  title: string;
  role: string;
  description: string;
  tags: string[];
  caseStudy: {
    objective: string;
    team: string;
    duration: string;
    contribution: string;
    challenge: string;
    solution: string;
  };
  link?: string;
  trailer?: string;
};

export const projects: Project[] = [
  {
    title: "Asahi: Tamashii no Kitsune",
    role: "Diseño de niveles, gameplay y programación",
    description:
      "Plataformero 2D inspirado en la mitología japonesa. Controlas a un kitsune que busca su propósito en el mundo terrenal.",
    tags: ["Unity", "C#", "PC"],
    caseStudy: {
      objective: "",
      team: "",
      duration: "",
      contribution: "",
      challenge: "",
      solution: "",
    },
    link: "",
    trailer: "",
  },
  {
    title: "Toon Market",
    role: "Programación, gameplay y diseño de niveles",
    description:
      "Juego 3D de supervivencia en un centro comercial habitado por toons. Explora sus pasillos y descubre el oscuro secreto que oculta.",
    tags: ["Godot", "GDScript", "C#", "PC"],
    caseStudy: {
      objective: "",
      team: "",
      duration: "",
      contribution: "",
      challenge: "",
      solution: "",
    },
    link: "",
    trailer: "",
  },
  {
    title: "Dungeon Anti-Cheat",
    role: "Desarrollo integral",
    description:
      "Prototipo top-down en Unity para explorar la integridad de los datos de juego mediante hashes SHA-256.",
    tags: ["Unity", "C#"],
    caseStudy: {
      objective: "",
      team: "",
      duration: "",
      contribution: "",
      challenge: "",
      solution: "",
    },
    link: "https://github.com/TomMarinAriza/dungeon-anticheat",
  },
];

export const skills = [
  "Diseño de niveles",
  "Gameplay 2D",
  "Combate y enemigos",
  "Progresión por habilidades",
  "Optimización",
];

export const toolset = ["Unity", "Blender", "LibreSprite", "Godot", "Notion", "Git"];
