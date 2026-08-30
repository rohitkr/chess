import React, { MouseEventHandler, useState } from "react";

const pieces = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"],
];

const piecesArr: Record<string, string> = {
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

  _: "*",
};

export default () => {
  const board = [
    ["WR", "WN", "WB", "WK", "WQ", "WB", "WN", "WR"],
    ["WP", "WP", "WP", "WP", "WP", "WP", "WP", "WP"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["BP", "BP", "BP", "BP", "BP", "BP", "BP", "BP"],
    ["BR", "BN", "BB", "BK", "BQ", "BB", "BN", "BR"],
  ];
  const [chessBoard, setChessBoard] = useState<(string | null)[][]>(board);
  const [isWTurn, setIsWTurn] = useState(true);
  const [wKpos, setWKPos] = useState([0, 3]);
  const [bKpos, setBKPos] = useState([7, 3]);

  const handleOnClick = (
    row: number,
    col: number,
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    const _chessBoard: (string | null)[][] = chessBoard.map((col) => [...col]);
    const bKingSpace =
      Math.abs(bKpos[0] - row) < 2 && Math.abs(bKpos[1] - col) < 2;
    const whiteKingSpace =
      Math.abs(wKpos[0] - row) < 2 && Math.abs(wKpos[1] - col) < 2;

    if (isWTurn) {
      if (whiteKingSpace && !bKingSpace) {
        _chessBoard[wKpos[0]][wKpos[1]] = null;
        _chessBoard[row][col] = "WK";
        setWKPos([row, col]);
        setIsWTurn(false);
        setChessBoard(_chessBoard);
      }
    } else {
      if (bKingSpace && !whiteKingSpace) {
        _chessBoard[bKpos[0]][bKpos[1]] = null;
        _chessBoard[row][col] = "BK";
        setBKPos([row, col]);
        setIsWTurn(true);
        setChessBoard(_chessBoard);
      }
    }
  };

  const Chess = chessBoard.map((row, rowIndex: number) => (
    <div style={{ display: "flex" }} key={rowIndex}>
      {row.map((col, colIndex: number) => (
        <div
          style={{
            display: "inline-block",
            fontSize: "55px",
            width: "60px",
            height: "60px",
            textAlign: "center",
            alignContent: "center",
            cursor: "pointer",
            backgroundColor: (colIndex + rowIndex) % 2 ? "#6F85B9" : "#eeeeee",
          }}
          key={`${rowIndex}-${colIndex}`}
          onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
            handleOnClick(rowIndex, colIndex, event)
          }
        >
          {col !== null ? piecesArr[col] : ""}
        </div>
      ))}
    </div>
  ));

  return (
    <div
      style={{
        border: "10px solid #000",
        display: "inline-block",
      }}
    >
      {Chess}
    </div>
  );
};
