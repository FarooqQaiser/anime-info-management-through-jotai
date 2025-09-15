//   Read and write from seperate components
//   When atom values are only read or written, use the
//   seperate useAtomValue and useSetAtom hooks to optimize
//   rerenders

import { useAtomValue } from "jotai";
import { progessAtom } from "./DerivedAtoms";

export default function ProgressTracker() {
  const progress = useAtomValue(progessAtom);

  return <div>{Math.trunc(progress * 100)}% watched</div>;
}
