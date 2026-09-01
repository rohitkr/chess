import React from "react";
import "./TicTacToe.css";
// import "./TicTacToeAI.css";

const TicTacToe = () => {
  const TicTacData = new Array(9).fill(null);
  const WINNER_COMBINATION = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 0, 3, 6, 1, 4, 7, 2, 5, 8, 0, 4, 8, 2, 4, 6,
  ];
  const keyMap = {
    o: "O",
    x: "X",
  };
  const [board, setBoard] = React.useState<(null | string)[]>(TicTacData);
  const [xTurn, setXTurn] = React.useState(true);
  const [winner, setWinner] = React.useState<number[]>([]);
  const xWin = Number(sessionStorage.getItem(keyMap.x));
  const oWin = Number(sessionStorage.getItem(keyMap.o));
  const [xWinCount, setXWinCount] = React.useState(xWin);
  const [oWinCount, setOWinCount] = React.useState(oWin);

  React.useEffect(() => {
    setXWinCount(xWin);
    setOWinCount(oWin);
  }, [xWin, oWin]);

  const checkWinner = (board: (string | null)[]) => {
    for (let i = 0; i < WINNER_COMBINATION.length; i += 3) {
      const key = xTurn ? keyMap.x : keyMap.o;
      const win_map = WINNER_COMBINATION;
      if (
        key === board[win_map[i]] &&
        key === board[win_map[i + 1]] &&
        key === board[win_map[i + 2]]
      ) {
        setWinner([win_map[i], win_map[i + 1], win_map[i + 2]]);
        if (key === keyMap.x) {
          sessionStorage.setItem(key, xWinCount + 1 + "");
          setXWinCount(xWinCount + 1);
        } else {
          sessionStorage.setItem(key, oWinCount + 1 + "");
          setOWinCount(oWinCount + 1);
        }

        break;
      }
    }
  };

  const clickHandler = (i: number) => {
    if (winner.length) {
      setBoard(TicTacData);
      setXTurn(!xTurn);
      setWinner([]);
      return;
    }
    const _board = [...board];
    if (_board[i] !== null) {
      return;
    }

    _board[i] = xTurn ? keyMap.x : keyMap.o;
    checkWinner(_board);
    setBoard(_board);
    setXTurn(!xTurn);
  };

  const resetGame = () => {
    setBoard(TicTacData);
    setXTurn(!xTurn);
    setWinner([]);
    setOWinCount(0);
    setXWinCount(0);
    sessionStorage.setItem(keyMap.x, "0");
    sessionStorage.setItem(keyMap.o, "0");
  };

  const Board = board.map((v, i) => {
    return (
      <div
        className={`tictac-grid-cell ${winner.indexOf(i) !== -1 ? "winner" : ""} tictac-${v}`}
        onClick={() => clickHandler(i)}
      >
        {v}
      </div>
    );
  });
  const currKey = xTurn ? keyMap.x : keyMap.o;
  const wins = !xTurn ? keyMap.x : keyMap.o;
  return (
    <div className="tictac">
      <div className="tictac-container">
        <div className="winner-banner">
          <div>
            SCORE{" "}
            <span>
              x: {xWinCount} y: {oWinCount}
            </span>
          </div>
          <div>{winner.length ? `WINNER! ${wins}` : `Turn: ${currKey}`}</div>
        </div>
        <div className="tictac-grid">{Board}</div>
        <div>
          <button className={"reset-btn"} onClick={resetGame}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicTacToe;
