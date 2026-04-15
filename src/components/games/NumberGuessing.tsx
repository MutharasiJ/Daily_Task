import { useState } from 'react'
import { playSound } from '../../utils/soundHelper'

function NumberGuessing() {
  const [target, setTarget] = useState(Math.floor(Math.random() * 100) + 1)
  const [guess, setGuess] = useState('')
  const [message, setMessage] = useState('Guess a number between 1 and 100')
  const [attempts, setAttempts] = useState(0)

  const handleGuess = () => {
    const num = parseInt(guess)
    if (isNaN(num)) return
    setAttempts(attempts + 1)
    playSound('click')
    
    if (num === target) {
      setMessage(`Correct! You guessed it in ${attempts + 1} attempts.`)
      playSound('win')
    } else if (num < target) {
      setMessage('Too low! Try again.')
      playSound('error')
    } else {
      setMessage('Too high! Try again.')
      playSound('error')
    }
    setGuess('')
  }

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1)
    setGuess('')
    setMessage('Guess a number between 1 and 100')
    setAttempts(0)
    playSound('correct')
  }

  return (
    <div className="text-center">
      <h3>Number Guessing Game</h3>
      <p>{message}</p>
      <div className="mb-3">
        <input
          type="number"
          className="form-control d-inline-block w-50"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter your guess"
          onKeyPress={(e) => e.key === 'Enter' && handleGuess()}
        />
        <button className="btn btn-success ms-2" onClick={handleGuess}>Guess</button>
      </div>
      <button className="btn btn-primary" onClick={resetGame}>New Game</button>
    </div>
  )
}

export default NumberGuessing