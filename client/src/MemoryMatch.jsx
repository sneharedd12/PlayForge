
import { useEffect, useState } from 'react'
import './MemoryMatch.css'

const symbols = ['🎮', '🚀', '⭐', '🎯', '👾', '🏆']

function shuffleCards() {
  const cards = [...symbols, ...symbols].map((symbol, index) => ({
    id: index,
    symbol
  }))

  return cards.sort(() => Math.random() - 0.5)
}

function MemoryMatch({ onBack }) {
  const [cards, setCards] = useState(shuffleCards)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const gameWon = matched.length === cards.length

  useEffect(() => {
    if (gameWon) return

    const timer = setInterval(() => {
      setSeconds(previous => previous + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [gameWon])

  function flipCard(card) {
    if (
      flipped.length === 2 ||
      flipped.includes(card.id) ||
      matched.includes(card.id)
    ) {
      return
    }

    const newFlipped = [...flipped, card.id]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(previous => previous + 1)

      const firstCard = cards.find(
        item => item.id === newFlipped[0]
      )

      if (firstCard.symbol === card.symbol) {
        setMatched(previous => [...previous, ...newFlipped])
        setFlipped([])
      } else {
        setTimeout(() => {
          setFlipped([])
        }, 800)
      }
    }
  }

  function restartGame() {
    setCards(shuffleCards())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setSeconds(0)
  }

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return (
    <section className="memory-game">
      <h2>🃏 Memory Match</h2>

      <p className="memory-description">
        Find all six matching pairs!
      </p>

      <div className="memory-stats">
        <div>
          <strong>Moves</strong>
          <span>{moves}</span>
        </div>

        <div>
          <strong>Time</strong>
          <span>
            {String(minutes).padStart(2, '0')}:
            {String(remainingSeconds).padStart(2, '0')}
          </span>
        </div>

        <div>
          <strong>Matches</strong>
          <span>{matched.length / 2}/6</span>
        </div>
      </div>

      {!gameWon ? (
        <div className="memory-grid">
          {cards.map(card => {
            const isVisible =
              flipped.includes(card.id) ||
              matched.includes(card.id)

            return (
              <button
                key={card.id}
                className={`memory-card ${isVisible ? 'revealed' : ''} ${
                  matched.includes(card.id) ? 'matched' : ''
                }`}
                onClick={() => flipCard(card)}
                disabled={matched.includes(card.id)}
              >
                {isVisible ? card.symbol : '?'}
              </button>
            )
          })}
        </div>
      ) : (
        <div className="memory-win">
          <h3>🎉 You Won!</h3>
          <p>You found all six pairs!</p>
          <p>Total moves: {moves}</p>
          <p>
            Time taken: {minutes}m {remainingSeconds}s
          </p>
        </div>
      )}

      <button className="memory-restart" onClick={restartGame}>
        {gameWon ? 'Play Again' : 'Restart Game'}
      </button>

      <button className="memory-back" onClick={onBack}>
        Back to Games
      </button>
    </section>
  )
}

export default MemoryMatch
