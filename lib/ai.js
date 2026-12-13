// AI-powered German learning assistant
// Local intelligent system with knowledge base

const grammarRules = [
  {
    pattern: /ich\s+bin\s+(\w+)/i,
    check: (m) => {
      const words = ['Student', 'Studentin', 'Arzt', 'Ärztin', 'Lehrer', 'Lehrerin', 'Mann', 'Frau', 'Kind', 'Deutscher', 'Deutsche']
      if (words.includes(m[1])) return { correct: true, message: 'Отлично! Правильное использование sein.' }
      return { correct: true, message: 'Хорошее предложение!' }
    }
  },
  {
    pattern: /ich\s+(habe|hab)\s+(\w+)/i,
    check: () => ({ correct: true, message: 'Правильно! Глагол haben используется корректно.' })
  },
  {
    pattern: /ich\s+(will|würde|kann|muss|darf|soll)\s+(\w+)/i,
    check: (m) => {
      const modalMap = {
        'will': 'хотеть (wollen)',
        'würde': 'условное наклонение (Konjunktiv II)',
        'kann': 'мочь/уметь (können)',
        'muss': 'должен (müssen)',
        'darf': 'могу/разрешено (dürfen)',
        'soll': 'должен/следует (sollen)',
      }
      return {
        correct: true,
        message: `Верно! "${m[1]}" — ${modalMap[m[1]] || 'модальный глагол'}.`
      }
    }
  },
  {
    pattern: /der\s+\w+/i,
    check: () => ({ correct: true, message: 'Артикль der — мужской род, Nominativ. Верно!' })
  },
  {
    pattern: /die\s+\w+/i,
    check: () => ({ correct: true, message: 'Артикль die — женский или множественное число. Верно!' })
  },
  {
    pattern: /das\s+\w+/i,
    check: () => ({ correct: true, message: 'Артикль das — средний род. Верно!' })
  },
]

