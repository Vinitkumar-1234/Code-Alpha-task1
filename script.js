/**
 * Polyglot - Premium Language Translation Tool
 * JS Engine: State, Translation, Speech Recognition, Speech Synthesis, History, UI custom selectors.
 */

// Comprehensive Language Catalog mapping speech locale to MyMemory base language and display name
const LANGUAGES = {
    "en-GB": { name: "English", base: "en" },
    "es-ES": { name: "Spanish", base: "es" },
    "fr-FR": { name: "French", base: "fr" },
    "de-DE": { name: "German", base: "de" },
    "it-IT": { name: "Italian", base: "it" },
    "pt-PT": { name: "Portuguese", base: "pt" },
    "zh-CN": { name: "Chinese (Simplified)", base: "zh" },
    "ja-JP": { name: "Japanese", base: "ja" },
    "ko-KR": { name: "Korean", base: "ko" },
    "ru-RU": { name: "Russian", base: "ru" },
    "hi-IN": { name: "Hindi", base: "hi" },
    "ar-SA": { name: "Arabic", base: "ar" },
    "nl-NL": { name: "Dutch", base: "nl" },
    "pl-PL": { name: "Polish", base: "pl" },
    "tr-TR": { name: "Turkish", base: "tr" },
    "vi-VN": { name: "Vietnamese", base: "vi" },
    "sv-SE": { name: "Swedish", base: "sv" },
    "no-NO": { name: "Norwegian", base: "no" },
    "da-DK": { name: "Danish", base: "da" },
    "fi-FI": { name: "Finnish", base: "fi" },
    "cs-CZ": { name: "Czech", base: "cs" },
    "el-GR": { name: "Greek", base: "el" },
    "he-IL": { name: "Hebrew", base: "he" },
    "th-TH": { name: "Thai", base: "th" },
    "id-ID": { name: "Indonesian", base: "id" },
    "ms-MY": { name: "Malay", base: "ms" },
    "bn-IN": { name: "Bengali", base: "bn" },
    "uk-UA": { name: "Ukrainian", base: "uk" },
    "ur-PK": { name: "Urdu", base: "ur" },
    "ro-RO": { name: "Romanian", base: "ro" },
    "bg-BG": { name: "Bulgarian", base: "bg" },
    "hr-HR": { name: "Croatian", base: "hr" },
    "sk-SK": { name: "Slovak", base: "sk" },
    "sl-SI": { name: "Slovenian", base: "sl" },
    "et-EE": { name: "Estonian", base: "et" },
    "lv-LV": { name: "Latvian", base: "lv" },
    "lt-LT": { name: "Lithuanian", base: "lt" },
    "hu-HU": { name: "Hungarian", base: "hu" },
    "fa-IR": { name: "Persian", base: "fa" },
    "sw-KE": { name: "Swahili", base: "sw" },
    "ta-LK": { name: "Tamil", base: "ta" },
    "cy-GB": { name: "Welsh", base: "cy" },
    "sq-AL": { name: "Albanian", base: "sq" },
    "hy-AM": { name: "Armenian", base: "hy" },
    "az-AZ": { name: "Azerbaijani", base: "az" },
    "bs-BA": { name: "Bosnian", base: "bs" },
    "ka-GE": { name: "Georgian", base: "ka" },
    "is-IS": { name: "Icelandic", base: "is" },
    "mt-MT": { name: "Maltese", base: "mt" }
};

// Application State
const state = {
    sourceLang: "en-GB",
    targetLang: "es-ES",
    translateDebounceTimer: null,
    speechRecognitionActive: false,
    activeSpeechUtterance: null,
    recognitionInstance: null,
    abortController: null,
    history: []
};

