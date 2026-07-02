import { useEffect, useRef, useState } from 'react'
import ChatMessage from './components/ChatMessage'
import ChatInput from './components/ChatInput'
import { sendMessage, fileToBase64 } from './api/claude'
import styles from './App.module.css'

export default function App() {
  const [messages, setMessages] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend(text, imageFile, imagePreview) {
    let imageData = null
    if (imageFile) {
      imageData = await fileToBase64(imageFile)
    }

    const userMessage = { role: 'user', text, imageUrl: imagePreview }
    setMessages(prev => [...prev, userMessage])

    const thinkingMessage = { role: 'assistant', text: 'Thinking…', isThinking: true }
    setMessages(prev => [...prev, thinkingMessage])
    setLoading(true)

    try {
      const reply = await sendMessage(history, text, imageData)

      const newHistoryEntry = {
        role: 'user',
        content: imageData
          ? [
              { type: 'image', source: { type: 'base64', media_type: imageData.mediaType, data: imageData.data } },
              { type: 'text', text: text || 'Please describe and caption this image.' },
            ]
          : text,
      }

      setHistory(prev => [...prev, newHistoryEntry, { role: 'assistant', content: reply }])
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'assistant', text: reply },
      ])
    } catch (err) {
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: 'assistant', text: `Error: ${err.message}. Check your API key and try again.` },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <i className="ti ti-sparkles" aria-hidden="true" />
            <div>
              <h1 className={styles.title}>AI assistant</h1>
              <p className={styles.subtitle}>Chat and image analysis powered by Claude</p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              className={styles.clearBtn}
              onClick={() => { setMessages([]); setHistory([]) }}
              aria-label="Clear conversation"
            >
              <i className="ti ti-trash" aria-hidden="true" /> Clear
            </button>
          )}
        </header>

        <div className={styles.chatBox}>
          <div className={styles.messages}>
            {messages.length === 0 ? (
              <div className={styles.empty}>
                <i className="ti ti-message-circle" aria-hidden="true" />
                <p>Ask anything, or upload an image to analyse it.</p>
                <div className={styles.suggestions}>
                  {['What is machine learning?', 'Write me a haiku about code', 'Explain REST APIs simply'].map(s => (
                    <button key={s} className={styles.suggestion} onClick={() => handleSend(s, null, null)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <ChatMessage
                  key={i}
                  role={msg.role}
                  text={msg.text}
                  imageUrl={msg.imageUrl}
                  isThinking={msg.isThinking}
                />
              ))
            )}
            <div ref={bottomRef} />
          </div>

          <ChatInput onSend={handleSend} loading={loading} />
        </div>
      </div>
    </main>
  )
}
