import styles from './ImagePreview.module.css'

export default function ImagePreview({ src, onRemove }) {
  if (!src) return null

  return (
    <div className={styles.wrapper}>
      <img src={src} alt="Image to send" className={styles.preview} />
      <button
        className={styles.removeBtn}
        onClick={onRemove}
        aria-label="Remove image"
      >
        <i className="ti ti-x" aria-hidden="true" />
      </button>
    </div>
  )
}
