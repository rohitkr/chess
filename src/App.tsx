import React from 'react';
import LED from "./LED/LED";
import Chess from './Chess/Chess';
import TicTacToe from './TicTacToe/TicTacToe';
import './App.css';

function App() {
  return (
    <div className="App">
      <TicTacToe />
      <Chess />
    </div>
  );
}

export default App;
