import { useState } from 'react'

function TicTacToe() {
  const [board, setBoard] = useState<string[]>(Array(9).fill(''))
  const [isXNext, setIsXNext] = useState(true)
  const [winner, setWinner] = useState<string | null>(null)

  const playSound = (type: 'click' | 'win') => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    if (type === 'click') {
      oscillator.frequency.value = 400
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
    } else {
      oscillator.frequency.value = 600
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
    }
  }

  const handleClick = (index: number) => {
    if (board[index] || winner) return
    playSound('click')
    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)
    setIsXNext(!isXNext)
    checkWinner(newBoard)
  }

  const checkWinner = (board: string[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ]
    for (let line of lines) {
      const [a, b, c] = line
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a])
        playSound('win')
        return
      }
    }
    if (board.every(cell => cell)) {
      setWinner('Draw')
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(''))
    setIsXNext(true)
    setWinner(null)
  }

  return (
    <div className="text-center">
      <h3>Tic Tac Toe</h3>
      <div className="board" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 100px)', gap: '10px', margin: '20px auto' }}>
        {board.map((cell, index) => (
          <button
            key={index}
            className="btn btn-outline-success"
            style={{ width: '100px', height: '100px', fontSize: '2rem' }}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      {winner && <p className="mt-3">{winner === 'Draw' ? 'It\'s a draw!' : `Winner: ${winner}`}</p>}
      <button className="btn btn-primary" onClick={resetGame}>Reset</button>
    </div>
  )
}

export default TicTacToe