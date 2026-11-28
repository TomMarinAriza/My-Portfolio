export type Project = {
  title: string;
  role: string;
  description: string;
  tags: string[];
  link?: string;
  trailer?: string;
};

export const projects: Project[] = [
  {
    title: "Asahi: Tamashii no Kitsune",
    role: "Diseño de niveles, gameplay y programacion",
    description:
      "Plataformero 2D inspirado en la mitologia japonesa donde el jugador controla a un kistune que busca su proposito en el mundo terrenal.",
    tags: ["Unity", "C#", "PC"],
    link: "https://github.com/TomMarinAriza/Kitsune-videogame-demo",
    trailer: "",
  },
  {
    title: "Toon market",
    role: "Programacion, gameplay y diseño de niveles",
    description:
      "Juego 3D de supervivencia explorando un centro comercial de toons donde el jugador descubre su oscuro secreto.",
    tags: ["Godot", "GDScript y C#", "PC"],
    link: "",
    trailer: "",
  },
  {
    title: "dungeon-anticheat",
    role: "Desarrollador completo",
    description:
      "Un pequeño topdown que demuestra como se implementan algoritmos para prevenir alteracion de la informacion en un videojuego usando SHA-256",
    tags: ["Unity","C#"],
    link: "https://github.com/TomMarinAriza/dungeon-anticheat",
    
  },
];

export const skills = [
  "Diseño de niveles",
  "Gameplay 2D",
  "Combate y enemigos",
  "Progresion por habilidades",
  "Optimizacion",
];

export const toolset = ["Unity", "Blender", "LibreSprite","Godot","Notion","Git"];
