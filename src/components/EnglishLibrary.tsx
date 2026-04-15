import { useState } from 'react'

interface Book {
  id: number
  title: string
  author: string
  description: string
  content: string
}

function EnglishLibrary() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)

  const books: Book[] = [
    {
      id: 1,
      title: 'English Grammar Basics',
      author: 'Learning Bot',
      description: 'Learn the fundamental rules of English grammar',
      content: `# English Grammar Basics

## Parts of Speech
1. **Nouns** - Person, place, or thing (cat, India, happiness)
2. **Verbs** - Action words (run, jump, think)
3. **Adjectives** - Describe nouns (beautiful, tall, red)
4. **Adverbs** - Describe verbs/adjectives (quickly, very, slowly)
5. **Pronouns** - Replace nouns (he, she, it, they)

## Tenses
- **Present Simple**: I eat
- **Present Continuous**: I am eating
- **Past Simple**: I ate
- **Future Simple**: I will eat

## Common Mistakes
- Don't confuse "their" (possession) with "there" (place)
- Use "a" before consonants, "an" before vowels
- Subject and verb must agree in number`
    },
    {
      id: 2,
      title: 'Vocabulary Building',
      author: 'Learning Bot',
      description: 'Expand your English vocabulary with common words',
      content: `# Common English Vocabulary

## Daily Words
- **Morning**: The sun rises in the morning
- **Evening**: The sun sets in the evening
- **Happy**: I feel happy today
- **Sad**: She felt sad about the news
- **Angry**: He was angry with me

## Business Terms
- **Meeting**: We have a meeting tomorrow
- **Project**: The project is completed
- **Client**: The client is satisfied
- **Deadline**: The deadline is next Friday
- **Budget**: The budget is limited

## Useful Phrases
- "How are you?" - "I'm fine, thank you"
- "Can you help me?" - "Of course!"
- "What's your name?" - "My name is..."
- "Where are you from?" - "I'm from..."`
    },
    {
      id: 3,
      title: 'Conversation Skills',
      author: 'Learning Bot',
      description: 'Master English conversations and dialogues',
      content: `# English Conversation Skills

## Greetings
- Good morning!
- How are you doing?
- What's up?
- Nice to meet you!

## Making Requests
- Could you please help me?
- May I ask you a question?
- Would you mind if...?
- Can I borrow your pen?

## Expressing Opinions
- In my opinion...
- I think that...
- I believe...
- If you ask me...

## Disagreeing Politely
- I see your point, but...
- That's a good idea, however...
- I understand, but I respectfully disagree...
- I don't quite agree with that`
    },
    {
      id: 4,
      title: 'Writing Standards',
      author: 'Learning Bot',
      description: 'Learn proper English writing techniques',
      content: `# English Writing Standards

## Email Writing
Subject line should be clear and concise

Dear [Name],

[Opening with purpose of email]

[Body paragraph with details]

Best regards,
[Your Name]

## Letter Writing
[Your Address]
[Date]

[Recipient Address]

Dear [Name],

[Body]

Yours sincerely,
[Your Name]

## Essay Structure
1. **Introduction** - State your thesis
2. **Body Paragraphs** - Support your thesis with evidence
3. **Conclusion** - Summarize your main points

## Common Writing Tips
- Use active voice
- Keep sentences clear and concise
- Avoid repetition
- Proofread before submitting`
    },
    {
      id: 5,
      title: 'Pronunciation Guide',
      author: 'Learning Bot',
      description: 'Master English pronunciation patterns',
      content: `# English Pronunciation Guide

## Silent Letters
- **K** in "knife", "knit", "know"
- **W** in "wrap", "wrong", "write"
- **P** in "psychology", "pneumonia"
- **L** in "walk", "talk", "half"

## Vowel Sounds
- **A** as in "cat", "bat"
- **E** as in "bed", "ten"
- **I** as in "sit", "bit"
- **O** as in "hot", "got"
- **U** as in "cup", "but"

## Consonant Blends
- **TH**: "the", "that", "think"
- **CH**: "cat", "chair", "church"
- **SH**: "ship", "shut", "shoulder"
- **PH**: "phone", "photo", "dolphin"`
    }
  ]

  return (
    <div>
      <h2 className="mb-4">English Learning Library</h2>
      {!selectedBook ? (
        <div className="row">
          {books.map(book => (
            <div key={book.id} className="col-md-6 col-lg-4 mb-3">
              <div className="card h-100" style={{
                border: '2px solid #28a745',
                cursor: 'pointer',
                transition: 'transform 0.3s'
              }} onClick={() => setSelectedBook(book)}>
                <div className="card-body" style={{ backgroundColor: 'rgba(40, 167, 69, 0.1)' }}>
                  <h5 className="card-title">{book.title}</h5>
                  <p className="card-text text-muted">by {book.author}</p>
                  <p className="card-text">{book.description}</p>
                  <button className="btn btn-success">Read Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button className="btn btn-secondary mb-3" onClick={() => setSelectedBook(null)}>Back to Books</button>
          <div style={{
            border: '2px solid #28a745',
            padding: '20px',
            borderRadius: '10px',
            backgroundColor: 'rgba(40, 167, 69, 0.05)'
          }}>
            <h3>{selectedBook.title}</h3>
            <p className="text-muted">by {selectedBook.author}</p>
            <div style={{ marginTop: '20px', lineHeight: '1.8' }}>
              {selectedBook.content.split('\n').map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EnglishLibrary