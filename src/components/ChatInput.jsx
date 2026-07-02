import { useRef, useState } from 'react'
import ImagePreview from './ImagePreview'
import styles from './ChatInput.module.css'

export default function ChatInput({ onSend, loading }) {
  const [text, setText] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)
  const textareaRef = useRef(null)

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    e.target.value = ''
  }

  function clearImage() {
    setImageFile(null)
    if (imagePreview) URL.revokeObjectURL(imagePreview)
    setImagePreview(null)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function handleTextChange(e) {
    setText(e.target.value)
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = Math.min(el.scrollHeight, 120) + 'px'
    }
  }

  async function handleSend() {
    if (loading || (!text.trim() && !imageFile)) return
    await onSend(text.trim(), imageFile, imagePreview)
    setText('')
    clearImage()
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const canSend = !loading && (!!text.trim() || !!imageFile)

  return (
    <div className={styles.inputArea}>
      {imagePreview && (
        <ImagePreview src={imagePreview} onRemove={clearImage} />
      )}
      <div className={styles.inputRow}>
        <button
          className={styles.iconBtn}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach image"
          title="Attach image"
          disabled={loading}
        >
          <i className="ti ti-photo" aria-hidden="true" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          placeholder="Type a message…"
          value={text}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={loading}
          aria-label="Message input"
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!canSend}
          aria-label="Send message"
        >
          {loading
            ? <i className="ti ti-loader-2" aria-hidden="true" />
            : <i className="ti ti-send" aria-hidden="true" />
          }
        </button>
      </div>
    </div>
  )
}