// DOM Query Selectors
const DOM = {
    sourceTrigger: document.getElementById("source-trigger"),
    targetTrigger: document.getElementById("target-trigger"),
    sourceOptions: document.getElementById("source-options"),
    targetOptions: document.getElementById("target-options"),
    sourceSearch: document.getElementById("source-search"),
    targetSearch: document.getElementById("target-search"),
    sourceSelectContainer: document.getElementById("source-select-container"),
    targetSelectContainer: document.getElementById("target-select-container"),
    
    sourceText: document.getElementById("source-text"),
    targetText: document.getElementById("target-text"),
    sourcePanel: document.querySelector(".source-panel"),
    
    swapBtn: document.getElementById("swap-languages"),
    manualTranslateBtn: document.getElementById("manual-translate"),
    btnSpinner: document.getElementById("btn-spinner"),
    skeletonLoader: document.getElementById("skeleton-loader"),
    clearInputBtn: document.getElementById("clear-input"),
    
    charCurrent: document.getElementById("char-current"),
    voiceTypingBtn: document.getElementById("voice-typing"),
    speakSourceBtn: document.getElementById("speak-source"),
    speakTargetBtn: document.getElementById("speak-target"),
    copyTargetBtn: document.getElementById("copy-target"),
    ttsSpeed: document.getElementById("tts-speed"),
    
    themeToggle: document.getElementById("theme-toggle"),
    historyToggle: document.getElementById("history-toggle"),
    historyDrawer: document.getElementById("history-drawer"),
    closeHistoryBtn: document.getElementById("close-history"),
    drawerOverlay: document.getElementById("drawer-overlay"),
    historyList: document.getElementById("history-list"),
    clearAllHistoryBtn: document.getElementById("clear-all-history"),
    
    toast: document.getElementById("toast")
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    initLanguages();
    initTheme();
    initHistory();
    setupEventListeners();
    setupSpeechRecognition();
    
    // Auto voice list trigger for TTS
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
    }
});

// Populate language custom selectors lists
function initLanguages() {
    buildLanguageList(DOM.sourceOptions, "source", state.sourceLang);
    buildLanguageList(DOM.targetOptions, "target", state.targetLang);
    
    updateSelectLabel(DOM.sourceTrigger, LANGUAGES[state.sourceLang].name);
    updateSelectLabel(DOM.targetTrigger, LANGUAGES[state.targetLang].name);
}

// Build the custom dropdown items
function buildLanguageList(listElement, type, selectedKey) {
    listElement.innerHTML = "";
    
    Object.entries(LANGUAGES).forEach(([key, lang]) => {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.setAttribute("data-value", key);
        if (key === selectedKey) {
            li.classList.add("selected");
        }
        
        li.innerHTML = `
            <span>${lang.name}</span>
            <i class="fa-solid fa-check checkmark"></i>
        `;
        
        li.addEventListener("click", () => {
            selectLanguage(type, key);
        });
        
        listElement.appendChild(li);
    });
}

// Update the label and look of the trigger
function updateSelectLabel(triggerElement, name) {
    const textSpan = triggerElement.querySelector(".selected-text");
    textSpan.textContent = name;
}

// Handle dynamic language selection from options
function selectLanguage(type, key) {
    if (type === "source") {
        state.sourceLang = key;
        updateSelectLabel(DOM.sourceTrigger, LANGUAGES[key].name);
        markSelectedOption(DOM.sourceOptions, key);
        DOM.sourceSelectContainer.classList.remove("active");
        DOM.sourceTrigger.setAttribute("aria-expanded", "false");
        document.getElementById("source-label").textContent = `${LANGUAGES[key].name} (Input)`;
        
        // Stop current speech or translation and refresh
        stopSpeaking();
        if (DOM.sourceText.value.trim() !== "") {
            triggerTranslation();
        }
    } else {
        state.targetLang = key;
        updateSelectLabel(DOM.targetTrigger, LANGUAGES[key].name);
        markSelectedOption(DOM.targetOptions, key);
        DOM.targetSelectContainer.classList.remove("active");
        DOM.targetTrigger.setAttribute("aria-expanded", "false");
        document.getElementById("target-label").textContent = `${LANGUAGES[key].name} (Translation)`;
        
        stopSpeaking();
        if (DOM.sourceText.value.trim() !== "") {
            triggerTranslation();
        }
    }
}

// Highlight currently selected item in lists
function markSelectedOption(listElement, selectedKey) {
    const items = listElement.querySelectorAll("li");
    items.forEach(item => {
        if (item.getAttribute("data-value") === selectedKey) {
            item.classList.add("selected");
        } else {
            item.classList.remove("selected");
        }
    });
}

