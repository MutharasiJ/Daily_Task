import { useState, useEffect } from 'react'
import TicTacToe from './games/TicTacToe'
import NumberGuessing from './games/NumberGuessing'
import RockPaperScissors from './games/RockPaperScissors'
import MemoryGame from './games/MemoryGame'
import Snake from './games/Snake'
import { activityTracker } from '../utils/activityTracker'

function Games() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [activityId, setActivityId] = useState<string | null>(null)

  const games = [
    { name: 'Tic Tac Toe', component: <TicTacToe /> },
    { name: 'Number Guessing', component: <NumberGuessing /> },
    { name: 'Rock Paper Scissors', component: <RockPaperScissors /> },
    { name: 'Memory Game', component: <MemoryGame /> },
    { name: 'Snake', component: <Snake /> },
  ]

  const handleSelectGame = (gameName: string) => {
    setSelectedGame(gameName)
    const id = activityTracker.startActivity('game', `Playing ${gameName}`)
    setActivityId(id)
  }

  const handleBackToGames = () => {
    setSelectedGame(null)
    if (activityId) {
      activityTracker.endActivity(activityId)
      setActivityId(null)
    }
  }

  return (
    <div>
      <h2 className="mb-4 glitter">🎮 Game Arena</h2>
      {!selectedGame ? (
        <div className="row">
          {games.map(game => (
            <div key={game.name} className="col-md-4 col-lg-3 mb-4">
              <button
                className="btn btn-success w-100 glitter"
                style={{
                  padding: '30px 20px',
                  fontSize: '1.1rem',
                  borderRadius: '10px',
                  border: '3px solid #fff',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)'
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(40, 167, 69, 0.5)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.3)'
                }}
                onClick={() => handleSelectGame(game.name)}
              >
                {game.name}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button className="btn btn-secondary mb-3" onClick={handleBackToGames}>← Back to Games</button>
          <div style={{
            backgroundColor: 'rgba(40, 167, 69, 0.08)',
            padding: '20px',
            borderRadius: '10px',
            border: '2px solid #28a745'
          }}>
            {games.find(game => game.name === selectedGame)?.component}
          </div>
        </div>
      )}
    </div>
  )
}

export default Games