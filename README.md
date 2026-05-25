# Polyglot 🌐

Polyglot is a premium, client-side single-page language translation web application designed with a high-end, responsive **Glassmorphism visual interface**. Powered by open-source translation APIs and native browser speech engines, it enables users to seamlessly translate text across 50+ languages with advanced features like Voice Typing (Speech-to-Text) and Audio Pronunciation (Text-to-Speech).

---

## ✨ Features

- **🎨 Modern Glassmorphism Visuals**: 
  - Sleek dark obsidian and fluid light layouts with dynamic HSL-based ambient glowing backdrops.
  - Interactive micro-animations for actions, transitions, and hover behaviors.
  - Responsive layout optimized for mobile, tablet, and desktop viewports.
- **🔍 Custom Searchable Language Selectors**: 
  - Fully custom-designed dropdown selectors containing embedded real-time search inputs to locate any of the 50+ supported languages instantly.
- **⚡ Keyless Translation API**: 
  - Connects to the open MyMemory Translation API.
  - Automatically translates text 800ms after you stop typing (debounced) or immediately via the "Translate" action button.
  - Integrated `AbortController` to cleanly abort overlapping queries during fast typing.
  - Displays beautiful skeleton shimmer loaders while translations fetch.
- **🎙️ Voice Typing (Speech-to-Text)**: 
  - Integrated native browser `SpeechRecognition` API.
  - Features an organic breathing glow animation when listening to input.
- **🔊 Speech Pronunciation (Text-to-Speech)**: 
  - Integrated native browser `speechSynthesis` engine.
  - Automatically matches and sets the dialect to the target language (e.g. Spanish voice for Spanish, Japanese voice for Japanese).
  - Playback speed controls (Slow, Normal, Fast) to control speech rates.
- **🔄 Instant Language Swapper**:
  - Swaps values, translations, and triggers visual swapping rotations.
- **🕒 Translation History drawer**:
  - Automatically logs successful, non-duplicate translations locally (`localStorage`).
  - Translucent slide-out side drawer displaying logged history with timestamps.
  - Click any logged card to instantly reload it into active cards.
  - Delete individual logs or wipe all history.
- **📋 Copy Utility**:
  - Built-in clipboard copying tool coupled with automated visual toast alerts.
- **🌗 Theme Settings**:
  - Smooth light/dark theme transitions preserving user setting via local states.

---

## 🚀 Getting Started

Since Polyglot is built using standard client-side technologies (HTML5, Vanilla CSS3, and ES6 Javascript), there is **no complex build setup required**. 

### Standard Start (Recommended)
We've configured a development script inside the package. Run the following commands in your terminal to launch the server:
```bash
# Install the lightweight dev-server dependency
npm install

# Start the dev server
npm run dev
```
Once started, open your browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

> [!IMPORTANT]
> **Why use a local server?** Modern web browsers require a secure or local server context (like `http://localhost` or `https://`) for advanced APIs like **Speech Recognition (Voice Typing)** and **Microphone Access** to function. Opening the `index.html` file directly in the browser via file protocol (`file:///...`) may restrict microphone capabilities.

---

## 📂 Project Structure

```
├── index.html       # Semantic HTML5 layout and drawer structures
├── style.css        # Premium Glassmorphism styling, variables, and animations
├── script.js        # Core translation engine, Web Speech APIs, and state systems
├── package.json     # Node dev scripts and dependencies
├── .gitignore       # Git staging ignores (node_modules, logs)
└── README.md        # Documentation
```

---

## 🛠️ Technology Stack

- **Markup**: Semantic HTML5
- **Styles**: Vanilla CSS3 (Custom Variables, CSS Grid, Flexbox, Keyframe Animations)
- **Logic**: Vanilla ES6+ Javascript
- **APIs**:
  - Translation: [MyMemory Open API](https://mymemory.translated.net/doc/spec.php)
  - Speech Recognition: Browser Web Speech API (`webkitSpeechRecognition`)
  - Speech Synthesis: Browser Speech Synthesis API (`SpeechSynthesisUtterance`)
- **Icons**: FontAwesome v6.4.0
- **Typography**: Google Fonts (Inter, Outfit)