// Search and filter options
function filterLanguages(searchInput, listElement) {
    const filter = searchInput.value.toLowerCase();
    const items = listElement.querySelectorAll("li");
    
    items.forEach(item => {
        const text = item.querySelector("span").textContent.toLowerCase();
        if (text.includes(filter)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}

// --- APP EVENT HANDLERS ---
function setupEventListeners() {
    // Toggles for Custom Selects
    DOM.sourceTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        DOM.sourceSelectContainer.classList.toggle("active");
        DOM.sourceTrigger.setAttribute("aria-expanded", DOM.sourceSelectContainer.classList.contains("active"));
        DOM.targetSelectContainer.classList.remove("active");
        DOM.targetTrigger.setAttribute("aria-expanded", "false");
        
        // Focus search and clear filter
        DOM.sourceSearch.value = "";
        filterLanguages(DOM.sourceSearch, DOM.sourceOptions);
        if (DOM.sourceSelectContainer.classList.contains("active")) {
            DOM.sourceSearch.focus();
        }
    });

    DOM.targetTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        DOM.targetSelectContainer.classList.toggle("active");
        DOM.targetTrigger.setAttribute("aria-expanded", DOM.targetSelectContainer.classList.contains("active"));
        DOM.sourceSelectContainer.classList.remove("active");
        DOM.sourceTrigger.setAttribute("aria-expanded", "false");
        
        DOM.targetSearch.value = "";
        filterLanguages(DOM.targetSearch, DOM.targetOptions);
        if (DOM.targetSelectContainer.classList.contains("active")) {
            DOM.targetSearch.focus();
        }
    });

    // Close select dropdowns when clicking outside
    document.addEventListener("click", () => {
        DOM.sourceSelectContainer.classList.remove("active");
        DOM.targetSelectContainer.classList.remove("active");
        DOM.sourceTrigger.setAttribute("aria-expanded", "false");
        DOM.targetTrigger.setAttribute("aria-expanded", "false");
    });

    // Prevent closing when clicking inside open dropdown containers
    DOM.sourceSelectContainer.querySelector(".select-dropdown").addEventListener("click", (e) => {
        e.stopPropagation();
    });
    DOM.targetSelectContainer.querySelector(".select-dropdown").addEventListener("click", (e) => {
        e.stopPropagation();
    });

    // Filtering inputs
    DOM.sourceSearch.addEventListener("input", () => {
        filterLanguages(DOM.sourceSearch, DOM.sourceOptions);
    });
    DOM.targetSearch.addEventListener("input", () => {
        filterLanguages(DOM.targetSearch, DOM.targetOptions);
    });

    // Source textarea live input listeners
    DOM.sourceText.addEventListener("input", () => {
        const text = DOM.sourceText.value;
        const charCount = text.length;
        DOM.charCurrent.textContent = charCount;
        
        // Show/hide close clear text cross button
        if (charCount > 0) {
            DOM.sourcePanel.classList.add("has-content");
        } else {
            DOM.sourcePanel.classList.remove("has-content");
            DOM.targetText.value = ""; // clear output if inputs empty
            stopSpeaking();
        }

        // Automatic Translation Debounce
        clearTimeout(state.translateDebounceTimer);
        if (text.trim() !== "") {
            state.translateDebounceTimer = setTimeout(() => {
                triggerTranslation();
            }, 800); // 800ms debounce
        }
    });

    // Clear Input
    DOM.clearInputBtn.addEventListener("click", () => {
        DOM.sourceText.value = "";
        DOM.targetText.value = "";
        DOM.charCurrent.textContent = 0;
        DOM.sourcePanel.classList.remove("has-content");
        stopSpeaking();
        DOM.sourceText.focus();
    });

    // Swapping languages
    DOM.swapBtn.addEventListener("click", () => {
        const originalSource = state.sourceLang;
        const originalTarget = state.targetLang;
        const originalText = DOM.sourceText.value;
        const originalTargetText = DOM.targetText.value;

        // Perform visual selection swaps
        selectLanguage("source", originalTarget);
        selectLanguage("target", originalSource);

        // Swap contents
        DOM.sourceText.value = originalTargetText;
        DOM.targetText.value = originalText;
        DOM.charCurrent.textContent = originalTargetText.length;
        
        if (DOM.sourceText.value.length > 0) {
            DOM.sourcePanel.classList.add("has-content");
            triggerTranslation();
        } else {
            DOM.sourcePanel.classList.remove("has-content");
        }
    });

    // Manual Translate Trigger Action Button
    DOM.manualTranslateBtn.addEventListener("click", () => {
        triggerTranslation(true); // force immediate translation
    });

    // Keyboard translation: Ctrl + Enter triggers translation immediately
    DOM.sourceText.addEventListener("keydown", (e) => {
        if (e.ctrlKey && e.key === "Enter") {
            e.preventDefault();
            triggerTranslation(true);
        }
    });

    // Copy Translation to Clipboard
    DOM.copyTargetBtn.addEventListener("click", () => {
        const text = DOM.targetText.value;
        if (!text || text === "Translation will appear here...") {
            showToast("Nothing to copy!", "error");
            return;
        }

        navigator.clipboard.writeText(text)
            .then(() => {
                showToast("Translation copied to clipboard!");
                // Visual bounce animation for copy button
                DOM.copyTargetBtn.classList.add("speaking");
                setTimeout(() => DOM.copyTargetBtn.classList.remove("speaking"), 600);
            })
            .catch(() => {
                showToast("Failed to copy text", "error");
            });
    });

    // Text-to-Speech (Source Playback)
    DOM.speakSourceBtn.addEventListener("click", () => {
        const text = DOM.sourceText.value.trim();
        if (!text) return;
        speakText(text, state.sourceLang, DOM.speakSourceBtn);
    });

    // Text-to-Speech (Target Playback)
    DOM.speakTargetBtn.addEventListener("click", () => {
        const text = DOM.targetText.value.trim();
        if (!text || text === "Translation will appear here...") return;
        speakText(text, state.targetLang, DOM.speakTargetBtn);
    });

    // Voice Typing (Speech-to-Text)
    DOM.voiceTypingBtn.addEventListener("click", () => {
        toggleVoiceTyping();
    });

    // Drawer History Side Drawer Toggle Actions
    DOM.historyToggle.addEventListener("click", () => {
        openHistoryDrawer();
    });

    DOM.closeHistoryBtn.addEventListener("click", () => {
        closeHistoryDrawer();
    });

    DOM.drawerOverlay.addEventListener("click", () => {
        closeHistoryDrawer();
    });

    DOM.clearAllHistoryBtn.addEventListener("click", () => {
        clearAllHistory();
    });

    // Theme Toggle action
    DOM.themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("polyglot-theme", nextTheme);
        
        // Update moon/sun icon
        const icon = DOM.themeToggle.querySelector("i");
        if (nextTheme === "light") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
        
        showToast(`Switched to ${nextTheme === "light" ? "Light" : "Dark"} Mode`);
    });
}

