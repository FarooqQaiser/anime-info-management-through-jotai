import { useSetAtom } from "jotai";
import { animeAtom } from "./PrimitiveAtoms";

export default function AddAnime() {
  //   Read and write from seperate components
  //   When atom values are only read or written, use the
  //   seperate useAtomValue and useSetAtom hooks to optimize
  //   rerenders

  const setAnime = useSetAtom(animeAtom);

  return (
    <button
      onClick={() => {
        setAnime((anime) => [
          ...anime,
          {
            title: "Cowboy Bebop",
            year: 1998,
            watched: false,
          },
        ]);
      }}
    >
      Add Cowboy Bebop
    </button>
  );
}
