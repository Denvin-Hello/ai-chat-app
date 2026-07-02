# AI Chat Assistant

A multimodal AI chat app built with React and Vite, powered by the [Anthropic Claude API](https://www.anthropic.com). Chat naturally or upload an image to get a detailed description and caption.

## Features

- Multi-turn AI chat with conversation memory
- Image upload and captioning (describe any image using Claude's vision)
- Suggested prompts on the empty state
- Clear conversation button
- Light and dark mode (follows system preference)
- Fully responsive layout

## Tech Stack

- **React 18** — UI components and state management
- **Vite** — build tool and dev server
- **Anthropic Claude API** — chat and vision (claude-sonnet-4-6)
- **CSS Modules** — scoped component styles

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/Denvin-Hello/ai-chat-app.git
cd ai-chat-app
npm install
```

### 2. Add your API key

Create a `.env.local` file in the root:

```env
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

Get your key at [console.anthropic.com](https://console.anthropic.com).

> **Note:** For production apps, API calls should go through a backend server to keep your key secret. This project calls the API directly from the browser for simplicity — suitable for demos and portfolios.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
├── api/
│   └── claude.js             # Claude API calls (chat + vision)
├── components/
│   ├── ChatMessage.jsx        # Individual message bubble
│   ├── ChatMessage.module.css
│   ├── ChatInput.jsx          # Text input + image attach
│   ├── ChatInput.module.css
│   ├── ImagePreview.jsx       # Thumbnail before sending
│   └── ImagePreview.module.css
├── App.jsx                    # Root component + state
├── App.module.css
├── index.css                  # Global styles + CSS variables
└── main.jsx                   # React entry point
```

## How It Works

1. User types a message or attaches an image (or both)
2. The app builds a `messages` array including any base64 image data
3. The array is sent to the Claude API (`claude-sonnet-4-6`)
4. Claude's response is appended to the chat and stored in conversation history
5. History is maintained across turns so Claude remembers context

## License

MIT
