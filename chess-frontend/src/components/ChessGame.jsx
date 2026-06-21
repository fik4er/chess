import React, { useState, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';

const ChessGame = ({ fen, onMove, isReadOnly }) => {
  const [game, setGame] = useState(new Chess(fen));

  useEffect(() => {
    setGame(new Chess(fen));
  }, [fen]);

  const onDrop = (sourceSquare, targetSquare) => {
    if (isReadOnly) return false;

    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q',
      });

      if (move === null) return false;

      setGame(new Chess(game.fen()));
      
      onMove(game.fen());
      return true;
    } catch (error) {
      return false;
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <Chessboard 
        position={game.fen()} 
        onPieceDrop={onDrop}
        arePiecesDraggable={!isReadOnly}
        customBoardStyle={{
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
        }}
      />
      <div style={{ textAlign: 'center', marginTop: '10px', fontWeight: 'bold' }}>
        {isReadOnly ? 'Архив (Только просмотр)' : 'Партия активна (Ваш ход)'}
      </div>
    </div>
  );
};

export default ChessGame;