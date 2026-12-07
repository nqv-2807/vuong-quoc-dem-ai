import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { geminiChat, type GeminiMessage } from '../../lib/gemini'
import { cn } from '../../lib/utils'
import type { ChatMessage } from '../../types'

export function ChatWidget() {
  const { chatOpen, setChatOpen } = useStore()
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role:      'model',
      content:   'Xin chào! Tôi là trợ lý tư vấn giấc ngủ của Vương Quốc Đệm. Bạn đang tìm nệm phù hợp với nhu cầu gì?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: ChatMessage = {
      role: 'user', content: text, timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      // Build Gemini history (exclude welcome message)
      const history: GeminiMessage[] = messages
        .slice(1)
        .map((m) => ({ role: m.role, parts: [{ text: m.content }] }))

      const reply = await geminiChat(history, text)
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: reply, timestamp: new Date() },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          content: 'Xin lỗi, tôi đang gặp sự cố kết nối. Bạn vui lòng thử lại sau nhé.',
          timestamp: new Date(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      {/* Chat window */}
      {chatOpen && (
        <div className="w-80 bg-white border border-brand-200 rounded-2xl shadow-2xl
                        flex flex-col overflow-hidden"
             style={{ height: '420px' }}>

          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3 bg-brand-900 flex-shrink-0">
            <div className="w-7 h-7 rounded-full bg-brand-400 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-white">Trợ lý VQĐ</p>
              <p className="text-[10px] text-brand-400">Tư vấn giấc ngủ · Đang hoạt động</p>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-brand-400 hover:text-white transition-colors"
              aria-label="Đóng chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-brand-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn('flex gap-2', msg.role === 'user' && 'justify-end')}
              >
                {msg.role === 'model' && (
                  <div className="w-6 h-6 rounded-full bg-brand-900 flex items-center
                                  justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-brand-400" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed',
                    msg.role === 'model'
                      ? 'bg-white border border-brand-100 text-brand-800 rounded-tl-sm'
                      : 'bg-brand-900 text-white rounded-tr-sm',
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-900 flex items-center
                                justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-brand-400" />
                </div>
                <div className="bg-white border border-brand-100 rounded-2xl rounded-tl-sm
                                px-3 py-2 flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2 px-3 py-3 border-t border-brand-100 flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Nhập câu hỏi..."
              className="flex-1 text-xs px-3 py-2 border border-brand-200 rounded-lg
                         focus:outline-none focus:border-brand-400 bg-white text-brand-900
                         placeholder:text-brand-300"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="w-8 h-8 bg-brand-900 text-white rounded-lg flex items-center
                         justify-center hover:bg-brand-700 disabled:opacity-40
                         transition-colors flex-shrink-0"
              aria-label="Gửi"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Preview bubble (when closed) */}
      {!chatOpen && (
        <div className="bg-white border border-brand-200 rounded-2xl rounded-br-sm
                        shadow-card px-4 py-2.5 max-w-[200px]">
          <p className="text-[10px] text-brand-400 mb-1 font-medium uppercase tracking-wide">
            AI Tư vấn
          </p>
          <p className="text-xs text-brand-700 leading-relaxed">
            Cần tư vấn nệm phù hợp? Hỏi tôi nhé!
          </p>
        </div>
      )}

      {/* Trigger button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="w-11 h-11 bg-brand-900 text-white rounded-full shadow-lg
                   flex items-center justify-center hover:bg-brand-700
                   transition-colors"
        aria-label={chatOpen ? 'Đóng tư vấn AI' : 'Mở tư vấn AI'}
      >
        {chatOpen
          ? <X className="w-5 h-5" />
          : <MessageCircle className="w-5 h-5 text-brand-400" />
        }
      </button>
    </div>
  )
}
