import React, { useState } from "react";
import "./Chess.css";

const piecesMap: Record<string, string> = {
  BR: "♜",
  BN: "♞",
  BB: "♝",
  BP: "♟",
  BQ: "♚",
  BK: "♛",

  WR: "♖",
  WN: "♘",
  WB: "♝",
  WP: "♗",
  WQ: "♔",
  WK: "♕",
};

const BOARD = [
  ["WR", "WN", "WB", "WK", "WQ", "WB", "WN", "WR"],
  ["WP", "WP", "WP", "WP", "WP", "WP", "WP", "WP"],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ["BP", "BP", "BP", "BP", "BP", "BP", "BP", "BP"],
  ["BR", "BN", "BB", "BK", "BQ", "BB", "BN", "BR"],
];

const validateKingMove = (
  pieceR: number,
  pieceC: number,
  r: number,
  c: number,
  board: (string | null)[][],
  piece: string,
  activePiece: string,
) => {
  const enemyPiece = activePiece === "WK" ? "BK" : "WK";
  let enemyKingR = -1,
    enemyKingC = -1;
  // Find the enemy king position
  outer: for (let r = 0; r < board.length; r++) {
    const row = board[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === enemyPiece) {
        enemyKingR = r;
        enemyKingC = c;
        break outer;
      }
    }
  }
  const isValidMove = Math.abs(pieceR - r) < 2 && Math.abs(pieceC - c) < 2;
  const isValidEnemyMove =
    Math.abs(enemyKingR - r) < 2 && Math.abs(enemyKingC - c) < 2;
  const notSelfSpace = piece && piece[0] === activePiece[0];
  return isValidMove && !isValidEnemyMove && !notSelfSpace;
};

const validatePawnMove = (
  pieceR: number,
  pieceC: number,
  r: number,
  c: number,
  board: (string | null)[][],
  piece: string,
  activePiece: string,
) => {
  const enemyPiece = activePiece === "WK" ? "BK" : "WK";
  let enemyKingR = -1,
    enemyKingC = -1;
  // Find the enemy king position
  outer: for (let r = 0; r < board.length; r++) {
    const row = board[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === enemyPiece) {
        enemyKingR = r;
        enemyKingC = c;
        break outer;
      }
    }
  }
  const isValidMove = Math.abs(pieceR - r) < 2 && Math.abs(pieceC - c) < 2;
  const isValidEnemyMove =
    Math.abs(enemyKingR - r) < 2 && Math.abs(enemyKingC - c) < 2;
  const notSelfSpace = piece && piece[0] === activePiece[0];
  return isValidMove && !isValidEnemyMove && !notSelfSpace;
};

const MOVE_VALIDATION_MAP: Record<string, Function> = {
  WK: (...args: Parameters<typeof validateKingMove>) =>
    validateKingMove(...args),
  BK: (...args: Parameters<typeof validateKingMove>) =>
    validateKingMove(...args),
  WP: (...args: Parameters<typeof validatePawnMove>) =>
    validatePawnMove(...args),
  BP: (...args: Parameters<typeof validatePawnMove>) =>
    validatePawnMove(...args),
};

const Chess = () => {
  const [chessBoard, setChessBoard] = useState<(string | null)[][]>(BOARD);
  const [activePiece, setActivePiece] = useState<null | string>(null);
  const [activePieceCorr, setActivePieceCorr] = useState<(null | number)[]>([
    null,
    null,
  ]);
  const [isWhiteTurn, setIsWhiteTurn] = useState<boolean>(true);

  const selectPiece = (
    piece: string,
    pieceR: number | null,
    pieceC: number | null,
    r: number,
    c: number,
  ) => {
    if (piece) {
      if (pieceR !== null && pieceC !== null) {
        if (r === pieceR && c === pieceC) {
          setActivePiece(null);
          setActivePieceCorr([null, null]);
          return true;
        }
      }
      if (isWhiteTurn && /^W/.test(piece)) {
        setActivePiece(piece);
        setActivePieceCorr([r, c]);
        return true;
      }
      if (!isWhiteTurn && /^B/.test(piece)) {
        setActivePiece(piece);
        setActivePieceCorr([r, c]);
        return true;
      }
    }
    return false;
  };

  const clickHandler = (r: number, c: number) => {
    const _chessBoard = chessBoard.map((row) => [...row]);
    const piece = _chessBoard[r][c] || "";
    // Add validation logic here
    const [pieceR, pieceC] = activePieceCorr;

    if (!selectPiece(piece, pieceR, pieceC, r, c)) {
      if (pieceR !== null && pieceC !== null && activePiece) {
        const validateMoveFn = MOVE_VALIDATION_MAP[activePiece];
        if (
          validateMoveFn &&
          validateMoveFn(pieceR, pieceC, r, c, _chessBoard, piece, activePiece)
        ) {
          _chessBoard[pieceR][pieceC] = null;
          _chessBoard[r][c] = activePiece;
          setActivePiece(null);
          setActivePieceCorr([null, null]);
          setChessBoard(_chessBoard);
          setIsWhiteTurn(!isWhiteTurn);
        }
      }
    }
  };
  const Board = chessBoard.map((row, rowInd) => {
    return row.map((col, colInd) => {
      const isDark = (rowInd + colInd) % 2;
      const currentPiece = (col && piecesMap[col]) || "";
      const [selCorrR, selCorrC] = activePieceCorr;
      const isActive = rowInd === selCorrR && colInd === selCorrC;
      let highlight = false;
      if (activePiece) {
        const validateFn = MOVE_VALIDATION_MAP[activePiece];

        if (
          validateFn &&
          validateFn(
            selCorrR,
            selCorrC,
            rowInd,
            colInd,
            chessBoard,
            col,
            activePiece,
          )
        ) {
          highlight = true;
        }
      }

      return (
        <div
          className={`chess-cell
            ${isDark ? "dark" : "light"}
            ${isActive ? "active" : ""}
            ${highlight ? "highlight" : ""}
        `}
          onClick={() => clickHandler(rowInd, colInd)}
        >
          {currentPiece}
        </div>
      );
    });
  });
  return (
    <div className="chess">
      <div className="chess-container">
        <div className="chess-grid">{Board}</div>
      </div>
    </div>
  );
};

export default Chess;
