import { useState, useEffect } from 'react'
import ToDoList from './components/ToDoList'
import Games from './components/Games'
import Chatbot from './components/Chatbot'
import InteractiveStorybook from './components/InteractiveStorybook'
import EnglishToTamilTranslator from './components/EnglishToTamilTranslator'
import LanguageTest from './components/LanguageTest'
import MouseTracker from './components/MouseTracker'
import { activityTracker } from './utils/activityTracker'
import './App.css'

function App() {
  const [view, setView] = useState<'todo' | 'games' | 'chatbot' | 'library' | 'translate' | 'test'>('todo')
  const [activityId, setActivityId] = useState<string | null>(null)

  useEffect(() => {
    const id = activityTracker.startActivity('todo', 'App Session Started')
    setActivityId(id)
    
    return () => {
      if (id) {
        activityTracker.endActivity(id)
      }
    }
  }, [])

  const handleViewChange = (newView: typeof view) => {
    setView(newView)
  }

  return (
    <div className="App">
      <MouseTracker />
      <nav className="navbar navbar-expand-lg navbar-dark bg-success" style={{ boxShadow: '0 4px 10px rgba(40, 167, 69, 0.3)' }}>
        <div className="container-fluid">
          <a className="navbar-brand glitter" href="#" onClick={() => handleViewChange('todo')} style={{ fontSize: '1.5rem', textDecoration: 'none' }}>
            ✨ Daily Task Master
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('todo')} style={{ cursor: 'pointer' }}>📋 Tasks</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('games')} style={{ cursor: 'pointer' }}>🎮 Games</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('library')} style={{ cursor: 'pointer' }}>📚 Stories</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('translate')} style={{ cursor: 'pointer' }}>🔤 Translate</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('test')} style={{ cursor: 'pointer' }}>🧪 Test</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" onClick={() => handleViewChange('chatbot')} style={{ cursor: 'pointer' }}>💬 Chat</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container-xl mt-4 mb-5">
        {view === 'todo' && <ToDoList />}
        {view === 'games' && <Games />}
        {view === 'chatbot' && <Chatbot />}
        {view === 'library' && <InteractiveStorybook />}
        {view === 'translate' && <EnglishToTamilTranslator />}
        {view === 'test' && <LanguageTest />}
      </div>
    </div>
  )
}

export default App
