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
    // ["WR", "WN", "WB", "WK", "WQ", "WB", "WN", "WR"],
    // ["WP", "WP", "WP", "WP", "WP", "WP", "WP", "WP"],
    [null, "WN", null, "WK", null, null, "WN", null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, "BN", null, "BK", null, null, "BN", null],
    // ["BP", "BP", "BP", "BP", "BP", "BP", "BP", "BP"],
    // ["BR", "BN", "BB", "BK", "BQ", "BB", "BN", "BR"],
  ];

  const PIECE_MOVEMENT: Record<string, Function> = {
    WK: (piece: string, row: number, col: number) => handleMovement(piece, row, col),
    BK: (piece: string, row: number, col: number) => handleMovement(piece, row, col),
  };

  const handleMovement = (piece: string, row: number, col: number) => {
    switch (piece) {
      case "WK":
      case "BK":
        kingMovement(row, col);
        setSelected(null);
        setSelectedPiece("");
        break;
    }
  };

  const [chessBoard, setChessBoard] = useState<(string | null)[][]>(board);
  const [isWTurn, setIsWTurn] = useState(true);
  const [wKpos, setWKPos] = useState([0, 3]);
  const [bKpos, setBKPos] = useState([7, 3]);
  const [selected, setSelected] = useState<null | [number, number]>(null);
  const [selectedPiece, setSelectedPiece] = useState("");

  const kingMovement = (row: number, col: number) => {
    const _chessBoard = chessBoard.map((row) => [...row]);
    const currPos = isWTurn ? wKpos : bKpos;
    const currSymbol = isWTurn ? "WK" : "BK";
    if (isValidMove(selectedPiece, row, col)) {
      _chessBoard[currPos[0]][currPos[1]] = null;
      _chessBoard[row][col] = currSymbol;
      isWTurn ? setWKPos([row, col]) : setBKPos([row, col]);
      setIsWTurn(!isWTurn);
      setChessBoard(_chessBoard);
    }
  };

  const isValidMove = (piece: string, r: number, c: number) => {
    const [cRow, cCol] = piece === "WK" ? wKpos : bKpos;
    const [eRow, eCol] = piece === "WK" ? bKpos : wKpos;

    const validMove = Math.abs(cCol - c) < 2 && Math.abs(cRow - r) < 2;
    const enemyValidMove = Math.abs(eCol - c) < 2 && Math.abs(eRow - r) < 2;

    return validMove && !enemyValidMove;
  };

  const selectPiece = (piece: string, row: number, col: number) => {
    // if prev selected are same
    const [pSelRow, pSelCol] = selected ? selected : [-1, -1];
    if (pSelRow === row && pSelCol === col) {
      setSelected(null);
      setSelectedPiece("");
    } else {
      setSelected([row, col]);
      setSelectedPiece(piece);
    }
  };

  const handleOnClick = (
    row: number,
    col: number,
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    // First select the pieces
    const _selectedPiece = chessBoard[row][col];
    if (isWTurn) {
      if (_selectedPiece && /W/.test(_selectedPiece)) {
        selectPiece(_selectedPiece, row, col);
      } else {
        const movementFn = PIECE_MOVEMENT[selectedPiece];
        movementFn && movementFn(selectedPiece, row, col);
      }
    } else {
      if (_selectedPiece && /B/.test(_selectedPiece)) {
        selectPiece(_selectedPiece, row, col);
      } else {
        const movementFn = PIECE_MOVEMENT[selectedPiece];
        movementFn && movementFn(selectedPiece, row, col);
      }
    }
  };

  const Chess = chessBoard.map((row, rowIndex: number) => (
    <div style={{ display: "flex" }} key={rowIndex}>
      {row.map((col, colIndex: number) => {
        const [sRow, sCol] = selected ? selected : [-1, -1];
        const isSelected = sRow === rowIndex && sCol === colIndex;
        const isBlack = (colIndex + rowIndex) % 2;
        let isHighlightedTarge = false;

        if (selectedPiece && col === null) {
          if (selectedPiece === "WK" || selectedPiece === "BK") {
            isHighlightedTarge = isValidMove(selectedPiece, rowIndex, colIndex);
          }
        }

        let backgroundColor = isSelected
          ? isBlack
            ? "#4d67a3"
            : "#d7d0d0"
          : isBlack
            ? "#6F85B9"
            : "#eeeeee";
        if (isHighlightedTarge) {
          backgroundColor = isBlack ? "#8ca0d0" : "#d6caca";
        }

        return (
          <div
            style={{
              display: "inline-block",
              fontSize: isSelected ? "58px" : "55px",
              fontWeight: isSelected ? "bold" : "normal",
              width: "60px",
              height: "60px",
              textAlign: "center",
              alignContent: "center",
              cursor: "pointer",
              backgroundColor: backgroundColor,
            }}
            key={`${rowIndex}-${colIndex}`}
            onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
              handleOnClick(rowIndex, colIndex, event)
            }
          >
            {col !== null ? piecesArr[col] : ""}
          </div>
        );
      })}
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
