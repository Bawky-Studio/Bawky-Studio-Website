import type { GameData } from "../_types/GameData";

export const games: Record<string, GameData> = {
  loaded: {
    title: "LOADED",
    image: "/images/loaded-key-art.jpg",
    team: ["Bawky", "Chicken_Triceps"],
    // The homepage shows the first three.
    clips: [
      { key: "harvest", src: "/images/devlog/bullet-harvest-final.mp4" },
      { key: "gambit", src: "/images/devlog/bullet-gambit-final.mp4" },
      { key: "jackpot", src: "/images/devlog/bullet-jackpot-final.mp4" },
      { key: "clone", src: "/images/devlog/bullet-clone-final.mp4" },
      { key: "finale", src: "/images/devlog/bullet-finale-final.mp4" },
      { key: "parry", src: "/images/devlog/combat-parry.mp4" },
    ],
  },
};
