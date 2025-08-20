import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [mode, setMode] = useState("facil"); // modo de juego

  const winnerInfo = calculateWinner(board);
  const winnerPlayer = winnerInfo?.winner;
  const winningLine = winnerInfo?.line || [];

  // Turno de la computadora
  useEffect(() => {
    if (mode !== "amigo" && !isXNext && !winnerPlayer) {
      const timer = setTimeout(() => {
        makeComputerMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, winnerPlayer, mode, board]);

  const handleClick = (index) => {
    if (winnerPlayer || board[index]) return;

    const newBoard = [...board];

    if (mode === "amigo") {
      newBoard[index] = isXNext ? "X" : "O";
      setBoard(newBoard);
      setIsXNext(!isXNext);
      return;
    }

    if (isXNext) {
      newBoard[index] = "X";
      setBoard(newBoard);
      setIsXNext(false);
    }
  };

  const makeComputerMove = () => {
    if (mode === "facil") {
      makeRandomMove();
    } else if (mode === "medio") {
      makeMediumMove();
    } else if (mode === "dificil") {
      makeBestMove();
    }
  };

  const makeRandomMove = () => {
    const emptySquares = board
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null);

    if (emptySquares.length === 0) return;

    const randomIndex =
      emptySquares[Math.floor(Math.random() * emptySquares.length)];

    const newBoard = [...board];
    newBoard[randomIndex] = "O";
    setBoard(newBoard);
    setIsXNext(true);
  };

  const makeMediumMove = () => {
    // Gana si puede
    for (let i = 0; i < board.length; i++) {
      if (!board[i]) {
        const newBoard = [...board];
        newBoard[i] = "O";
        if (calculateWinner(newBoard)?.winner === "O") {
          setBoard(newBoard);
          setIsXNext(true);
          return;
        }
      }
    }
    // Bloquea al jugador
    for (let i = 0; i < board.length; i++) {
      if (!board[i]) {
        const newBoard = [...board];
        newBoard[i] = "X";
        if (calculateWinner(newBoard)?.winner === "X") {
          newBoard[i] = "O";
          setBoard(newBoard);
          setIsXNext(true);
          return;
        }
      }
    }
    makeRandomMove();
  };

  const makeBestMove = () => {
    const bestMove = minimax(board, "O").index;
    if (bestMove !== undefined) {
      const newBoard = [...board];
      newBoard[bestMove] = "O";
      setBoard(newBoard);
      setIsXNext(true);
    } else {
      makeRandomMove();
    }
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const renderSquare = (index) => {
    const isWinningSquare = winningLine.includes(index);
    return (
      <button
        className={`square ${isWinningSquare ? "winning" : ""}`}
        onClick={() => handleClick(index)}
        style={{
          color:
            board[index] === "X"
              ? "red"
              : board[index] === "O"
              ? "green"
              : "black",
        }}
      >
        {board[index]}
      </button>
    );
  };

  let status;
  if (winnerPlayer) {
    status =
      winnerPlayer === "X"
        ? "¡Ganaste! 🎉"
        : mode === "amigo"
        ? `Ganador: ${winnerPlayer}`
        : "La computadora ganó 🤖";
  } else if (board.every(Boolean)) {
    status = "Empate 😅";
  } else {
    status =
      isXNext
        ? "Tu turno (X)"
        : mode === "amigo"
        ? "Turno: O"
        : "Turno de la IA (O)";
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe🐱</h1>
      <label>
        Nivel de juego:
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            handleReset();
          }}
        >
          <option value="facil">Fácil</option>
          <option value="medio">Medio</option>
          <option value="dificil">Difícil</option>
          <option value="amigo">Jugar con amigo</option>
        </select>
      </label>
      <div className="status">{status}</div>
      <div className="board">
        <div className="row">
          {renderSquare(0)}
          {renderSquare(1)}
          {renderSquare(2)}
        </div>
        <div className="row">
          {renderSquare(3)}
          {renderSquare(4)}
          {renderSquare(5)}
        </div>
        <div className="row">
          {renderSquare(6)}
          {renderSquare(7)}
          {renderSquare(8)}
        </div>
      </div>
      <button className="reset" onClick={handleReset}>
        Reiniciar
      </button>
    </div>
  );
}

// -------------------- Funciones auxiliares --------------------

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

// Minimax
function minimax(newBoard, player) {
  const availSpots = newBoard
    .map((val, idx) => (val === null ? idx : null))
    .filter((val) => val !== null);

  const huPlayer = "X";
  const aiPlayer = "O";

  if (calculateWinner(newBoard)?.winner === huPlayer) return { score: -10 };
  if (calculateWinner(newBoard)?.winner === aiPlayer) return { score: 10 };
  if (availSpots.length === 0) return { score: 0 };

  const moves = [];

  for (let i = 0; i < availSpots.length; i++) {
    const move = {};
    move.index = availSpots[i];
    newBoard[availSpots[i]] = player;

    if (player === aiPlayer) {
      move.score = minimax(newBoard, huPlayer).score;
    } else {
      move.score = minimax(newBoard, aiPlayer).score;
    }

    newBoard[availSpots[i]] = null;
    moves.push(move);
  }

  let bestMove;
  if (player === aiPlayer) {
    let bestScore = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score > bestScore) {
        bestScore = moves[i].score;
        bestMove = moves[i];
      }
    }
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score < bestScore) {
        bestScore = moves[i].score;
        bestMove = moves[i];
      }
    }
  }

  return bestMove;
}

export default App;