// --- TRANSLATION API SERVICE ---
async function triggerTranslation(isManual = false) {
    const text = DOM.sourceText.value.trim();
    if (!text) {
        DOM.targetText.value = "";
        return;
    }

    // Cancel active TTS speaking
    stopSpeaking();

    // Setup visual loaders
    DOM.skeletonLoader.classList.add("active");
    if (isManual) {
        DOM.manualTranslateBtn.classList.add("loading");
    }

    // Cancel preceding ongoing fetches to prevent collision/race
    if (state.abortController) {
        state.abortController.abort();
    }
    state.abortController = new AbortController();
    
    // Map full locale codes to MyMemory base language pairs (e.g. "en-GB" -> "en", "es-ES" -> "es")
    const srcBase = LANGUAGES[state.sourceLang].base;
    const tgtBase = LANGUAGES[state.targetLang].base;

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${srcBase}|${tgtBase}`;
        
        const response = await fetch(url, { signal: state.abortController.signal });
        
        if (!response.ok) {
            throw new Error(`API response status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.responseStatus === 200) {
            const translatedText = data.responseData.translatedText;
            DOM.targetText.value = translatedText;
            
            // Save to Local History asynchronously (debounced slightly to avoid cluttering history logs)
            saveTranslationToHistory(text, translatedText, state.sourceLang, state.targetLang);
        } else {
            // MyMemory custom rate limiting or matching error
            throw new Error(data.responseDetails || "API returned translation code mismatch error");
        }

    } catch (err) {
        if (err.name === "AbortError") {
            // Normal abort from overlapping typing requests
            return;
        }
        
        console.error("Translation error details:", err);
        DOM.targetText.value = "Translation error. Please check your internet connection or try again.";
        showToast("Error processing translation", "error");
    } finally {
        // Clear loaders
        DOM.skeletonLoader.classList.remove("active");
        DOM.manualTranslateBtn.classList.remove("loading");
    }
}

