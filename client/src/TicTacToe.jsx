
import { useState } from 'react'
import './TicTacToe.css'

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ]

  const winner = winningCombinations.find(combination =>
    combination.every(index => board[index] === 'X') ||
    combination.every(index => board[index] === 'O')
  )

  const winnerSymbol = winner ? board[winner[0]] : null
  const isDraw = !winnerSymbol && board.every(cell => cell !== null)

  function handleClick(index) {
    if (board[index] || winnerSymbol || isDraw) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer

    setBoard(newBoard)
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
  }

  function restartGame() {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
  }

  return (
    <section className="tic-game">
      <h2>⭕ Tic Tac Toe</h2>

      <p className="tic-status">
        {winnerSymbol
          ? `Player ${winnerSymbol} Wins! 🎉`
          : isDraw
            ? "It's a Draw!"
            : `Player ${currentPlayer}'s Turn`}
      </p>

      <div className="tic-board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`tic-cell ${cell ? `player-${cell.toLowerCase()}` : ''}`}
            onClick={() => handleClick(index)}
            disabled={Boolean(cell) || Boolean(winnerSymbol) || isDraw}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="tic-restart" onClick={restartGame}>
        Restart Game
      </button>
    </section>
  )
}

export default TicTacToe
