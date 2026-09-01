import React from 'react';
import LED from "./LED/LED";
import Chess from './Chess2/Chess';
import TicTacToe from './TicTacToe/TicTacToe';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* <TicTacToe /> */}
      <Chess />
    </div>
  );
}

export default App;
