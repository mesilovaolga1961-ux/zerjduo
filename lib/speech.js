// Web Speech API helpers for German language learning
export function isSpeechRecognitionSupported() {
  return typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
}

export function isSpeechSynthesisSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function createSpeechRecognition(lang = 'de-DE') {
  if (!isSpeechRecognitionSupported()) return null

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  const recognition = new SpeechRecognition()
  recognition.lang = lang
  recognition.continuous = false
  recognition.interimResults = true
  recognition.maxAlternatives = 3

  return recognition
}

export function speakGerman(text, rate = 0.85) {
  if (!isSpeechSynthesisSupported()) return false

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'de-DE'
  utterance.rate = rate
  utterance.pitch = 1

  // Try to find a German voice
  const voices = window.speechSynthesis.getVoices()
  const germanVoice = voices.find(v => v.lang.startsWith('de'))
  if (germanVoice) utterance.voice = germanVoice

  window.speechSynthesis.speak(utterance)
  return true
}

export function speakRussian(text, rate = 0.9) {
  if (!isSpeechSynthesisSupported()) return false

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ru-RU'
  utterance.rate = rate

  const voices = window.speechSynthesis.getVoices()
  const russianVoice = voices.find(v => v.lang.startsWith('ru'))
  if (russianVoice) utterance.voice = russianVoice

  window.speechSynthesis.speak(utterance)
  return true
}

// Normalize text for comparison (remove punctuation, lowercase, handle umlauts)
export function normalizeForComparison(text) {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"„"«»–—-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// Calculate similarity between two strings (0-1)
export function calculateSimilarity(a, b) {
  const na = normalizeForComparison(a)
  const nb = normalizeForComparison(b)

  if (na === nb) return 1

  // Simple word-based comparison
  const wordsA = na.split(' ')
  const wordsB = nb.split(' ')

  if (wordsA.length === 0 || wordsB.length === 0) return 0

  let matches = 0
  const used = new Set()

  for (const wordA of wordsA) {
    for (let i = 0; i < wordsB.length; i++) {
      if (used.has(i)) continue
      if (wordsB[i] === wordA) {
        matches++
        used.add(i)
        break
      }
      // Fuzzy match: edit distance <= 1 for short words, <= 2 for longer
      const maxDist = wordA.length <= 4 ? 1 : 2
      if (editDistance(wordA, wordsB[i]) <= maxDist) {
        matches++
        used.add(i)
        break
      }
    }
  }

  return matches / Math.max(wordsA.length, wordsB.length)
}

function editDistance(a, b) {
  const m = a.length
  const n = b.length
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)])
  for (let j = 0; j <= n; j++) dp[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
    }
  }
  return dp[m][n]
}

// Check if spoken text matches expected answer
export function checkSpokenAnswer(spoken, expected, threshold = 0.7) {
  const similarity = calculateSimilarity(spoken, expected)
  return {
    correct: similarity >= threshold,
    similarity: Math.round(similarity * 100),
    spoken: normalizeForComparison(spoken),
    expected: normalizeForComparison(expected),
  }
}
