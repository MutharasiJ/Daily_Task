import { useState } from 'react'
import { playSound } from '../../utils/soundHelper'

function RockPaperScissors() {
  const [userChoice, setUserChoice] = useState('')
  const [computerChoice, setComputerChoice] = useState('')
  const [result, setResult] = useState('')

  const choices = ['Rock', 'Paper', 'Scissors']

  const playGame = (choice: string) => {
    const compChoice = choices[Math.floor(Math.random() * 3)]
    setUserChoice(choice)
    setComputerChoice(compChoice)
    playSound('click')
    
    if (choice === compChoice) {
      setResult('It\'s a tie!')
      playSound('correct')
    } else if (
      (choice === 'Rock' && compChoice === 'Scissors') ||
      (choice === 'Paper' && compChoice === 'Rock') ||
      (choice === 'Scissors' && compChoice === 'Paper')
    ) {
      setResult('You win! 🎉')
      playSound('win')
    } else {
      setResult('You lose! Better luck next time!')
      playSound('lose')
    }
  }

  return (
    <div className="text-center">
      <h3>Rock Paper Scissors</h3>
      <div className="mb-3">
        {choices.map(choice => (
          <button key={choice} className="btn btn-success me-2" onClick={() => playGame(choice)}>
            {choice}
          </button>
        ))}
      </div>
      {userChoice && (
        <div>
          <p>You chose: <strong>{userChoice}</strong></p>
          <p>Computer chose: <strong>{computerChoice}</strong></p>
          <p className="fw-bold" style={{ fontSize: '1.2rem', color: '#28a745' }}>{result}</p>
        </div>
      )}
    </div>
  )
}

export default RockPaperScissors