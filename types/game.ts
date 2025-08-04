export interface GameState {
  board: number[][];
  currentPlayer: 1 | 2;
  gameOver: boolean;
  winner: number | null;
  animating: boolean;
  droppingPiece: { row: number; col: number } | null;
}

export interface Position {
  row: number;
  col: number;
}

export interface GamePieceProps {
  position: [number, number, number];
  color: number;
  animate?: boolean;
}

export interface GameBoardProps {
  onColumnClick: (col: number) => void;
  gameState: GameState;
}

export type GameAction = 
  | { type: 'DROP_PIECE'; payload: { row: number; col: number } }
  | { type: 'SWITCH_PLAYER' }
  | { type: 'SET_WINNER'; payload: number }
  | { type: 'RESET_GAME' }
  | { type: 'SET_ANIMATING'; payload: boolean };