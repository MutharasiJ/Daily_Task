import { useState } from 'react'
import { playSound } from '../utils/soundHelper'

interface Dictionary {
  [key: string]: string
}

function TamilTranslator() {
  const [tamilText, setTamilText] = useState('')
  const [englishTranslation, setEnglishTranslation] = useState('')
  const [translationHistory, setTranslationHistory] = useState<{ tamil: string; english: string }[]>([])

  const tamilEnglishDictionary: Dictionary = {
    'ಸುವಾಗತ': 'Welcome',
    'நன்றி': 'Thank you',
    'வணக்கம்': 'Hello',
    'என்ன': 'What',
    'யாரு': 'Who',
    'எங்கு': 'Where',
    'எப்போது': 'When',
    'ஏன்': 'Why',
    'எப்படி': 'How',
    'ஆம்': 'Yes',
    'இல்லை': 'No',
    'என்': 'My',
    'உன்': 'Your',
    'அவன்': 'He',
    'அவள்': 'She',
    'நாம்': 'We',
    'நீங்கள்': 'You',
    'அவர்கள்': 'They',
    'இல்': 'Home',
    'வேலை': 'Work',
    'சாப்பாடு': 'Food',
    'நீர்': 'Water',
    'பூ': 'Flower',
    'மரம்': 'Tree',
    'மனிதன்': 'Man',
    'பெண்': 'Woman',
    'பிள்ளை': 'Child',
    'முகம்': 'Face',
    'கை': 'Hand',
    'கால்': 'Leg',
    'கண்': 'Eye',
    'செவி': 'Ear',
    'பல்': 'Tooth',
    'வாய்': 'Mouth',
    'விளக்கு': 'Light',
    'சக்கரம்': 'Wheel',
    'நாள்': 'Day',
    'இரவு': 'Night',
    'காலை': 'Morning',
    'சாயம்': 'Evening',
    'வெயில்': 'Sun',
    'நிலவு': 'Moon',
    'நட்சத்திரம்': 'Star',
    'உயர்': 'High',
    'இறக்க': 'Low',
    'பெரியது': 'Big',
    'சிறியது': 'Small',
    'அழகு': 'Beautiful',
    'கீழ்': 'Down',
    'மேல்': 'Up'
  }

  const translateWord = (word: string): string => {
    const cleanWord = word.toLowerCase().trim()
    
    for (const [tamil, english] of Object.entries(tamilEnglishDictionary)) {
      if (tamil.toLowerCase().includes(cleanWord) || cleanWord.includes(tamil.toLowerCase())) {
        return english
      }
    }
    
    return word
  }

  const handleTranslate = () => {
    if (!tamilText.trim()) return
    
    const words = tamilText.split(' ')
    const translatedWords = words.map(word => translateWord(word))
    const translation = translatedWords.join(' ')
    
    setEnglishTranslation(translation)
    setTranslationHistory([{ tamil: tamilText, english: translation }, ...translationHistory])
    playSound('correct')
  }

  const handleClear = () => {
    setTamilText('')
    setEnglishTranslation('')
  }

  return (
    <div>
      <h2 className="mb-4">Tamil to English Translator</h2>
      <div className="row">
        <div className="col-md-6">
          <h5>Tamil Input</h5>
          <textarea
            className="form-control mb-3"
            rows={5}
            placeholder="Enter Tamil text..."
            value={tamilText}
            onChange={(e) => setTamilText(e.target.value)}
            style={{ borderColor: '#28a745' }}
          />
        </div>
        <div className="col-md-6">
          <h5>English Translation</h5>
          <div style={{
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            padding: '15px',
            borderRadius: '5px',
            border: '2px solid #28a745',
            minHeight: '150px',
            wordWrap: 'break-word'
          }}>
            {englishTranslation || 'Translation will appear here...'}
          </div>
        </div>
      </div>
      
      <div className="mt-3">
        <button className="btn btn-success me-2" onClick={handleTranslate}>Translate</button>
        <button className="btn btn-secondary" onClick={handleClear}>Clear</button>
      </div>

      {translationHistory.length > 0 && (
        <div className="mt-5">
          <h5>Translation History</h5>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="table-light">
                <tr>
                  <th>Tamil</th>
                  <th>English</th>
                </tr>
              </thead>
              <tbody>
                {translationHistory.slice(0, 10).map((item, index) => (
                  <tr key={index}>
                    <td>{item.tamil}</td>
                    <td>{item.english}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default TamilTranslator