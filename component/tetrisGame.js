// game.js
export const ROWS = 20;
export const COLS = 10;

// Piezas
export const TETROMINOS = {
  I: { shape: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]], color: 'cyan' },
  O: { shape: [[1,1],[1,1]], color: 'yellow' },
  T: { shape: [[0,1,0],[1,1,1],[0,0,0]], color: 'purple' },
  L: { shape: [[1,0,0],[1,1,1],[0,0,0]], color: 'orange' },
  J: { shape: [[0,0,1],[1,1,1],[0,0,0]], color: 'blue' },
  S: { shape: [[0,1,1],[1,1,0],[0,0,0]], color: 'green' },
  Z: { shape: [[1,1,0],[0,1,1],[0,0,0]], color: 'red' },
};

// Crear tablero vacío
export function createEmptyGrid() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

// Generar pieza aleatoria
export function randomPiece() {
  const keys = Object.keys(TETROMINOS);
  const key = keys[Math.floor(Math.random() * keys.length)];
  return { ...TETROMINOS[key], row: 0, col: 3 };
}

// Rotar matriz
export function rotate(matrix) {
  return matrix[0].map((_, i) => matrix.map(row => row[i]).reverse());
}

// Detectar colisión
export function checkCollision(grid, piece, rowOffset = 0, colOffset = 0) {
  const { shape, row, col } = piece;
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        const newRow = row + r + rowOffset;
        const newCol = col + c + colOffset;
        if (
          newCol < 0 || newCol >= COLS ||
          newRow >= ROWS ||
          (newRow >= 0 && grid[newRow][newCol])
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

// Limpiar líneas completas
export function clearLines(grid) {
  const newGrid = grid.filter(row => row.some(cell => !cell));
  while (newGrid.length < ROWS) {
    newGrid.unshift(Array(COLS).fill(null));
  }
  return newGrid;
}

// Fijar pieza en el tablero
export function placePiece(grid, piece) {
  const newGrid = grid.map(row => [...row]);
  piece.shape.forEach((r, i) => {
    r.forEach((cell, j) => {
      if (cell && piece.row + i >= 0) {
        newGrid[piece.row + i][piece.col + j] = piece.color;
      }
    });
  });
  return newGrid;
}

// Clase del juego que maneja todo
export class TetrisGame {
  constructor() {
    this.grid = createEmptyGrid();
    this.currentPiece = randomPiece();
    this.gameOver = false;
  }

  moveDown() {
    if (this.gameOver) return;
    if (!checkCollision(this.grid, this.currentPiece, 1, 0)) {
      this.currentPiece.row += 1;
    } else {
      this.grid = placePiece(this.grid, this.currentPiece);
      this.grid = clearLines(this.grid);
      this.currentPiece = randomPiece();
      if (checkCollision(this.grid, this.currentPiece)) {
        this.gameOver = true;
      }
    }
  }

  moveLeft() {
    if (!checkCollision(this.grid, this.currentPiece, 0, -1)) {
      this.currentPiece.col -= 1;
    }
  }

  moveRight() {
    if (!checkCollision(this.grid, this.currentPiece, 0, 1)) {
      this.currentPiece.col += 1;
    }
  }

  rotatePiece() {
    const rotated = rotate(this.currentPiece.shape);
    if (!checkCollision(this.grid, { ...this.currentPiece, shape: rotated })) {
      this.currentPiece.shape = rotated;
    }
  }

  getDisplayGrid() {
    const displayGrid = this.grid.map(row => [...row]);
    this.currentPiece.shape.forEach((r, i) => {
      r.forEach((cell, j) => {
        if (cell && this.currentPiece.row + i >= 0) {
          displayGrid[this.currentPiece.row + i][this.currentPiece.col + j] = this.currentPiece.color;
        }
      });
    });
    return displayGrid;
  }
}
