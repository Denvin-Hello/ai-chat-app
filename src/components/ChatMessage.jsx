import styles from './ChatMessage.module.css'

export default function ChatMessage({ role, text, imageUrl, isThinking }) {
  return (
    <div className={`${styles.message} ${styles[role]} ${isThinking ? styles.thinking : ''}`}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Uploaded image"
          className={styles.attachedImage}
        />
      )}
      {text && <p className={styles.text}>{text}</p>}
    </div>
  )
}
