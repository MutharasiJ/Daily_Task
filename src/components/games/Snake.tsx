import { useState, useEffect, useCallback } from 'react'
import { playSound } from '../../utils/soundHelper'

function Snake() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 15, y: 15 })
  const [direction, setDirection] = useState({ x: 0, y: -1 })
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)

  const moveSnake = useCallback(() => {
    if (gameOver) return
    setSnake(currentSnake => {
      const newSnake = [...currentSnake]
      const head = { ...newSnake[0] }
      head.x += direction.x
      head.y += direction.y

      if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 || newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true)
        playSound('lose')
        return currentSnake
      }

      newSnake.unshift(head)

      if (head.x === food.x && head.y === food.y) {
        setScore(score + 1)
        playSound('correct')
        setFood({ x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) })
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [direction, food, gameOver, score])

  useEffect(() => {
    const interval = setInterval(moveSnake, 200)
    return () => clearInterval(interval)
  }, [moveSnake])

  const handleKeyPress = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setDirection({ x: 0, y: -1 })
        break
      case 'ArrowDown':
        if (direction.y === 0) setDirection({ x: 0, y: 1 })
        break
      case 'ArrowLeft':
        if (direction.x === 0) setDirection({ x: -1, y: 0 })
        break
      case 'ArrowRight':
        if (direction.x === 0) setDirection({ x: 1, y: 0 })
        break
    }
  }

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [direction])

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 15, y: 15 })
    setDirection({ x: 0, y: -1 })
    setGameOver(false)
    setScore(0)
    playSound('correct')
  }

  return (
    <div className="text-center">
      <h3>Snake Game</h3>
      <p>Score: {score}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 20px)', gap: '1px', margin: '20px auto', width: 'fit-content' }}>
        {Array.from({ length: 20 }, (_, y) =>
          Array.from({ length: 20 }, (_, x) => {
            const isSnake = snake.some(segment => segment.x === x && segment.y === y)
            const isFood = food.x === x && food.y === y
            return (
              <div
                key={`${x}-${y}`}
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: isSnake ? 'green' : isFood ? 'red' : 'lightgray',
                  border: '1px solid black'
                }}
              />
            )
          })
        )}
      </div>
      {gameOver && <p className="text-danger fw-bold mt-3">Game Over! Final Score: {score}</p>}
      <button className="btn btn-primary mt-3" onClick={resetGame}>Reset</button>
    </div>
  )
}

export default Snake