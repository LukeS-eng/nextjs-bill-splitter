// index.js lists every animal the user can pick, with its special move.
// To add a new animal: make a new file in this folder and add it here.
import Dragon from "./Dragon";
import Dog from "./Dog";
import Snake from "./Snake";
import Lizard from "./Lizard";
import Hippo from "./Hippo";

export const ANIMALS = [
  { id: "dragon", name: "Dragon", emoji: "🐉", power: "Breathes fire to burn away the paper cover.", Scene: Dragon },
  { id: "dog", name: "Dog", emoji: "🐶", power: "Yanks the picnic cloth off with its teeth.", Scene: Dog },
  { id: "snake", name: "Snake", emoji: "🐍", power: "Slithers across and writes the total with its tail.", Scene: Snake },
  { id: "lizard", name: "Lizard", emoji: "🦎", power: "Wipes the fog off the sign with its hand.", Scene: Lizard },
  { id: "hippo", name: "Hippo", emoji: "🦛", power: "Rises from the river and yawns. The total is on its tongue!", Scene: Hippo },
];
