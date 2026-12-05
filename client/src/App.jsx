
import { useState, useEffect } from 'react'
import MemoryMatch from './MemoryMatch'
import TicTacToe from './TicTacToe'
import './App.css'

const questions = [
  {
    question: 'Which language is used to create web page structure?',
    options: ['Python', 'HTML', 'Java', 'C++'],
    answer: 'HTML'
  },
  {
    question: 'Which company developed JavaScript?',
    options: ['Microsoft', 'Google', 'Netscape', 'Apple'],
    answer: 'Netscape'
  },
  {
    question: 'Which one is a JavaScript library?',
    options: ['React', 'Django', 'Flask', 'MySQL'],
    answer: 'React'
  },
  {
    question: 'Which symbol is used for comments in JavaScript?',
    options: ['##', '//', '<!--', '**'],
    answer: '//'
  },
  {
    question: 'Which database are we planning to use in PlayForge?',
    options: ['PostgreSQL', 'Photoshop', 'PowerPoint', 'Figma'],
    answer: 'PostgreSQL'
  }
]

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking backend...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(response => {
        if (!response.ok) {
          throw new Error('Server error')
        }
        return response.json()
      })
      .then(data => {
        console.log('Backend response:', data)
        setBackendStatus(data.message)
      })
      .catch(error => {
        console.log('Connection error:', error)
        setBackendStatus('Backend connection failed')
      })
  }, [])

  const [gameStarted, setGameStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [gameFinished, setGameFinished] = useState(false)

  const [memoryStarted, setMemoryStarted] = useState(false)
  const [ticStarted, setTicStarted] = useState(false)

  function startGame() {
    setMemoryStarted(false)
    setTicStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setGameFinished(false)
    setGameStarted(true)
  }

  function selectAnswer(option) {
    if (selectedAnswer !== null) return

    setSelectedAnswer(option)

    if (option === questions[currentQuestion].answer) {
      setScore(previousScore => previousScore + 1)
    }
  }

  function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(previousQuestion => previousQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setGameFinished(true)
    }
  }

  const question = questions[currentQuestion]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">PLAYFORGE</div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#games">Games</a></li>
          <li><a href="#">Leaderboard</a></li>
        </ul>
      </nav>

      <p className="backend-status">
        Backend: {backendStatus}
      </p>

      <section className="hero">
        <h1>Welcome to <span>PlayForge</span></h1>
        <p>Play games. Challenge yourself. Become a champion.</p>

        <button onClick={() =>
          document.getElementById('games').scrollIntoView({
            behavior: 'smooth'
          })
        }>
          Explore Games
        </button>
      </section>

      <section className="games" id="games">
        <h2>Explore Our Games</h2>

        <div className="game-grid">
          <div className="game-card">
            <div className="game-icon">🧠</div>
            <h3>Quiz Battle</h3>
            <p>Test your knowledge and win points.</p>
            <button onClick={startGame}>Play Now</button>
          </div>

          <div className="game-card">
            <div className="game-icon">🎴</div>
            <h3>Memory Match</h3>
            <p>Challenge your memory skills.</p>

            <button onClick={() => {
              setGameStarted(false)
              setTicStarted(false)
              setMemoryStarted(true)
            }}>
              Play Now
            </button>
          </div>

          <div className="game-card">
            <div className="game-icon">⭕</div>
            <h3>Tic Tac Toe</h3>
            <p>Play the classic strategy game.</p>

            <button onClick={() => {
              setGameStarted(false)
              setMemoryStarted(false)
              setTicStarted(true)
            }}>
              Play Now
            </button>
          </div>
        </div>
      </section>

      {memoryStarted && (
        <MemoryMatch
          onBack={() => setMemoryStarted(false)}
        />
      )}

      {ticStarted && (
        <TicTacToe
          onBack={() => setTicStarted(false)}
        />
      )}

      {gameStarted && (
        <section className="quiz-section">
          <h2>🧠 Quiz Battle</h2>

          {!gameFinished ? (
            <>
              <p className="question-count">
                Question {currentQuestion + 1} of {questions.length}
              </p>

              <h3>{question.question}</h3>

              <div className="options">
                {question.options.map((option) => (
                  <button
                    key={option}
                    className={
                      selectedAnswer === option
                        ? option === question.answer
                          ? 'correct'
                          : 'wrong'
                        : ''
                    }
                    onClick={() => selectAnswer(option)}
                    disabled={selectedAnswer !== null}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {selectedAnswer !== null && (
                <>
                  <p className="feedback">
                    {selectedAnswer === question.answer
                      ? 'Correct answer! 🎉'
                      : `Incorrect! Correct answer: ${question.answer}`}
                  </p>

                  <button className="next-button" onClick={nextQuestion}>
                    {currentQuestion === questions.length - 1
                      ? 'See Result'
                      : 'Next Question'}
                  </button>
                </>
              )}

              <p className="score">Score: {score}</p>
            </>
          ) : (
            <div className="result">
              <h3>Quiz Completed! 🎉</h3>
              <p>
                Your final score is {score} out of {questions.length}
              </p>
              <button onClick={startGame}>Play Again</button>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default App
