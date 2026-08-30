import React from "react";
import "./LED.css";

const LED = (props: any) => {
    let COUNT = 50;
    let led = [];
    while (COUNT > 0) {
        led.push(<div
            className={COUNT %2 ? "blinking-led-red" : "blinking-led-white"}
            style={{
                width: "20px",
                height: "20px",
                background: "#fff",
                borderRadius: "50%"
            }} />)
        COUNT--;
    }
    return <div style={{
        height: "50px",
        display: "flex",
        gap: "5px",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#FF0000",
        border: "1px solid #000"
    }}>{led}</div>;
    return <div>Test</div>;
}

export default LED;
