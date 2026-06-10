// ===== TEXT TO SPEECH =====
export function speak(text, lang = 'en-US', rate = 0.9) {
  return new Promise((resolve, reject) => {
    if (!window.speechSynthesis) {
      reject(new Error('Speech synthesis not supported'))
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = rate
    utterance.pitch = 1

    // Try to get a natural English voice
    const voices = window.speechSynthesis.getVoices()
    const englishVoice = voices.find(
      (v) => v.lang.startsWith('en') && v.name.includes('Google')
    ) || voices.find((v) => v.lang.startsWith('en'))
    if (englishVoice) utterance.voice = englishVoice

    utterance.onend = () => resolve()
    utterance.onerror = (e) => reject(e)
    window.speechSynthesis.speak(utterance)
  })
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel()
}

// ===== SPEECH RECOGNITION =====
let recognition = null

export function startListening(onResult, onEnd, lang = 'en-US') {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition
  if (!SpeechRecognition) {
    throw new Error('Speech recognition not supported')
  }

  recognition = new SpeechRecognition()
  recognition.lang = lang
  recognition.interimResults = true
  recognition.continuous = false
  recognition.maxAlternatives = 1

  recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
      .map((r) => r[0].transcript)
      .join('')
    const isFinal = event.results[event.results.length - 1].isFinal
    onResult(transcript, isFinal)
  }

  recognition.onend = () => {
    onEnd?.()
  }

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error)
    onEnd?.()
  }

  recognition.start()
  return recognition
}

export function stopListening() {
  recognition?.stop()
  recognition = null
}

// ===== PRONUNCIATION SCORING =====
export function comparePronunciation(original, spoken) {
  const normalize = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .trim()
      .split(/\s+/)

  const origWords = normalize(original)
  const spokenWords = normalize(spoken)

  if (origWords.length === 0) return { score: 0, matches: [] }

  let matchCount = 0
  const matches = origWords.map((word) => {
    const found = spokenWords.includes(word)
    if (found) matchCount++
    return { word, correct: found }
  })

  const score = Math.round((matchCount / origWords.length) * 100)
  return { score, matches }
}