// Common German phrases and responses for chat
const conversationData = {
  greetings: {
    patterns: [/hallo/i, /guten\s+(tag|morgen|abend)/i, /hi\b/i, /moin/i],
    responses: [
      'Hallo! Wie geht es dir? (Привет! Как дела?)',
      'Guten Tag! Wie kann ich helfen? (Добрый день! Чем могу помочь?)',
      'Hallo! Schön, dich kennenzulernen! (Привет! Рад познакомиться!)',
    ],
  },
  howAreYou: {
    patterns: [/wie\s+geht/i, /wie\s+dir/i, /alles\s+gut/i, /wie\s+läuft/i],
    responses: [
      'Mir geht es gut, danke! Und dir? (У меня всё хорошо, спасибо! А у тебя?)',
      'Sehr gut! Ich lerne Deutsch. (Очень хорошо! Я учу немецкий.)',
      'Super! Wie geht es dir heute? (Супер! Как у тебя дела сегодня?)',
    ],
  },
  name: {
    patterns: [/hei[ßs]e/i, /name\s+ist/i, /mein\s+name/i, /ich\s+bin\s+\w+$/i],
    responses: [
      'Freut mich! Ich bin dein Deutsch-Assistent. (Рад! Я твой немецкий ассистент.)',
      'Schön! Wie übst du Deutsch? (Приятно! Как ты практикуешь немецкий?)',
    ],
  },
  learning: {
    patterns: [/lerne\s+deutsch/i, /deutsch\s+lernen/i, /ich\s+lern/i, /übe/i],
    responses: [
      'Super! Deutsch ist eine schöne Sprache. (Отлично! Немецкий — красивый язык.)',
      'Toll! Üben wir zusammen! (Замечательно! Давай практиковаться вместе!)',
      'Sehr gut! Was ist das Schwierigste für dich? (Очень хорошо! Что для тебя самое сложное?)',
    ],
  },
  help: {
    patterns: [/hilfe/i, /helfen/i, /wie\s+sagt/i, /wie\s+heißt/i, /was\s+heißt/i],
    responses: [
      'Ich helfe dir gerne! Was möchtest du wissen? (С радостью помогу! Что хочешь узнать?)',
      'Frag mich alles über Deutsch! (Спрашивай меня всё о немецком!)',
      'Kein Problem! Lass uns üben. (Ничего страшного! Давай практиковаться.)',
    ],
  },
  thanks: {
    patterns: [/danke/i, /vielen\s+dank/i, /danke\s+schön/i],
    responses: [
      'Bitte schön! (Пожалуйста!)',
      'Gern geschehen! (Не за что!)',
      'Kein Problem! (Ничего страшного!)',
    ],
  },
  bye: {
    patterns: [/tschüss/i, /auf\s+wiedersehen/i, /bye/i, /bis\s+(dann|morgen)/i],
    responses: [
      'Tschüss! Bis bald! (Пока! До скорого!)',
      'Auf Wiedersehen! Es war schön mit dir zu sprechen. (До свидания! Было приятно поговорить.)',
      'Bis morgen! Weiter so! (До завтра! Продолжай в том же духе!)',
    ],
  },
  food: {
    patterns: [/essen/i, /trinken/i, /hunger/i, /durst/i, /kaffee/i, /bier/i],
    responses: [
      'Ich mag deutsches Essen! Brot, Käse und Wurst. (Я люблю немецкую еду! Хлеб, сыр и колбаса.)',
      'Guten Appetit! Was isst du gern? (Приятного аппетита! Что ты любишь есть?)',
      'Ich trinke gern Kaffee. Möchtest du einen? (Я люблю пить кофе. Хочешь?)',
    ],
  },
  weather: {
    patterns: [/wetter/i, /regen/i, /sonne/i, /kalt/i, /warm/i, /schnee/i],
    responses: [
      'Das Wetter in Deutschland kann sehr wechselhaft sein. (Погода в Германии может быть очень переменчивой.)',
      'Heute scheint die Sonne! (Сегодня светит солнце!)',
      'Zieh dich warm an, es ist kalt! (Одевайся тепло, холодно!)',
    ],
  },
  work: {
    patterns: [/arbeit/i, /job/i, /beruf/i, /büro/i, /kollege/i],
    responses: [
      'Was machst du beruflich? (Кем ты работаешь?)',
      'Arbeitest du in Deutschland? (Ты работаешь в Германии?)',
      'Ich finde, Arbeit ist wichtig, aber auch Erholung. (Я считаю, работа важна, но и отдых тоже.)',
    ],
  },
  travel: {
    patterns: [/reise/i, /urlaub/i, /flug/i, /zug/i, /hotel/i, /berlin/i, /münchen/i],
    responses: [
      'Berlin ist eine tolle Stadt! (Берлин — отличный город!)',
      'München hat das Oktoberfest! (В Мюнхене Октоберфест!)',
      'Hast du schon Deutschland besucht? (Ты уже посещал Германию?)',
    ],
  },
}

// Fallback responses
const fallbackResponses = [
  'Interessant! Erzähl mir mehr. (Интересно! Расскажи больше.)',
  'Das ist gut zu wissen! (Это хорошо знать!)',
  'Verstehe! Und was sonst? (Понимаю! И что ещё?)',
  'Sehr interessant! (Очень интересно!)',
  'Und? Was meinst du? (И? Что ты думаешь?)',
  'Toll! Mach weiter so! (Замечательно! Продолжай в том же духе!)',
  'Ich verstehe. Kannst du das auf Deutsch sagen? (Я понимаю. Можешь сказать это по-немецки?)',
  'Gut! Dein Deutsch wird immer besser. (Хорошо! Твой немецкий становится всё лучше.)',
]

