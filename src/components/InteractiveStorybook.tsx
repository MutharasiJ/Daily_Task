import { useState, useEffect } from 'react'
import { activityTracker } from '../utils/activityTracker'

interface Storybook {
  id: number
  title: string
  author: string
  category: string
  coverEmoji: string
  description: string
  story: string
  estimatedReadTime: number
}

function InteractiveStorybook() {
  const [selectedBook, setSelectedBook] = useState<Storybook | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activityId, setActivityId] = useState<string | null>(null)
  const [startReadTime, setStartReadTime] = useState<number>(0)

  const storybooks: Storybook[] = [
    {
      id: 1,
      title: 'The Morning Light',
      author: 'Learning Tales',
      category: 'Inspiration',
      coverEmoji: '🌅',
      description: 'A beautiful story about new beginnings and hope',
      story: `# The Morning Light

Every morning brings a new opportunity to learn and grow. This is the journey of Maya, a curious student who discovered that English learning could be an adventure.

## Chapter 1: The Beginning

Maya woke up early one morning, watching the sun rise over the horizon. The golden rays painted the sky in shades of orange and pink. She thought to herself, "The world is so beautiful when you take time to notice it."

Her mother called from downstairs, "Good morning, Maya! Ready for breakfast?" This simple greeting sparked an idea in Maya's mind. What if she could understand the beauty behind every English word?

## Chapter 2: The Adventure Starts

Maya decided to keep a journal of interesting English words and their meanings. Her first entries were about nature:
- **Dawn**: The first light of day
- **Breeze**: A gentle wind  
- **Serenity**: A state of perfect peace

As she wrote, she realized that learning a language was like discovering a new world. Each word was a key that unlocked new ways to express feelings and ideas.

## Chapter 3: Connection

Days passed, and Maya's vocabulary grew. She started reading books, watching movies, and talking to people in English. Her confidence increased with every conversation.

One day, her teacher praised her: "Maya, your pronunciation has improved remarkably!" The word "remarkably" meant in a way worthy of notice or attention. Maya felt proud.

## Chapter 4: The Realization

Weeks turned into months. Maya had learned hundreds of new words, understood complex grammar patterns, and could now read entire books without difficulty.

But the most important lesson came when she realized that language is not just about words. It's about connection, expression, and understanding. Through English, she had connected with people from different countries, understood their cultures, and made friends she never thought possible.

## Epilogue: The Journey Continues

Today, Maya looks back at her journey and smiles. She has achieved her goal of becoming fluent in English, but more importantly, she has discovered a passion for learning.

The morning light that once inspired her to begin this journey still greets her every day, reminding her that each day brings new opportunities for growth.

Remember: Language learning is not a destination, but a beautiful journey. Enjoy every moment of it!`,
      estimatedReadTime: 5
    },
    {
      id: 2,
      title: 'The Curious Explorer',
      author: 'Learning Tales',
      category: 'Adventure',
      coverEmoji: '🗺️',
      description: 'An exciting tale of discovery and courage',
      story: `# The Curious Explorer

## A Journey Around the World

Marcus was always curious about the world. He came from a small town, but he dreamed of exploring distant lands and learning about different cultures.

## The Dream

One day, Marcus discovered that the best way to explore the world was through languages. "If I can speak English," he thought, "I can communicate with people everywhere!"

### The First Challenge

Learning English was not easy at first. Marcus struggled with pronunciation and grammar. But he didn't give up. Instead, he:
1. Watched English movies and shows
2. Listened to English songs and podcasts
3. Read books and websites
4. Practiced speaking with language partners online

### The Breakthrough

After six months of consistent practice, something magical happened. Marcus could understand movies without subtitles. He could read newspapers and magazines. Most importantly, he could have conversations with people from around the world!

### New Friends, New Perspectives

Through English, Marcus made friends from:
- **Canada**: Who taught him about maple syrup and ice hockey
- **Australia**: Who shared stories about unique wildlife
- **India**: Who told him about colorful festivals
- **Nigeria**: Who taught him about traditional music and dance
- **Brazil**: Who explained the passion behind football and carnival

### The Realization

Marcus realized that English was not just a language—it was a bridge connecting him to millions of people across the globe. Every word he learned opened a new door to understanding and friendship.

## The Lesson

Learning English transformed Marcus from a curious boy in a small town into a curious explorer of the world. Language gave him wings to fly beyond his boundaries.

Your journey is similar. By learning English, you're not just mastering grammar and vocabulary. You're opening yourself to infinite possibilities and connections.

Start your exploration today!`,
      estimatedReadTime: 6
    },
    {
      id: 3,
      title: 'The Words That Changed Everything',
      author: 'Learning Tales',
      category: 'Drama',
      coverEmoji: '📖',
      description: 'How powerful words can transform lives',
      story: `# The Words That Changed Everything

## A Story About Expression

Emma was a talented artist, but she couldn't express her feelings in words. She lived in a world where she could paint, draw, and create visual masterpieces, but when asked to speak about her emotions, she would freeze.

## The Problem

One day, Emma had an opportunity to present her artwork at an international gallery. The curator said, "You'll need to speak English and describe your work. Collectors want to understand the artist's vision."

Emma panicked. Her art was beautiful, but without words to describe it, it was incomplete.

## The Solution

Emma decided to learn English, not just as a language, but as a tool for expression. She studied:
- **Adjectives**: To describe colors, textures, and moods
- **Metaphors**: To compare her emotions to real-world objects
- **Storytelling**: To share the inspiration behind each piece

### Key Words That Helped:
- "Serendipity" - An unexpected positive event
- "Luminous" - Shining brightly
- "Ethereal" - Delicate and light
- "Poignant" - Touching the heart
- "Transcendent" - Going beyond normal limits

## The Transformation

When Emma finally presented her work, she didn't just show pictures. She told stories:

"This painting represents hope after darkness. The golden light (luminous) breaking through the clouds symbolized my journey through difficult times. The ethereal figures dancing in the background represent the dreams I never gave up on."

The gallery erupted in applause. Not because the art changed, but because Emma had found her voice through English.

## The Lesson

Words have power. The right words can:
- Transform understanding
- Create connections
- Express the inexpressible
- Change perspectives
- Inspire action

## Your Story

Everyone has a story. Every skill has a context. Every achievement deserves to be shared. Learning English gives you the words to tell your story to the world.

Don't let language be a barrier. Make it your bridge.`,
      estimatedReadTime: 7
    }
  ]

  const handleSelectBook = (book: Storybook) => {
    setSelectedBook(book)
    setScrollProgress(0)
    const id = activityTracker.startActivity('read', `Reading: ${book.title}`)
    setActivityId(id)
    setStartReadTime(Date.now())
  }

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget
    const scrollPercentage = (element.scrollLeft / (element.scrollWidth - element.clientWidth)) * 100
    setScrollProgress(scrollPercentage)
  }

  const handleBackToLibrary = () => {
    if (activityId) {
      activityTracker.endActivity(activityId)
    }
    setSelectedBook(null)
    setActivityId(null)
  }

  return (
    <div>
      <h2 className="mb-4 glitter">Interactive Storybook Library</h2>
      
      {!selectedBook ? (
        <div className="row">
          {storybooks.map(book => (
            <div key={book.id} className="col-md-6 col-lg-4 mb-4">
              <div
                className="card h-100"
                style={{
                  border: '3px solid #28a745',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 15px rgba(40, 167, 69, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)'
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(40, 167, 69, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.2)'
                }}
                onClick={() => handleSelectBook(book)}
              >
                <div style={{
                  backgroundColor: 'rgba(40, 167, 69, 0.1)',
                  padding: '30px',
                  textAlign: 'center',
                  fontSize: '4rem'
                }}>
                  {book.coverEmoji}
                </div>
                <div className="card-body">
                  <h5 className="card-title" style={{ color: '#28a745', fontWeight: 'bold' }}>{book.title}</h5>
                  <p className="card-text text-muted small">by {book.author}</p>
                  <p className="card-text">{book.description}</p>
                  <span className="badge bg-success me-2">{book.category}</span>
                  <span className="badge bg-info">{book.estimatedReadTime} min read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button className="btn btn-secondary mb-3" onClick={handleBackToLibrary}>
            ← Back to Library
          </button>
          
          <div style={{
            backgroundColor: 'rgba(40, 167, 69, 0.08)',
            borderRadius: '15px',
            border: '3px solid #28a745',
            overflow: 'hidden'
          }}>
            <div style={{ padding: '30px' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>
                  {selectedBook.coverEmoji}
                </div>
                <h2 style={{ color: '#28a745', marginBottom: '10px' }}>{selectedBook.title}</h2>
                <p style={{ color: '#666', marginBottom: '15px' }}>
                  by {selectedBook.author} • Category: {selectedBook.category} • {selectedBook.estimatedReadTime} min read
                </p>
              </div>

              <div style={{
                backgroundColor: '#fff',
                padding: '30px',
                borderRadius: '10px',
                lineHeight: '1.8',
                fontSize: '1.05rem',
                color: '#333',
                maxHeight: '500px',
                overflowY: 'auto'
              }}>
                {selectedBook.story.split('\n').map((line, idx) => {
                  if (line.startsWith('# ')) {
                    return <h2 key={idx} style={{ color: '#28a745', marginTop: '20px', marginBottom: '15px' }}>{line.replace('# ', '')}</h2>
                  }
                  if (line.startsWith('## ')) {
                    return <h3 key={idx} style={{ color: '#20c997', marginTop: '15px', marginBottom: '10px' }}>{line.replace('## ', '')}</h3>
                  }
                  if (line.startsWith('### ')) {
                    return <h4 key={idx} style={{ color: '#28a745', marginTop: '10px' }}>{line.replace('### ', '')}</h4>
                  }
                  if (line.startsWith('- ')) {
                    return <li key={idx} style={{ marginLeft: '20px', marginBottom: '5px' }}>{line.replace('- ', '')}</li>
                  }
                  if (line.trim() === '') {
                    return <br key={idx} />
                  }
                  return <p key={idx}>{line}</p>
                })}
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(40, 167, 69, 0.1)',
              padding: '15px 30px',
              borderTop: '2px solid #28a745'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ flex: 1, height: '8px', backgroundColor: '#e9ecef', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${scrollProgress}%`,
                    backgroundColor: '#28a745',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
                <span style={{ color: '#666', fontSize: '0.9rem' }}>{Math.round(scrollProgress)}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InteractiveStorybook