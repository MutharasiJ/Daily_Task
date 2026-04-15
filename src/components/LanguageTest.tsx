import { useState, useEffect } from 'react'
import { playSound } from '../utils/soundHelper'
import { activityTracker } from '../utils/activityTracker'

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
}

function LanguageTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [activityId, setActivityId] = useState<string | null>(null)

  useEffect(() => {
    const id = activityTracker.startActivity('test', 'Language Learning Test')
    setActivityId(id)
    return () => {
      if (id) {
        activityTracker.endActivity(id)
      }
    }
  }, [])

  const questions: Question[] = [
    {
      id: 1,
      question: 'What is the correct spelling?',
      options: ['Recieve', 'Receive', 'Resieve', 'Reccieve'],
      correct: 1,
      explanation: 'The correct spelling is "Receive" - Remember: i before e except after c'
    },
    {
      id: 2,
      question: 'Which sentence is correct?',
      options: ['He go to school', 'He goes to school', 'He going to school', 'He gone to school'],
      correct: 1,
      explanation: 'Present simple tense: "He goes to school" is correct'
    },
    {
      id: 3,
      question: 'What is a noun?',
      options: ['Action word', 'Person, place, or thing', 'Describes a noun', 'Replaces a noun'],
      correct: 1,
      explanation: 'A noun refers to a person, place, thing, or idea'
    },
    {
      id: 4,
      question: 'Which is a synonym for "happy"?',
      options: ['Sad', 'Angry', 'Joyful', 'Tired'],
      correct: 2,
      explanation: '"Joyful" has a similar meaning to "happy"'
    },
    {
      id: 5,
      question: 'Choose the correct contraction:',
      options: ['Do not = Dont', 'Do not = Do\'nt', 'Do not = Don\'t', 'Do not = Don\'t is wrong'],
      correct: 2,
      explanation: 'The correct contraction of "do not" is "don\'t"'
    },
    {
      id: 6,
      question: 'What is an adjective?',
      options: ['Action word', 'Describes a noun or pronoun', 'Replaces a noun', 'Connects words'],
      correct: 1,
      explanation: 'An adjective describes or modifies a noun or pronoun'
    },
    {
      id: 7,
      question: 'Which is correct?',
      options: ['Their going to the store', 'There going to the store', 'They\'re going to the store', 'Theyre going to the store'],
      correct: 2,
      explanation: '"They\'re" is the contraction of "they are"'
    },
    {
      id: 8,
      question: 'Choose the correct form:',
      options: ['I has a book', 'I have a book', 'I haves a book', 'I had have a book'],
      correct: 1,
      explanation: 'Subject-verb agreement: "I have" is correct'
    },
    {
      id: 9,
      question: 'What is the opposite of "big"?',
      options: ['Large', 'Tiny', 'Huge', 'Growing'],
      correct: 1,
      explanation: '"Tiny" is the opposite of "big"'
    },
    {
      id: 10,
      question: 'Which sentence has correct punctuation?',
      options: ['Do you like tea or coffee', 'Do you like tea, or coffee?', 'Do you like tea or coffee?', 'Do, you like tea or coffee?'],
      correct: 2,
      explanation: 'Questions should end with a question mark'
    }
  ]

  const handleAnswerClick = (index: number) => {
    setSelectedAnswer(index)
    setAnswered(true)
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1)
      playSound('correct')
    } else {
      playSound('error')
    }
  }

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setShowScore(true)
      playSound('win')
    }
  }

  const restartTest = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowScore(false)
    setSelectedAnswer(null)
    setAnswered(false)
  }

  return (
    <div>
      <h2 className="mb-4 glitter">🧪 English Language Test</h2>
      {showScore ? (
        <div className="text-center" style={{
          padding: '40px',
          backgroundColor: 'rgba(40, 167, 69, 0.1)',
          borderRadius: '15px',
          border: '3px solid #28a745',
          boxShadow: '0 4px 15px rgba(40, 167, 69, 0.2)'
        }}>
          <h3 style={{ color: '#28a745', marginBottom: '20px' }}>🎉 Test Complete!</h3>
          <h2 style={{ color: '#20c997', fontSize: '3rem', marginBottom: '10px' }}>
            {score}/{questions.length}
          </h2>
          <p style={{ fontSize: '1.3rem', color: '#666' }}>
            Percentage: <strong>{Math.round((score / questions.length) * 100)}%</strong>
          </p>
          {score === questions.length && (
            <p style={{ color: '#28a745', fontSize: '1.1rem', fontWeight: 'bold' }}>Perfect Score! 🌟</p>
          )}
          <button className="btn btn-success mt-4" onClick={restartTest}>Retake Test</button>
        </div>
      ) : (
        <div style={{
          padding: '30px',
          backgroundColor: 'rgba(40, 167, 69, 0.08)',
          borderRadius: '15px',
          border: '3px solid #28a745'
        }}>
          <div className="mb-4">
            <h5 style={{ color: '#28a745' }}>Question {currentQuestion + 1}/{questions.length}</h5>
            <div className="progress" style={{ height: '8px' }}>
              <div
                className="progress-bar"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  backgroundColor: '#28a745'
                }}
              />
            </div>
          </div>

          <h4 className="mb-4">{questions[currentQuestion].question}</h4>

          <div className="mb-4">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className={`btn w-100 mb-2 text-start ${
                  selectedAnswer === index
                    ? index === questions[currentQuestion].correct
                      ? 'btn-success'
                      : 'btn-danger'
                    : answered && index === questions[currentQuestion].correct
                    ? 'btn-success'
                    : 'btn-outline-success'
                }`}
                onClick={() => handleAnswerClick(index)}
                disabled={answered}
                style={{
                  padding: '12px 16px',
                  fontSize: '1rem',
                  border: answered ? '2px solid' : '1px solid'
                }}
              >
                {option}
              </button>
            ))}
          </div>

          {answered && (
            <div style={{
              padding: '15px',
              backgroundColor: '#fff3cd',
              borderRadius: '8px',
              marginBottom: '15px',
              borderLeft: '4px solid #ffc107'
            }}>
              <strong>💡 Explanation:</strong> {questions[currentQuestion].explanation}
            </div>
          )}

          {answered && (
            <button className="btn btn-primary w-100" onClick={handleNext} style={{ padding: '12px' }}>
              {currentQuestion === questions.length - 1 ? '✓ See Results' : 'Next Question →'}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default LanguageTest