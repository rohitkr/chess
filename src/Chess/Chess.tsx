import React, { useState } from "react";
import "./Chess.css";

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
};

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

const PIECE_MOVEMENT: Record<string, Function> = {
  WK: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return target && Math.abs(from[0] - cR) < 2 && Math.abs(from[1] - cC) < 2;
  },
  BK: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return target && Math.abs(from[0] - cR) < 2 && Math.abs(from[1] - cC) < 2;
  },
  WN: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      target &&
      ((Math.abs(from[0] - cR) == 2 && Math.abs(from[1] - cC) == 1) ||
        (Math.abs(from[0] - cR) == 1 && Math.abs(from[1] - cC) == 2))
    );
  },
  BN: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      target &&
      ((Math.abs(from[0] - cR) == 2 && Math.abs(from[1] - cC) == 1) ||
        (Math.abs(from[0] - cR) == 1 && Math.abs(from[1] - cC) == 2))
    );
  },
  WR: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      (target &&
        Math.abs(from[0] - cR) !== 0 &&
        Math.abs(from[1] - cC) === 0) ||
      (Math.abs(from[1] - cC) !== 0 && Math.abs(from[0] - cR) === 0)
    );
  },
  BR: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      (target &&
        Math.abs(from[0] - cR) !== 0 &&
        Math.abs(from[1] - cC) === 0) ||
      (Math.abs(from[1] - cC) !== 0 && Math.abs(from[0] - cR) === 0)
    );
  },
  WB: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return target && Math.abs(from[0] - cR) === Math.abs(from[1] - cC);
  },
  BB: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return target && Math.abs(from[0] - cR) === Math.abs(from[1] - cC);
  },
  WQ: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      target &&
      (Math.abs(from[0] - cR) === Math.abs(from[1] - cC) ||
        (Math.abs(from[0] - cR) !== 0 && Math.abs(from[1] - cC) === 0) ||
        (Math.abs(from[1] - cC) !== 0 && Math.abs(from[0] - cR) === 0))
    );
  },
  BQ: (
    from: [number, number],
    cR: number,
    cC: number,
    sPiece: string,
    tPiece: string,
  ) => {
    const target = tPiece ? sPiece[0] !== tPiece[0] : true;
    return (
      target &&
      (Math.abs(from[0] - cR) === Math.abs(from[1] - cC) ||
        (Math.abs(from[0] - cR) !== 0 && Math.abs(from[1] - cC) === 0) ||
        (Math.abs(from[1] - cC) !== 0 && Math.abs(from[0] - cR) === 0))
    );
  },
};

export default () => {
  const [chessBoard, setChessBoard] = useState<(string | null)[][]>(board);
  const [isWhiteTurn, setIsWhiteTurn] = useState(true);
  const [selectedPiece, setSelectedPiece] = useState<null | string>(null);
  const [selectedCoordinate, setSelectedCoordinate] = useState<
    [number | null, number | null]
  >([null, null]);

  const selectPiece = (
    currentPiece: string,
    currRow: number,
    currCol: number,
    isWhiteTurn: boolean,
  ) => {
    if (
      selectedCoordinate[0] === currRow &&
      selectedCoordinate[1] === currCol
    ) {
      setSelectedPiece(null);
      setSelectedCoordinate([null, null]);
      return true;
    }

    if (
      (isWhiteTurn && /W/.test(currentPiece)) ||
      (!isWhiteTurn && /B/.test(currentPiece))
    ) {
      setSelectedPiece(currentPiece);
      setSelectedCoordinate([currRow, currCol]);
      return true;
    }
  };

  const handleChessClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    currRow: number,
    currCol: number,
  ) => {
    const currentPiece = chessBoard[currRow][currCol];
    if (
      currentPiece &&
      selectPiece(currentPiece, currRow, currCol, isWhiteTurn)
    ) {
      return;
    }

    const _board = chessBoard.map((row) => [...row]);
    const validMovementFn = selectedPiece && PIECE_MOVEMENT[selectedPiece];
    const [oldR, oldC] = selectedCoordinate;
    if (
      validMovementFn &&
      validMovementFn(
        selectedCoordinate,
        currRow,
        currCol,
        selectedPiece,
        currentPiece,
      )
    ) {
      if (oldR !== null && oldC !== null) {
        _board[oldR][oldC] = null;
      }
      _board[currRow][currCol] = selectedPiece;
      setChessBoard(_board);
      setSelectedPiece(null);
      setSelectedCoordinate([null, null]);
      setIsWhiteTurn(!isWhiteTurn);
    }
  };

  const Chess = chessBoard.map((row, rowIndex) => (
    <div className="chess-row" key={rowIndex}>
      {row.map((col, colIndex) => {
        const isDark = (rowIndex + colIndex) % 2;
        const piece = col && piecesArr[col];
        const [sRow, sCol] = selectedCoordinate;
        const isSelected =
          selectedPiece && rowIndex === sRow && colIndex === sCol;

        const isHighligh =
          selectedPiece &&
          PIECE_MOVEMENT[selectedPiece] &&
          PIECE_MOVEMENT[selectedPiece](
            selectedCoordinate,
            rowIndex,
            colIndex,
            selectedPiece,
            col,
          );

        return (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`chess-cell ${isDark ? "dark" : ""}
                ${isSelected ? "selected" : ""}
                ${isHighligh ? "highlight" : ""}`}
            onClick={(event) => handleChessClick(event, rowIndex, colIndex)}
          >
            {piece}
          </div>
        );
      })}
    </div>
  ));

  return <div className="react-chess">{Chess}</div>;
};
