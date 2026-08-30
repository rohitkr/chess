import React, { MouseEventHandler, useState } from 'react';

const COUNT = 8;
const BKing = <span style={{ color: "#000" }}>♔</span>
const WKing = <span style={{ color: "#9e9b9b" }}>♔</span>


export default () => {
    const [isWhiteTurn, setIsWhiteTurn] = useState(true);
    const Col = [];

    const getValidMove = (col: Number, row: Number, cPos: any) => {
        console.log(cPos, col, row, (cPos[0] + 1 === col || cPos[0] - 1 === col || cPos[0] === col) );
        return true;
        return (cPos[0] + 1 === col || cPos[0] - 1 === col || cPos[0] === col) && 
            (cPos[1] + 1 === row || cPos[1] - 1 === row || cPos[1] === row);
    }

    const handleOnClick = (e: any) => {
        const col = e.target.getAttribute("data-colcount");
        const row = e.target.getAttribute("data-rowcount");
        // console.log(isWhiteTurn?"W":"B", col, row);
        if (isWhiteTurn && getValidMove(col, row, wKingPosition)) {
            setWKingPosition([col, row])
        } else if (getValidMove(col, row, bKingPosition)) {
            setBKingPosition([col, row])
        }

        setIsWhiteTurn(!isWhiteTurn);
        // e.target.innerText = "♔";
    }

    const [bKingPosition, setBKingPosition] = useState([1, 5]);
    const [wKingPosition, setWKingPosition] = useState([8, 4]);



    for (let i = 1; i <= COUNT; i++) {
        const Row = [];
        for (let j = 1; j <= COUNT; j++) {
            const isBKing = bKingPosition[0] == i && bKingPosition[1] == j;
            const isWKing = wKingPosition[0] == i && wKingPosition[1] == j;

            Row.push(<div style={{
                width: "50px",
                height: "50px",
                fontSize: "60px",
                background: (j + i) % 2 ? "#fff" : "#7f7e30"
            }}
                onClick={handleOnClick}
                data-rowcount={j}
                data-colcount={i}
            >{isBKing && BKing || isWKing && WKing}</div>)
        }
        Col.push(<div style={{
            lineHeight: "28px",
            display: "flex",
            alignItems: 'center',
            flexDirection: "row",
        }} >{Row}</div>);
    }
    return <div style={{
        display: 'inline-block',
        textAlign: 'center',
        border: "5px solid #c639dc"
    }}>{Col}</div>
}