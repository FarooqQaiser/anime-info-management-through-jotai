import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  animeAtom,
  citiesAtom,
  countAtom,
  countryAtom,
} from "./components/PrimitiveAtoms";
import AnimeList from "./components/AnimeList";
import AddAnime from "./components/AddAnime";
import ProgressTracker from "./components/ProgressTracker";

export default function App() {
  const [anime, setAnime] = useAtom(animeAtom);
  const [count, setCount] = useAtom(countAtom);
  let country = useAtomValue(countryAtom);
  const cities = useAtomValue(citiesAtom);
  const setCities = useSetAtom(citiesAtom);

  return (
    <>
      {/* Read and write from same component */}
      {/* When atoms are both read and written the same component, 
        use the combined useAtom hook for simplicity */}
      <div className="">
        <ul>
          {anime.map((item) => (
            <li key={item.title}>{item.title}</li>
          ))}
        </ul>
        <button
          className="px-2.5, py-1.5"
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
      </div>
      <AnimeList />
      <AddAnime />
      <ProgressTracker />
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Count: {count}
      </button>
      <p>Country Name: {country}</p>
      {cities.map((city, _i) => (
        <p key={_i}>
          City {_i + 1}: {city}
        </p>
      ))}
      <button
        onClick={() => {
          setCities((city) => [...city, "Nara", "Hiroshima", "Sapporo"]);
        }}
      >
        Add Nara, Hiroshima, Sapporo to cities
      </button>
    </>
  );
}