// --- VOICE TYPING: SPEECH TO TEXT ---
function setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        DOM.voiceTypingBtn.style.display = "none";
        console.warn("Speech Recognition API is not supported in this browser.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false; // stop listening when user pauses
    recognition.interimResults = false;
    
    recognition.onstart = () => {
        state.speechRecognitionActive = true;
        DOM.voiceTypingBtn.classList.add("listening");
        DOM.voiceTypingBtn.setAttribute("title", "Listening... Click to stop");
        showToast("Speech Recognition started. Speak now!");
    };

    recognition.onerror = (e) => {
        console.error("Speech Recognition Error: ", e);
        if (e.error !== "no-speech") {
            showToast("Speech recognition error: " + e.error, "error");
        }
        stopVoiceTyping();
    };

    recognition.onend = () => {
        stopVoiceTyping();
    };

    recognition.onresult = (e) => {
        const transcriptText = e.results[0][0].transcript;
        if (transcriptText) {
            const separator = DOM.sourceText.value.trim() === "" ? "" : " ";
            DOM.sourceText.value += separator + transcriptText;
            DOM.charCurrent.textContent = DOM.sourceText.value.length;
            DOM.sourcePanel.classList.add("has-content");
            
            // Trigger auto translation
            triggerTranslation();
        }
    };

    state.recognitionInstance = recognition;
}

function toggleVoiceTyping() {
    if (!state.recognitionInstance) {
        showToast("Voice typing is not supported on this browser version.", "error");
        return;
    }

    if (state.speechRecognitionActive) {
        stopVoiceTyping();
    } else {
        // Set speech language mapping dynamically
        state.recognitionInstance.lang = state.sourceLang;
        try {
            state.recognitionInstance.start();
        } catch (e) {
            console.error("Failed to start speech recognition:", e);
        }
    }
}

function stopVoiceTyping() {
    if (state.recognitionInstance && state.speechRecognitionActive) {
        state.recognitionInstance.stop();
    }
    state.speechRecognitionActive = false;
    DOM.voiceTypingBtn.classList.remove("listening");
    DOM.voiceTypingBtn.setAttribute("title", "Voice Typing (Speech-to-Text)");
}

// --- TTS: TEXT TO SPEECH ---
function speakText(text, langCode, buttonElement) {
    if (!('speechSynthesis' in window)) {
        showToast("Speech output not supported in this browser.", "error");
        return;
    }

    // Toggle off if clicking speaking button again
    if (buttonElement.classList.contains("speaking")) {
        stopSpeaking();
        return;
    }

    // Cancel ongoing syntheses
    stopSpeaking();

    // Standard Speech Synthesis Setup
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;

    // Fetch dynamic voices and find target match
    const voices = window.speechSynthesis.getVoices();
    
    // Strict match, then fallback partial match
    let selectedVoice = voices.find(voice => voice.lang.replace('_', '-') === langCode);
    if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.lang.toLowerCase().startsWith(langCode.substring(0, 2)));
    }
    
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    // Speed Rate configurations
    const rateValue = parseFloat(DOM.ttsSpeed.value) || 1.0;
    utterance.rate = rateValue;

    // Track active speaking state visually
    utterance.onstart = () => {
        buttonElement.classList.add("speaking");
        state.activeSpeechUtterance = utterance;
    };

    utterance.onend = () => {
        buttonElement.classList.remove("speaking");
        state.activeSpeechUtterance = null;
    };

    utterance.onerror = (e) => {
        console.error("TTS synthesis error:", e);
        buttonElement.classList.remove("speaking");
        state.activeSpeechUtterance = null;
    };

    window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    
    DOM.speakSourceBtn.classList.remove("speaking");
    DOM.speakTargetBtn.classList.remove("speaking");
    state.activeSpeechUtterance = null;
}

// --- LOCAL STORAGE HISTORY MANAGER ---
function initHistory() {
    try {
        const storedHistory = localStorage.getItem("polyglot-history");
        if (storedHistory) {
            state.history = JSON.parse(storedHistory);
        } else {
            state.history = [];
        }
        renderHistoryList();
    } catch (e) {
        console.error("Failed to load translation logs: ", e);
        state.history = [];
    }
}

function saveTranslationToHistory(source, translation, srcLang, tgtLang) {
    if (!source || !translation) return;

    // Normalize comparison strings to prevent duplicate stacking
    const isDuplicate = state.history.some(
        item => item.source.trim().toLowerCase() === source.trim().toLowerCase() && 
                item.srcLang === srcLang && 
                item.tgtLang === tgtLang
    );

    if (isDuplicate) return;

    const historyRecord = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        source,
        translation,
        srcLang,
        tgtLang,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Insert at front and slice up to max size (20 logs)
    state.history.unshift(historyRecord);
    state.history = state.history.slice(0, 20);

    localStorage.setItem("polyglot-history", JSON.stringify(state.history));
    renderHistoryList();
}

