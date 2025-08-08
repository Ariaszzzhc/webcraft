import { initializeGame } from "./game";

const canvas = document.getElementById("game") as HTMLCanvasElement;

try {
  const game = await initializeGame(canvas);

  game.run();
} catch (e) {
  if (e instanceof Error) {
    console.error(e.message);
  }
}
