import { useState, useEffect } from 'react'
import { activityTracker } from '../utils/activityTracker'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
}

function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hi! I am your learning buddy! Ask me anything about English or Tamil to English translation. How can I help you today?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [activityId, setActivityId] = useState<string | null>(null)

  useEffect(() => {
    const id = activityTracker.startActivity('chat', 'Chatting with Learning Bot')
    setActivityId(id)
    return () => {
      if (id) {
        activityTracker.endActivity(id)
      }
    }
  }, [])

  const botResponses: { [key: string]: string } = {
    'hello': 'Hello! Nice to meet you! How can I help with your learning today?',
    'hi': 'Hi there! Welcome! What would you like to learn?',
    'thanks': 'You\'re welcome! Always happy to help!',
    'thank': 'You\'re welcome! Always happy to help!',
    'bye': 'Goodbye! Keep learning and have a great day! 👋',
    'help': 'I can help you with English learning, Tamil to English translation, and language tests. What would you like?',
    'what': 'I am an AI chatbot here to help you learn English, translate Tamil to English, and take tests!',
    'learn': 'Great! You can explore the Stories section for interactive books and resources, or take a test to improve!',
    'translate': 'I can help translate English to Tamil! Check out the Translate section!',
    'game': 'We have 5 awesome games: Tic Tac Toe, Number Guessing, Rock Paper Scissors, Memory Game, and Snake!',
    'story': 'Our storybooks are interactive and engaging! They help you learn English through real stories about learning journeys.',
    'default': 'That\'s interesting! Can you ask me about English learning, translation, or tests?'
  }

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    for (const [key, value] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return value
      }
    }
    return botResponses['default']
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user'
    }

    const botMessage: Message = {
      id: messages.length + 2,
      text: getBotResponse(input),
      sender: 'bot'
    }

    setMessages([...messages, userMessage, botMessage])
    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend()
    }
  }

  return (
    <div className="chatbot-container" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h2 className="mb-4 glitter text-center">💬 Learning Buddy Chat</h2>
      <div className="chatbot-messages" style={{
        border: '3px solid #28a745',
        borderRadius: '15px',
        padding: '20px',
        height: '450px',
        overflowY: 'auto',
        backgroundColor: 'rgba(40, 167, 69, 0.05)',
        marginBottom: '20px',
        boxShadow: '0 4px 15px rgba(40, 167, 69, 0.2)'
      }}>
        {messages.map(message => (
          <div key={message.id} style={{
            marginBottom: '15px',
            textAlign: message.sender === 'user' ? 'right' : 'left',
            animation: 'fadeIn 0.3s ease'
          }}>
            <div style={{
              display: 'inline-block',
              padding: '12px 16px',
              borderRadius: '15px',
              backgroundColor: message.sender === 'user' ? '#28a745' : '#f0f0f0',
              color: message.sender === 'user' ? 'white' : '#333',
              maxWidth: '70%',
              wordWrap: 'break-word',
              boxShadow: message.sender === 'user' 
                ? '0 2px 10px rgba(40, 167, 69, 0.3)' 
                : '0 2px 5px rgba(0, 0, 0, 0.1)',
              lineHeight: '1.5'
            }}>
              {message.text}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{ borderColor: '#28a745', borderWidth: '2px' }}
        />
        <button className="btn btn-success" onClick={handleSend} style={{ whiteSpace: 'nowrap' }}>Send</button>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Chatbot