import { Color } from '@/types';

const LICHESS_BASE_URL = 'https://lichess.org';

interface Player {
  name: string;
  id: string;
  color: Color;
  rating: number;
}

export interface Puzzle {
  game: {
    id: string;
    perf: {
      key: string;
      name: string;
    };
    rated: true;
    players: [Player, Player];
    pgn: string;
    clock: string;
  };
  puzzle: {
    id: string;
    rating: number;
    plays: number;
    solution: string[];
    themes: string[];
    initialPly: number;
  };
}

export async function getDailyPuzzle() {
  const response = await fetch(`${LICHESS_BASE_URL}/api/puzzle/daily`);
  const data = (await response.json()) as Puzzle;
  return data;
}
