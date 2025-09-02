'use client';

import { Puzzle } from '@/services/lichess.service';
import { Chess } from 'chess.js';
import { useState } from 'react';
import { Chessboard, type PieceDropHandlerArgs } from 'react-chessboard';

interface PuzzleBoardProps {
  puzzle: Puzzle;
}

function parseMove(move: string) {
  return {
    from: move.slice(0, 2),
    to: move.slice(2),
  };
}

export default function PuzzleBoard({ puzzle }: PuzzleBoardProps) {
  // format: [userMove, response, userMove, ...]
  const { solution } = puzzle.puzzle;

  const correctMoves = solution.map(parseMove);
  const { pgn } = puzzle.game;
  const [game, setGame] = useState(() => {
    const chess = new Chess();
    chess.loadPgn(pgn);
    return chess;
  });

  const [moveCount, setMoveCount] = useState(0);
  const isComplete = moveCount * 2 >= correctMoves.length;

  const onPieceDrop = ({
    sourceSquare,
    targetSquare,
  }: PieceDropHandlerArgs): boolean => {
    if (!targetSquare) return false;

    const nextCorrectMove = correctMoves[moveCount * 2];
    const response = correctMoves[moveCount * 2 + 1];
    const newGame = new Chess(game.fen());

    if (
      nextCorrectMove.from !== sourceSquare ||
      nextCorrectMove.to !== targetSquare
    ) {
      newGame.move({
        from: sourceSquare,
        to: targetSquare,
      });
      setGame(newGame);
      const prevGame = new Chess(game.fen());
      setTimeout(() => {
        setGame(prevGame);
      }, 500);
      return false;
    }
    try {
      if (response) {
        newGame.move({
          from: response.from,
          to: response.to,
        });
      }
      setGame(newGame);
      setMoveCount((v) => v + 1);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div suppressHydrationWarning className='size-80 lg:size-130 mx-auto'>
      {isComplete ? (
        <>Puzzle Done</>
      ) : (
        <Chessboard
          options={{
            position: game.fen(),
            // boardOrientation: game.turn() === 'b' ? 'black' : 'white',
            onPieceDrop,
          }}
        />
      )}
    </div>
  );
}
