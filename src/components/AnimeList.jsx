import { useAtomValue } from "jotai";
import { animeAtom } from "./PrimitiveAtoms";

export default function AnimeList() {
  //   Read and write from seperate components
  //   When atom values are only read or written, use the
  //   seperate useAtomValue and useSetAtom hooks to optimize
  //   rerenders

  const anime = useAtomValue(animeAtom);

  return (
    <ul>
      {anime.map((item) => (
        <li key={item.title}>{item.title}</li>
      ))}
    </ul>
  );
}
