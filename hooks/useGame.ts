import { useReducer, useCallback } from 'react';
import { GameState, GameAction } from '@/types/game';
import { checkWin, findLowestRow } from '@/utils/gameLogic';

const initialState: GameState = {
  board: Array(7).fill(null).map(() => Array(7).fill(0)),
  currentPlayer: 1,
  gameOver: false,
  winner: null,
  animating: false,
  droppingPiece: null, // Add droppingPiece to track the piece being animated
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'DROP_PIECE':
      const newBoard = state.board.map(row => [...row]);
      const row = findLowestRow(newBoard, action.payload.col);
      if (row === -1) return state; // Column full

      newBoard[row][action.payload.col] = state.currentPlayer;
      return { 
        ...state, 
        board: newBoard, 
        animating: true, 
        droppingPiece: { row, col: action.payload.col } // Set droppingPiece
      };
    
    case 'SWITCH_PLAYER':
      return { 
        ...state, 
        currentPlayer: state.currentPlayer === 1 ? 2 : 1, 
        droppingPiece: null // Reset droppingPiece after switch
      };
    
    case 'SET_WINNER':
      return { 
        ...state, 
        winner: action.payload, 
        gameOver: true, 
        droppingPiece: null // Reset droppingPiece on game end
      };
    
    case 'RESET_GAME':
      return initialState;
    
    case 'SET_ANIMATING':
      return { ...state, animating: action.payload };
    
    default:
      return state;
  }
}

export const useGame = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const dropPiece = useCallback((col: number) => {
    if (state.gameOver || state.animating) return false;

    const row = findLowestRow(state.board, col);
    if (row === -1) return false; // Column full

    dispatch({ type: 'DROP_PIECE', payload: { row, col } });

    // Check for win
    const newBoard = state.board.map(row => [...row]);
    newBoard[row][col] = state.currentPlayer;
    
    const winner = checkWin(newBoard, row, col, state.currentPlayer);
    
    setTimeout(() => {
      dispatch({ type: 'SET_ANIMATING', payload: false });
      
      if (winner) {
        dispatch({ type: 'SET_WINNER', payload: state.currentPlayer });
      } else {
        dispatch({ type: 'SWITCH_PLAYER' });
      }
    }, 800);

    return true;
  }, [state]);

  const resetGame = useCallback(() => {
    dispatch({ type: 'RESET_GAME' });
  }, []);

  return {
    gameState: state,
    dropPiece,
    resetGame,
  };
};