import type { GameData } from "../_types/GameData";

export const games: Record<string, GameData> = {
  loaded: {
    title: "LOADED",
    image: "/images/loaded-key-art.jpg",
    team: ["Bawky", "Chicken_Triceps"],
    clips: [
      { key: "harvest", src: "/images/devlog/bullet-harvest-final.mp4" },
      { key: "gambit", src: "/images/devlog/bullet-gambit-final.mp4" },
      { key: "jackpot", src: "/images/devlog/bullet-jackpot-final.mp4" },
      { key: "clone", src: "/images/devlog/bullet-clone-final.mp4" },
      { key: "finale", src: "/images/devlog/bullet-finale-final.mp4" },
      { key: "parry", src: "/images/devlog/combat-parry.mp4" },
    ],
  },
  parrage: {
    title: "PARRAGE: PARRY TO RELOAD",
    image: "/images/parrage-key-art.jpg",
    team: ["Bawky"],
    clips: [
      { key: "reload", src: "/images/parrage/reload.mp4" },
      { key: "wallrun", src: "/images/parrage/wallrun.mp4" },
      { key: "weapons", src: "/images/parrage/weapons.jpg" },
      { key: "nemoman", src: "/images/parrage/nemoman.jpg" },
      { key: "pingpong", src: "/images/parrage/pingpong.mp4" },
      { key: "counter", src: "/images/parrage/counter.jpg" },
      { key: "phantom", src: "/images/parrage/phantom.mp4" },
      { key: "deflect", src: "/images/parrage/deflect.mp4" },
      { key: "moondance", src: "/images/parrage/moondance.mp4" },
    ],
    trailerUrl: "https://www.youtube.com/embed/z6oTe6d9yy8",
  },
};
