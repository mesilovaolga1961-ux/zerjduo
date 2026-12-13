import { useState, useRef, useEffect, useCallback } from 'react'
import { Mic, MicOff, Volume2, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react'
import { createSpeechRecognition, speakGerman, isSpeechRecognitionSupported, checkSpokenAnswer } from '@/lib/speech'

export default function SpeechExercise({ question, questionNumber, totalQuestions, onAnswer, onNext }) {
  const [state, setState] = useState('idle') // idle, listening, checking, checked
  const [interimText, setInterimText] = useState('')
  const [finalText, setFinalText] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)
  const timeoutRef = useRef(null)

  const cleanup = useCallback(() => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop() } catch {}
      recognitionRef.current = null
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useEffect(() => {
    return cleanup
  }, [cleanup])

  const startListening = () => {
    if (!isSpeechRecognitionSupported()) {
      setError('Распознавание речи не поддерживается в этом браузере. Попробуйте Chrome или Edge.')
      return
    }

    cleanup()
    setError('')
    setInterimText('')
    setFinalText('')
    setResult(null)
    setState('listening')

    const recognition = createSpeechRecognition('de-DE')
    recognitionRef.current = recognition

    recognition.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          final += transcript
        } else {
          interim += transcript
        }
      }
      if (interim) setInterimText(interim)
      if (final) {
        setFinalText(final)
        setInterimText('')
        cleanup()
        checkAnswer(final)
      }
    }

    recognition.onerror = (event) => {
      if (event.error === 'no-speech') {
        setError('Речь не распознана. Попробуйте говорить громче и чётче.')
      } else if (event.error === 'audio-capture') {
        setError('Нет доступа к микрофону. Разрешите доступ в настройках браузера.')
      } else if (event.error === 'not-allowed') {
        setError('Доступ к микрофону запрещён. Разрешите доступ в настройках браузера.')
      } else {
        setError(`Ошибка распознавания: ${event.error}`)
      }
      setState('idle')
      cleanup()
    }

    recognition.onend = () => {
      if (state === 'listening') {
        // If no final result, try to use interim
        if (interimText) {
          setFinalText(interimText)
          checkAnswer(interimText)
        } else if (!finalText && !result) {
          setState('idle')
          setError('Речь не распознана. Попробуйте ещё раз.')
        }
      }
    }

    try {
      recognition.start()
      // Auto-stop after 10 seconds
      timeoutRef.current = setTimeout(() => {
        if (recognitionRef.current) {
          try { recognitionRef.current.stop() } catch {}
        }
      }, 10000)
    } catch (e) {
      setError('Не удалось начать распознавание. Попробуйте ещё раз.')
      setState('idle')
    }
  }

  const stopListening = () => {
    cleanup()
    if (interimText) {
      setFinalText(interimText)
      checkAnswer(interimText)
    } else {
      setState('idle')
      setError('Речь не распознана. Попробуйте ещё раз.')
    }
  }

  const checkAnswer = (spoken) => {
    setState('checking')
    const res = checkSpokenAnswer(spoken, question.answer, 0.65)
    setResult(res)
    setState('checked')
    onAnswer?.(res.correct)
  }

  const handleNext = () => {
    cleanup()
    setState('idle')
    setInterimText('')
    setFinalText('')
    setResult(null)
    setError('')
    onNext?.()
  }

  const handleRetry = () => {
    cleanup()
    setState('idle')
    setInterimText('')
    setFinalText('')
    setResult(null)
    setError('')
  }

  const speakExample = () => {
    speakGerman(question.answer, 0.75)
  }

  const speakSlow = () => {
    speakGerman(question.answer, 0.55)
  }

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Вопрос {questionNumber} из {totalQuestions}
        </span>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
          🎤 Произношение
        </span>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
        <div
          className="bg-german-red h-2 rounded-full transition-all duration-300"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      <p className="text-lg font-medium mb-2">{question.prompt}</p>

      {question.hint && (
        <div className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4">
          <span>💡</span>
          <span>{question.hint}</span>
        </div>
      )}

      {/* Answer to speak */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-6 text-center">
        <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">Скажите по-немецки:</p>
        <p className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-3">{question.answer}</p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={speakExample}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition"
          >
            <Volume2 size={16} /> Послушать
          </button>
          <button
            onClick={speakSlow}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-400 text-white rounded-lg text-sm font-medium hover:bg-blue-500 transition"
          >
            <Volume2 size={16} /> Медленно
          </button>
        </div>
      </div>

      {/* Microphone button */}
      {state !== 'checked' && (
        <div className="text-center mb-4">
          <button
            onClick={state === 'listening' ? stopListening : startListening}
            disabled={state === 'checking'}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all transform ${
              state === 'listening'
                ? 'bg-red-500 text-white animate-pulse scale-110'
                : state === 'checking'
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500'
                  : 'bg-german-red text-white hover:bg-red-700 hover:scale-105'
            }`}
          >
            {state === 'listening' ? <MicOff size={40} /> : <Mic size={40} />}
          </button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
            {state === 'listening' && 'Говорите... нажмите для остановки'}
            {state === 'checking' && 'Проверка...'}
            {state === 'idle' && 'Нажмите и говорите'}
          </p>
        </div>
      )}

      {/* Interim text while listening */}
      {state === 'listening' && interimText && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-3 mb-4 text-center">
          <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">Распознано:</p>
          <p className="text-lg font-medium">{interimText}</p>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-3 mb-4 flex items-center gap-2">
          <XCircle size={18} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Result */}
      {state === 'checked' && result && (
        <div className="space-y-4 animate-fade-in">
          <div className={`flex items-center gap-3 p-4 rounded-xl ${
            result.correct
              ? 'bg-green-50 dark:bg-green-900/20'
              : 'bg-red-50 dark:bg-red-900/20'
          }`}>
            {result.correct ? (
              <CheckCircle2 size={24} className="text-green-500 flex-shrink-0" />
            ) : (
              <XCircle size={24} className="text-red-500 flex-shrink-0" />
            )}
            <div className="flex-1">
              <p className={`font-semibold ${result.correct ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                {result.correct ? `Отлично! (${result.similarity}%)` : `Попробуйте ещё (${result.similarity}%)`}
              </p>
              {!result.correct && (
                <div className="mt-2 text-sm">
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-medium">Вы сказали:</span> {result.spoken || '(пусто)'}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    <span className="font-medium">Правильно:</span> {result.expected}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Similarity bar */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 dark:text-gray-400 w-24">Совпадение:</span>
            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  result.similarity >= 80 ? 'bg-green-500' :
                  result.similarity >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${result.similarity}%` }}
              />
            </div>
            <span className={`text-sm font-bold w-12 text-right ${
              result.similarity >= 80 ? 'text-green-500' :
              result.similarity >= 60 ? 'text-yellow-500' : 'text-red-500'
            }`}>
              {result.similarity}%
            </span>
          </div>

          <div className="flex gap-3">
            {!result.correct && (
              <button
                onClick={handleRetry}
                className="flex-1 flex items-center justify-center gap-2 bg-german-gold text-black px-4 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
              >
                <RotateCcw size={18} /> Попробовать ещё
              </button>
            )}
            <button
              onClick={handleNext}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
                result.correct
                  ? 'flex-1 bg-green-500 text-white hover:bg-green-600'
                  : 'flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {questionNumber < totalQuestions ? 'Далее' : 'Завершить'}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
