// A little play in plain characters: a cat wanders in, sits, spots a moth,
// stalks and chases it, misses, washes, naps, then stretches and leaves.
// `catScene(frame, columns)` returns the text for one frame, `columns` wide.

const ROWS = 6;

const WALK = [
  ["  __      /\\_/\\", " /  \\____( o.o )", "     )  ___  (", "    /_/    \\_\\"],
  ["  __      /\\_/\\", " /  \\____( o.o )", "     (  ___  )", "     \\_\\   /_/"],
];

const RUN = [
  [" ~~-.______/\\_/\\", "     \\____ ( >.< )", "   _/     \\_  \\_", "  /         \\   \\"],
  ["   __      /\\_/\\", " ~~  \\____( >.< )", "      \\  _  /", "       \\/ \\/"],
];

const sit = (eyes: string, tail: string) => [
  "   /\\_/\\",
  `  ( ${eyes} )`,
  "  /|   |\\",
  ` (_|___|_)${tail}`,
];

const crouch = (tail: string) => [
  "",
  "        /\\_/\\",
  ` ${tail}.___( O.O )`,
  "  /__,----,__\\",
];

const POUNCE = ["        ___/\\_/\\", "  ~~~--'   >.< )==", "      \\_  _/", ""];

const wash = (paw: string, eyes: string) => [
  "   /\\_/\\",
  `  ( ${eyes} )${paw}`,
  "  /|   |",
  " (_|___|_)",
];

const SLEEP = ["", "    /\\_/\\", " .-( -.- )-.", "(___________)~"];

const STRETCH = ["            /\\_/\\", "      _____( -o- )", " ~\\__/  ___  /", "    /_/  /_/"];

export const catScene = (frame: number, columns: number) => {
  const grid = Array.from({ length: ROWS }, () => Array(columns).fill(" "));
  const stamp = (lines: string[], x: number, y: number) => {
    lines.forEach((line, row) => {
      for (let i = 0; i < line.length; i++) {
        const column = Math.round(x) + i;
        const target = grid[y + row];
        if (target && column >= 0 && column < columns && line[i] !== " ") {
          target[column] = line[i];
        }
      }
    });
  };
  const ground = 2; // sprites are four lines tall and stand on the last row

  const spot = Math.max(2, Math.floor(columns * 0.2)); // where the cat first sits
  const far = Math.max(spot + 24, Math.floor(columns * 0.66)); // where the moth appears

  const walkIn = spot + 18;
  const sitting = 30;
  const stalking = 16;
  const chase = Math.ceil((far - 8 - spot) / 2);
  const pounce = 7;
  const watching = 10;
  const washing = 26;
  const napping = 44;
  const stretching = 8;
  const landing = far - 8 + pounce * 2;
  const walkOut = columns - landing + 4;
  const total =
    walkIn + sitting + stalking + chase + pounce + watching + washing + napping + stretching + walkOut;

  let t = ((frame % total) + total) % total;
  const moth = (x: number, y: number) =>
    stamp([t % 2 ? "}i{" : "-i-"], x, Math.max(0, Math.round(y)));

  if (t < walkIn) {
    stamp(WALK[Math.floor(t / 2) % 2], -18 + t, ground);
  } else if ((t -= walkIn) < sitting) {
    const eyes = t % 13 < 2 ? "-.-" : t > 18 ? "o.O" : "o.o";
    stamp(sit(eyes, ["~", "_", "/", "_"][Math.floor(t / 2) % 4]), spot, ground);
    if (t > 18) moth(far + Math.sin(t) * 2, 1 + Math.sin(t * 0.7));
  } else if ((t -= sitting) < stalking) {
    stamp(crouch(t % 2 ? "~~" : "-~"), spot + Math.floor(t / 4), ground);
    if (t < 6) stamp(["!"], spot + 14, 1);
    moth(far + Math.sin(t) * 2, 1 + Math.sin(t * 0.7));
  } else if ((t -= stalking) < chase) {
    stamp(RUN[t % 2], spot + 4 + t * 2, ground);
    moth(far + t * 0.6 + Math.sin(t) * 2, 1 + Math.sin(t * 0.7));
  } else if ((t -= chase) < pounce) {
    const lift = [1, 2, 2, 2, 1, 0, 0][t];
    stamp(POUNCE, far - 8 + t * 2, ground - lift);
    moth(far + chase * 0.6 + t * 3, 1 - t * 0.4);
  } else if ((t -= pounce) < watching) {
    stamp(sit(t < 6 ? "o.o" : "-.-", "_"), landing, ground);
    moth(far + chase * 0.6 + pounce * 3 + t * 3, 0);
  } else if ((t -= watching) < washing) {
    const lick = Math.floor(t / 3) % 2;
    stamp(wash(lick ? "/" : "|", lick ? "-.-" : "-.o"), landing, ground);
  } else if ((t -= washing) < napping) {
    stamp(SLEEP, landing, ground);
    const z = Math.floor(t / 4) % 4;
    if (z > 0) stamp(["z"], landing + 12, 2);
    if (z > 1) stamp(["z"], landing + 14, 1);
    if (z > 2) stamp(["Z"], landing + 16, 0);
  } else if ((t -= napping) < stretching) {
    stamp(STRETCH, landing, ground);
  } else {
    t -= stretching;
    stamp(WALK[Math.floor(t / 2) % 2], landing + t, ground);
  }

  return grid.map((row) => row.join("").replace(/\s+$/, "")).join("\n");
};

// The still picture for visitors who prefer reduced motion: the cat sitting.
export const catSceneStill = (columns: number) =>
  catScene(Math.max(2, Math.floor(columns * 0.2)) + 18 + 5, columns);
