import { useState } from 'react'
import { playSound } from '../utils/soundHelper'
import { activityTracker } from '../utils/activityTracker'

interface Dictionary {
  [key: string]: string
}

function EnglishToTamilTranslator() {
  const [englishText, setEnglishText] = useState('')
  const [tamilTranslation, setTamilTranslation] = useState('')
  const [translationHistory, setTranslationHistory] = useState<{ english: string; tamil: string }[]>([])
  const [activityId, setActivityId] = useState<string | null>(null)

  const englishTamilDictionary: Dictionary = {
    'welcome': 'வணக்கம்',
    'thank': 'நன்றி',
    'hello': 'வணக்கம்',
    'what': 'என்ன',
    'who': 'யாரு',
    'where': 'எங்கு',
    'when': 'எப்போது',
    'why': 'ஏன்',
    'how': 'எப்படி',
    'yes': 'ஆம்',
    'no': 'இல்லை',
    'my': 'என்',
    'your': 'உன்',
    'he': 'அவன்',
    'she': 'அவள்',
    'we': 'நாம்',
    'you': 'நீங்கள்',
    'they': 'அவர்கள்',
    'home': 'இல்',
    'work': 'வேலை',
    'food': 'சாப்பாடு',
    'water': 'நீர்',
    'flower': 'பூ',
    'tree': 'மரம்',
    'man': 'மனிதன்',
    'woman': 'பெண்',
    'child': 'பிள்ளை',
    'face': 'முகம்',
    'hand': 'கை',
    'leg': 'கால்',
    'eye': 'கண்',
    'ear': 'செவி',
    'tooth': 'பல்',
    'mouth': 'வாய்',
    'light': 'விளக்கு',
    'wheel': 'சக்கரம்',
    'day': 'நாள்',
    'night': 'இரவு',
    'morning': 'காலை',
    'evening': 'சாயம்',
    'sun': 'வெயில்',
    'moon': 'நிலவு',
    'star': 'நட்சத்திரம்',
    'high': 'உயர்',
    'low': 'இறக்க',
    'big': 'பெரியது',
    'small': 'சிறியது',
    'beautiful': 'அழகு',
    'down': 'கீழ்',
    'up': 'மேல்',
    'good': 'நல்ல',
    'bad': 'கெட்ட',
    'happy': 'சந்தோஷம்',
    'sad': 'சோகம்',
    'love': 'அளவு',
    'friend': 'நண்பன்',
    'family': 'குடும்பம்',
    'school': 'பள்ளி',
    'book': 'புத்தகம்',
    'pen': 'பேனா',
    'paper': 'காகிதம்',
    'chair': 'நாற்காலி',
    'table': 'மேசை',
    'door': 'கதவு',
    'window': 'ஜendalam்',
    'roof': 'கூரை',
    'wall': 'சுவர்',
    'floor': 'தரை',
    'bedroom': 'படுக்கையறை',
    'kitchen': 'சமையலறை',
    'bathroom': 'குளியலறை',
    'car': 'கார்',
    'bus': 'பேருந்து',
    'train': 'ரயில்',
    'bicycle': 'சைக்கிள்',
    'road': 'சாலை',
    'street': 'தெரு',
    'city': 'நகரம்',
    'village': 'கிராமம்',
    'mountain': 'மலை',
    'river': 'ஆறு',
    'sea': 'கடல்',
    'beach': 'கடற்கரை',
    'forest': 'காடு',
    'garden': 'தோட்டம்',
    'apple': 'ஆப்பிள்',
    'banana': 'வாழை',
    'grape': 'திராட்சை',
    'orange': 'ஆரஞ்சு',
    'rice': 'அரிசி',
    'bread': 'ரொட்டி',
    'milk': 'பால்',
    'tea': 'தேநீர்',
    'coffee': 'காஃபி',
    'fish': 'மீன்',
    'chicken': 'கோழி',
    'meat': 'இறைச்சி'
  }

  const translateWord = (word: string): string => {
    const cleanWord = word.toLowerCase().trim()
    
    for (const [english, tamil] of Object.entries(englishTamilDictionary)) {
      if (english.includes(cleanWord) || cleanWord.includes(english)) {
        return tamil
      }
    }
    
    return word
  }

  const handleTranslate = () => {
    if (!englishText.trim()) return
    
    if (!activityId) {
      const id = activityTracker.startActivity('translate', 'English to Tamil Translation')
      setActivityId(id)
    }
    
    const words = englishText.split(' ')
    const translatedWords = words.map(word => translateWord(word))
    const translation = translatedWords.join(' ')
    
    setTamilTranslation(translation)
    setTranslationHistory([{ english: englishText, tamil: translation }, ...translationHistory])
    playSound('correct')
  }

  const handleClear = () => {
    setEnglishText('')
    setTamilTranslation('')
    if (activityId) {
      activityTracker.endActivity(activityId)
      setActivityId(null)
    }
  }

  return (
    <div>
      <h2 className="mb-4 glitter">English to Tamil Translator</h2>
      <div className="row">
        <div className="col-md-6">
          <h5>English Input</h5>
          <textarea
            className="form-control mb-3"
            rows={5}
            placeholder="Enter English text..."
            value={englishText}
            onChange={(e) => setEnglishText(e.target.value)}
            style={{ borderColor: '#28a745', borderWidth: '2px' }}
          />
        </div>
        <div className="col-md-6">
          <h5>Tamil Translation</h5>
          <div style={{
            backgroundColor: 'rgba(40, 167, 69, 0.15)',
            padding: '15px',
            borderRadius: '10px',
            border: '2px solid #28a745',
            minHeight: '150px',
            wordWrap: 'break-word',
            fontSize: '1.1rem',
            fontFamily: 'Arial, sans-serif'
          }}>
            {tamilTranslation || 'Translation will appear here...'}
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
            <table className="table table-striped table-hover">
              <thead style={{ backgroundColor: 'rgba(40, 167, 69, 0.2)' }}>
                <tr>
                  <th>English</th>
                  <th>Tamil</th>
                </tr>
              </thead>
              <tbody>
                {translationHistory.slice(0, 10).map((item, index) => (
                  <tr key={index}>
                    <td>{item.english}</td>
                    <td style={{ fontSize: '1.05rem' }}>{item.tamil}</td>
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

export default EnglishToTamilTranslator