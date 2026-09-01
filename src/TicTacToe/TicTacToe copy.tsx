import React from "react";
import "./TicTacToe.css";

const TicTac = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

// Hardcoded possible winner map
const winMap = [
    [[0,0],[0,1],[0,2]],
    [[1,0],[1,1],[1,2]],
    [[2,0],[2,1],[2,2]],

    [[0,0],[1,0],[2,0]],
    [[0,1],[1,1],[2,1]],
    [[0,2],[1,2],[2,2]],

    [[0,0],[1,1], [2,2]]
];

const TicTacToe = () => {
  const [crossTurn, setCrossTurn] = React.useState(true);
  const [TicTacData, SetTicTacData] =
    React.useState<(string | null)[][]>(TicTac);
  const [winner, setWinner] = React.useState("");
  const [winnerData, setWinnerData] = React.useState<number[][]>();
  const checkWinner = (r: number, c: number, data: (string | null)[][]) => {
    const key = crossTurn ? "X" : "0";
    winMap.forEach((row, i) => {
      if (
        key === data[row[0][0]][row[0][1]] &&
        key === data[row[1][0]][row[1][1]] &&
        key === data[row[2][0]][row[2][1]]
      ) {
        setWinner(key);
        setWinnerData(row);
        return key;
      }
    });
  };

  const onClickHandler = (rowInd: number, colInd: number) => {
    const _ticTocData = TicTacData.map((row) => [...row]);
    const currentSym = _ticTocData[rowInd][colInd];
    if (currentSym !== null || winner) return;
    if (crossTurn) {
      _ticTocData[rowInd][colInd] = "X";
    } else {
      _ticTocData[rowInd][colInd] = "0";
    }
    SetTicTacData(_ticTocData);
    checkWinner(rowInd, colInd, _ticTocData);
    setCrossTurn(!crossTurn);
  };

  const TicTacRender = TicTacData.map((row, rowInd) => {
    if (winner && winnerData) {
      console.log(winnerData[0], winnerData[1], winnerData[2]);
    }
    return (
      <div className="tictac-row">
        {row.map((col, colInd) => {
          let isWinner = false;
          winnerData?.forEach((v) => {
            if (rowInd === v[0] && colInd === v[1]) {
              isWinner = true;
            }
          });
          return (
            <div
              className={`tictac-cell ${isWinner ? "winner" : ""}`}
              onClick={() => onClickHandler(rowInd, colInd)}
            >
              {col}
            </div>
          );
        })}
      </div>
    );
  });

  return <div className="tictac">{TicTacRender}</div>;
};

export default TicTacToe;
