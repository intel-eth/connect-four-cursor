export const findLowestRow = (board: number[][], col: number): number => {
  for (let row = board.length - 1; row >= 0; row--) {
    if (board[row][col] === 0) {
      return row;
    }
  }
  return -1;
};

export const checkWin = (
  board: number[][], 
  row: number, 
  col: number, 
  player: number
): boolean => {
  const directions = [
    [0, 1],   // horizontal
    [1, 0],   // vertical
    [1, 1],   // diagonal /
    [1, -1]   // diagonal \
  ];

  for (const [dx, dy] of directions) {
    let count = 1;

    // Check positive direction
    for (let i = 1; i < 4; i++) {
      const newRow = row + dx * i;
      const newCol = col + dy * i;
      if (
        newRow >= 0 && newRow < board.length &&
        newCol >= 0 && newCol < board[0].length &&
        board[newRow][newCol] === player
      ) {
        count++;
      } else {
        break;
      }
    }

    // Check negative direction
    for (let i = 1; i < 4; i++) {
      const newRow = row - dx * i;
      const newCol = col - dy * i;
      if (
        newRow >= 0 && newRow < board.length &&
        newCol >= 0 && newCol < board[0].length &&
        board[newRow][newCol] === player
      ) {
        count++;
      } else {
        break;
      }
    }

    if (count >= 4) return true;
  }

  return false;
};

export const checkDraw = (board: number[][]): boolean => {
  return board.every(row => row.every(cell => cell !== 0));
};