const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'
const SYSTEM_PROMPT = `You are a helpful AI assistant with vision capabilities.
When given an image, provide a detailed description of what you see, followed by a concise one-sentence caption.
Format image responses as:
**Description:** <detailed description>
**Caption:** <one-sentence caption>
For regular chat messages, respond clearly and conversationally.`

/**
 * Converts a File object to a base64 string and its MIME type.
 */
export async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({
      data: reader.result.split(',')[1],
      mediaType: file.type,
    })
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

/**
 * Sends a message (with optional image) to the Claude API.
 * @param {Array} history - Array of prior { role, content } messages
 * @param {string} text - The user's text input
 * @param {{ data: string, mediaType: string } | null} image - Optional base64 image
 * @returns {Promise<string>} - Claude's reply text
 */
export async function sendMessage(history, text, image = null) {
  const userContent = []

  if (image) {
    userContent.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: image.mediaType,
        data: image.data,
      },
    })
  }

  userContent.push({
    type: 'text',
    text: text || (image ? 'Please describe and caption this image.' : ''),
  })

  const messages = [
    ...history,
    { role: 'user', content: userContent },
  ]

  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${response.status}`)
  }

  const data = await response.json()
  const reply = data.content?.[0]?.text
  if (!reply) throw new Error('Empty response from API')
  return reply
}
