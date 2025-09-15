// A dervied atom can read from other atoms before returing
// its own value.

import { atom } from "jotai";
import { animeAtom } from "./PrimitiveAtoms";

export const progessAtom = atom((get) => {
  const anime = get(animeAtom);
  return anime.filter((item) => item.watched).length / anime.length;
});
