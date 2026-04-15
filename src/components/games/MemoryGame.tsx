import { useState, useEffect } from 'react'
import { playSound } from '../../utils/soundHelper'

function MemoryGame() {
  const [cards, setCards] = useState<string[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const symbols = ['🍎', '🍌', '🍇', '🍓', '🍑', '🍒']

  useEffect(() => {
    const shuffled = [...symbols, ...symbols].sort(() => Math.random() - 0.5)
    setCards(shuffled)
  }, [])

  const handleClick = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return
    setFlipped([...flipped, index])
    setMoves(moves + 1)
    playSound('click')
  }

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second])
        playSound('correct')
      } else {
        playSound('error')
      }
      setTimeout(() => setFlipped([]), 1000)
    }
  }, [flipped, cards, matched])

  const resetGame = () => {
    const shuffled = [...symbols, ...symbols].sort(() => Math.random() - 0.5)
    setCards(shuffled)
    setFlipped([])
    setMatched([])
    setMoves(0)
    playSound('correct')
  }

  return (
    <div className="text-center">
      <h3>Memory Game</h3>
      <p>Moves: {moves}</p>
      <div className="d-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', maxWidth: '400px', margin: '0 auto' }}>
        {cards.map((card, index) => (
          <button
            key={index}
            className={`btn ${flipped.includes(index) || matched.includes(index) ? 'btn-success' : 'btn-outline-success'}`}
            style={{ height: '80px', fontSize: '2rem' }}
            onClick={() => handleClick(index)}
          >
            {flipped.includes(index) || matched.includes(index) ? card : '?'}
          </button>
        ))}
      </div>
      <button className="btn btn-primary mt-3" onClick={resetGame}>Reset</button>
    </div>
  )
}

export default MemoryGame