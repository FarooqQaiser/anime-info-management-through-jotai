// A primitive atom can be any type: booleans, numbers,
// strings, objects, arrays, sets, maps, and so on.

import { atom } from "jotai";

export const countAtom = atom(0);

export const countryAtom = atom("Japan");

export const citiesAtom = atom(["Tokyo", "Kyoto", "Osaka"]);

export const animeAtom = atom([
  {
    title: "Ghost in the shell",
    year: 1995,
    watched: true,
  },
  {
    title: "Srial Experiments Lain",
    year: 1998,
    watched: false,
  },
]);