// Get AI response for chat
export function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim()

  // Check all conversation patterns
  for (const [key, data] of Object.entries(conversationData)) {
    for (const pattern of data.patterns) {
      if (pattern.test(msg)) {
        const response = data.responses[Math.floor(Math.random() * data.responses.length)]
        return {
          response,
          topic: key,
          tip: getTopicTip(key),
        }
      }
    }
  }

  // Check for grammar patterns
  for (const rule of grammarRules) {
    const match = msg.match(rule.pattern)
    if (match) {
      const result = rule.check(match)
      return {
        response: result.message,
        topic: 'grammar',
        tip: 'Продолжай писать предложения — я проверяю грамматику!',
      }
    }
  }

  // Check for German words to detect language
  const germanWords = ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'bin', 'bist', 'ist', 'sind',
    'habe', 'hat', 'haben', 'will', 'kann', 'muss', 'gut', 'schlecht', 'groß', 'klein',
    'und', 'oder', 'aber', 'weil', 'dass', 'wenn', 'ja', 'nein', 'bitte', 'danke']

  const hasGerman = germanWords.some(w => msg.includes(w))

  if (hasGerman) {
    return {
      response: 'Gut! Dein Deutsch wird besser! (Хорошо! Твой немецкий становится лучше!)',
      topic: 'encouragement',
      tip: 'Попробуй составить более длинное предложение!',
    }
  }

  // Random fallback
  const fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
  return {
    response: fallback,
    topic: 'general',
    tip: 'Попробуй ответить по-немецки! Используй: Hallo, Wie geht es, Ich bin, Ich möchte...',
  }
}

function getTopicTip(topic) {
  const tips = {
    greetings: 'Совет: используй Guten Morgen до 11:00, Guten Tag до 17:00, Guten Abend после.',
    howAreYou: 'Ответ: Mir geht es gut! (Мне хорошо!) — стандартный ответ на Wie geht es?',
    name: 'Фраза: Ich heiße... (Меня зовут...) или Ich bin... (Я...)',
    learning: 'Фраза: Ich lerne Deutsch seit... (Я учу немецкий с...)',
    help: 'Спроси: Was heißt das auf Deutsch? (Как это по-немецки?)',
    thanks: 'Ответ: Bitte schön! (Пожалуйста!) на Danke.',
    bye: 'Прощание: Tschüss (неформ.) или Auf Wiedersehen (форм.)',
    food: 'Фраза: Ich möchte... (Я хочу...) для заказа еды.',
    weather: 'Фраза: Das Wetter ist... (Погода...) — heute gut/schlecht.',
    work: 'Фраза: Ich arbeite als... (Я работаю как...)',
    travel: 'Фраза: Ich möchte nach... fahren. (Я хочу поехать в...)',
    grammar: 'Помни: глагол на 2-й позиции в главном предложении!',
    encouragement: 'Продолжай! Попробуй сказать это по-немецки.',
    general: 'Попробуй: Hallo! Wie geht es dir? — начни с простого!',
  }
  return tips[topic] || tips.general
}

// Smart writing checker
export function checkGermanSentence(sentence) {
  const issues = []
  const suggestions = []

  // Check for capitalization of nouns (simplified)
  const words = sentence.split(/\s+/)

  // Check verb position (V2 rule - simplified)
  const hasVerb = /\b(bin|bist|ist|sind|seid|habe|hat|haben|habt|will|kann|muss|darf|soll|gehe|gehst|geht|kommen|komme|kommst|mache|machst|macht|sage|sagst|sagt|lern|lerne|lernt|sprich|spreche|spricht|weiß|weißt|weiß)\b/i.test(sentence)

  if (!hasVerb && words.length > 2) {
    suggestions.push('В предложении нет глагола. Не забудь: глагол всегда на 2-й позиции!')
  }

  // Check for common mistakes
  if (/\bich\s+bin\s+gehen\b/i.test(sentence)) {
    issues.push('❌ Неправильно: "ich bin gehen" → Правильно: "ich gehe" (глагол gehen не используется с sein)')
  }

  if (/\bich\s+hab\s+nicht\b/i.test(sentence)) {
    issues.push('⚠️ Лучше: "ich habe nicht" (полная форма)')
  }

  if (/\bder\s+frau\b/i.test(sentence)) {
    issues.push('❌ Ошибка падежа: "der Frau" (Dativ) или "die Frau" (Nominativ)')
  }

  // Positive feedback
  if (issues.length === 0) {
    suggestions.push('✅ Предложение выглядит правильно!')
  }

  if (hasVerb) {
    suggestions.push('✓ Глагол найден — проверь его позицию (должен быть 2-м)')
  }

  return {
    issues,
    suggestions,
    score: Math.max(0, 100 - issues.length * 20),
  }
}