function deleteHistoryRecord(e, id) {
    e.stopPropagation(); // prevent loading item upon click
    state.history = state.history.filter(item => item.id !== id);
    localStorage.setItem("polyglot-history", JSON.stringify(state.history));
    renderHistoryList();
    showToast("History entry deleted");
}

function clearAllHistory() {
    state.history = [];
    localStorage.removeItem("polyglot-history");
    renderHistoryList();
    showToast("All translation history cleared!");
}

function renderHistoryList() {
    DOM.historyList.innerHTML = "";
    
    if (state.history.length === 0) {
        DOM.historyList.innerHTML = `
            <div class="empty-history">
                <i class="fa-solid fa-folder-open empty-icon"></i>
                <p>No recent translations found</p>
                <span>Your recent work will be automatically saved here.</span>
            </div>
        `;
        DOM.clearAllHistoryBtn.style.display = "none";
        return;
    }

    DOM.clearAllHistoryBtn.style.display = "inline-flex";

    state.history.forEach(item => {
        const itemCard = document.createElement("div");
        itemCard.className = "history-item";
        
        const srcName = LANGUAGES[item.srcLang] ? LANGUAGES[item.srcLang].name : item.srcLang;
        const tgtName = LANGUAGES[item.tgtLang] ? LANGUAGES[item.tgtLang].name : item.tgtLang;

        itemCard.innerHTML = `
            <div class="history-item-header">
                <div class="history-item-langs">
                    <span>${srcName}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                    <span>${tgtName}</span>
                </div>
                <span class="history-time">${item.timestamp}</span>
            </div>
            <p class="history-text-preview">${escapeHTML(item.source)}</p>
            <p class="history-translation-preview">${escapeHTML(item.translation)}</p>
            <button class="item-delete-btn" aria-label="Delete history card">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        // Click to load history record
        itemCard.addEventListener("click", () => {
            loadHistoryRecord(item);
        });

        // Click to delete record
        const delBtn = itemCard.querySelector(".item-delete-btn");
        delBtn.addEventListener("click", (e) => {
            deleteHistoryRecord(e, item.id);
        });

        DOM.historyList.appendChild(itemCard);
    });
}

function loadHistoryRecord(item) {
    if (LANGUAGES[item.srcLang] && LANGUAGES[item.tgtLang]) {
        // Change Selectors languages
        selectLanguage("source", item.srcLang);
        selectLanguage("target", item.tgtLang);
        
        // Populate inputs
        DOM.sourceText.value = item.source;
        DOM.targetText.value = item.translation;
        DOM.charCurrent.textContent = item.source.length;
        DOM.sourcePanel.classList.add("has-content");
        
        closeHistoryDrawer();
        showToast("Translation loaded from history");
    }
}

// Escapes special characters for safe browser rendering
function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// --- DRAWER CONTROLS ---
function openHistoryDrawer() {
    DOM.historyDrawer.classList.add("active");
    DOM.historyDrawer.setAttribute("aria-hidden", "false");
    DOM.drawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // disable background scrolls
}

function closeHistoryDrawer() {
    DOM.historyDrawer.classList.remove("active");
    DOM.historyDrawer.setAttribute("aria-hidden", "true");
    DOM.drawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

// --- THEME ENGINE ---
function initTheme() {
    const savedTheme = localStorage.getItem("polyglot-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    // Default to dark unless explicit saved preference is light
    const activeTheme = savedTheme || (systemPrefersDark ? "dark" : "dark"); 
    
    document.documentElement.setAttribute("data-theme", activeTheme);
    
    const icon = DOM.themeToggle.querySelector("i");
    if (activeTheme === "light") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

// --- DYNAMIC TOAST ALERTS ---
function showToast(message, type = "success") {
    DOM.toast.className = `toast-notification ${type === "error" ? "error" : ""}`;
    DOM.toast.querySelector(".toast-message").textContent = message;
    
    const icon = DOM.toast.querySelector("i");
    if (type === "error") {
        icon.className = "fa-solid fa-circle-exclamation toast-icon";
    } else {
        icon.className = "fa-solid fa-circle-check toast-icon";
    }

    DOM.toast.classList.add("active");
    
    // Auto timeout dismiss
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
        DOM.toast.classList.remove("active");
    }, 3000); // 3 seconds
}
