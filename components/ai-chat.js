import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Lightbulb, RefreshCw, Sparkles } from 'lucide-react'
import { getAIResponse } from '@/lib/ai'

const quickPhrases = [
  'Hallo!',
  'Wie geht es dir?',
  'Ich lerne Deutsch.',
  'Ich heiße...',
  'Danke!',
  'Tschüss!',
  'Ich möchte Deutsch lernen.',
  'Was heißt das auf Deutsch?',
]

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: 'Hallo! 👋 Ich bin dein Deutsch-Assistent. Schreib mir auf Deutsch oder Russisch — ich helfe dir beim Lernen!\n\nПривет! Я твой немецкий ассистент. Пиши мне по-немецки или по-русски — я помогу тебе с обучением!',
      tip: 'Попробуй написать: Hallo! Wie geht es dir?',
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (text = input) => {
    if (!text.trim()) return

    const userMessage = { role: 'user', content: text.trim() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking delay
    setTimeout(() => {
      const aiResponse = getAIResponse(text.trim())
      const aiMessage = {
        role: 'ai',
        content: aiResponse.response,
        tip: aiResponse.tip,
        topic: aiResponse.topic,
      }
      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)
    }, 800 + Math.random() * 700)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: 'ai',
        content: 'Hallo! 👋 Чат очищен. Продолжим практику!\n\nСоветы:\n• Отвечай по-немецки\n• Задавай вопросы: Was heißt...?\n• Практикуй фразы из уроков',
        tip: 'Попробуй: Wie geht es dir?',
      }
    ])
  }

  return (
    <div className="bg-white dark:bg-german-card rounded-2xl border border-gray-200 dark:border-gray-700 flex flex-col h-[600px]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-german-red to-german-gold rounded-full flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold">ИИ-ассистент</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Практика немецкого в реальном времени</p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          title="Очистить чат"
        >
          <RefreshCw size={16} className="text-gray-500" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 animate-fade-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'ai'
                ? 'bg-gradient-to-br from-german-red to-german-gold'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}>
              {msg.role === 'ai' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-white" />}
            </div>
            <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : ''}`}>
              <div className={`inline-block p-3 rounded-2xl ${
                msg.role === 'ai'
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm'
                  : 'bg-german-red text-white rounded-tr-sm'
              }`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
              {msg.tip && (
                <div className="flex items-start gap-1 mt-2 text-xs text-gray-500 dark:text-gray-400 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-2 max-w-[300px]">
                  <Lightbulb size={14} className="flex-shrink-0 mt-0.5 text-german-gold" />
                  <span>{msg.tip}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-german-red to-german-gold flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-tl-sm p-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick phrases */}
      <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {quickPhrases.map((phrase, i) => (
            <button
              key={i}
              onClick={() => handleSend(phrase)}
              className="flex-shrink-0 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-sm rounded-full hover:bg-german-red hover:text-white transition"
            >
              {phrase}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Напиши по-немецки или по-русски..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:border-german-red transition"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            className="px-4 py-3 bg-german-red text-white rounded-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