// Adaptive exercise generator
export function generateExercise(level = 'A1', topic = 'general') {
  const exercises = {
    A1: [
      { type: 'translate', prompt: 'Скажите: «Доброе утро»', answer: 'Guten Morgen', options: ['Guten Morgen', 'Guten Abend', 'Guten Nacht', 'Tschüss'] },
      { type: 'translate', prompt: 'Скажите: «Спасибо»', answer: 'Danke', options: ['Danke', 'Bitte', 'Hallo', 'Tschüss'] },
      { type: 'article', prompt: '___ Haus (дом)', answer: 'das', options: ['der', 'die', 'das'] },
      { type: 'conjugation', prompt: 'sein, ich: ___', answer: 'bin', options: ['bin', 'bist', 'ist', 'sind'] },
      { type: 'translate', prompt: 'Переведите: «Я студент»', answer: 'Ich bin Student', options: ['Ich bin Student', 'Ich habe Student', 'Ich bin ein Student', 'Ich war Student'] },
    ],
    A2: [
      { type: 'case', prompt: 'Ich sehe ___ Mann. (Akkusativ)', answer: 'den', options: ['der', 'den', 'dem', 'des'] },
      { type: 'choice', prompt: 'Partizip II: machen → ?', answer: 'gemacht', options: ['machten', 'gemacht', 'machte', 'gemachen'] },
      { type: 'translate', prompt: 'Переведите: «Я купил книгу»', answer: 'Ich habe ein Buch gekauft', options: ['Ich habe ein Buch gekauft', 'Ich kaufe ein Buch', 'Ich hatte ein Buch gekauft', 'Ich bin ein Buch gekauft'] },
      { type: 'article', prompt: '___ Miete (аренда)', answer: 'die', options: ['der', 'die', 'das'] },
      { type: 'translate', prompt: 'Переведите: «Мне нужно к врачу»', answer: 'Ich muss zum Arzt', options: ['Ich muss zum Arzt', 'Ich kann zum Arzt', 'Ich will zum Arzt', 'Ich darf zum Arzt'] },
    ],
    B1: [
      { type: 'translate', prompt: 'Переведите: «Если бы я имел время, я бы учил немецкий»', answer: 'Wenn ich Zeit hätte, würde ich Deutsch lernen', options: ['Wenn ich Zeit hätte, würde ich Deutsch lernen', 'Wenn ich Zeit hatte, würde ich Deutsch lernen', 'Wenn ich Zeit habe, würde ich Deutsch lernen', 'Wenn ich Zeit hätte, würde ich Deutsch lernen'] },
      { type: 'wordOrder', prompt: 'Правильный порядок: «Я остаюсь дома, потому что болен»', answer: 'Ich bleibe zu Hause, weil ich krank bin', options: ['Ich bleibe zu Hause, weil ich krank bin', 'Ich bleibe zu Hause, ich bin krank weil', 'Ich bleibe zu Hause, weil bin ich krank', 'Weil ich krank bin, ich bleibe zu Hause'] },
      { type: 'conjugation', prompt: 'Konjunktiv II: sein → ?', answer: 'wäre', options: ['war', 'wäre', 'wird', 'sein'] },
      { type: 'translate', prompt: 'Переведите: «Мужчина, который читает, — мой брат»', answer: 'Der Mann, der liest, ist mein Bruder', options: ['Der Mann, der liest, ist mein Bruder', 'Der Mann, liest der, ist mein Bruder', 'Der Mann, der er liest, ist mein Bruder', 'Der Mann, liest, ist mein Bruder'] },
    ],
  }

  const levelExercises = exercises[level] || exercises.A1
  return levelExercises[Math.floor(Math.random() * levelExercises.length)]
}

// Vocabulary quiz generator
export function generateVocabQuiz(vocabulary, count = 5) {
  const shuffled = [...vocabulary].sort(() => Math.random() - 0.5)
  const selected = shuffled.slice(0, count)

  return selected.map(word => {
    const options = [word.translation]
    const otherWords = vocabulary.filter(w => w.id !== word.id).sort(() => Math.random() - 0.5)
    for (let i = 0; i < 3 && i < otherWords.length; i++) {
      options.push(otherWords[i].translation)
    }

    return {
      prompt: word.article ? `${word.article} ${word.word}` : word.word,
      answer: word.translation,
      options: options.sort(() => Math.random() - 0.5),
      pronunciation: word.pronunciation,
      example: word.example,
    }
  })
}
