
const CONFIG = {
    DEFAULT_API_KEY: '',
    WS_URL: 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent',
    PRIMARY_LIVE_MODEL: 'models/gemini-live-1',
    FALLBACK_LIVE_MODELS: [
        'models/gemini-4-live',
        'models/gemini-3.8-live',
        'models/gemini-3.1-flash-live-preview'
    ]
};

const STANDARD_VOICES = [
    { name: 'Aoede', fr: 'Aéré et clair', tr: 'Ferah ve net' },
    { name: 'Charon', fr: 'Posé et informatif', tr: 'Sakin ve bilgilendirici' },
    { name: 'Kore', fr: 'Ferme et doux', tr: 'Net ve yumuşak' },
    { name: 'Puck', fr: 'Enjoué et vif', tr: 'Neşeli ve canlı' },
    { name: 'Fenrir', fr: 'Expressif et grave', tr: 'İfadeli ve tok' },
    { name: 'Zephyr', fr: 'Lumineux et léger', tr: 'Parlak ve akıcı' },
    { name: 'Leda', fr: 'Juvénile et naturel', tr: 'Genç ve doğal' },
    { name: 'Orus', fr: 'Assuré et posé', tr: 'Kendinden emin' },
    { name: 'Callirrhoe', fr: 'Décontracté et fluide', tr: 'Rahat ve akıcı' },
    { name: 'Autonoe', fr: 'Clair et dynamique', tr: 'Canlı ve berrak' },
    { name: 'Enceladus', fr: 'Doux et posé', tr: 'Yumuşak ve dingin' },
    { name: 'Iapetus', fr: 'Chaleureux et stable', tr: 'Sıcak ve dengeli' },
    { name: 'Umbriel', fr: 'Aisé et naturel', tr: 'Doğal ve rahat' },
    { name: 'Algieba', fr: 'Velouté et articulé', tr: 'Akıcı ve net' },
    { name: 'Despina', fr: 'Doux et accueillant', tr: 'Samimi ve yumuşak' },
    { name: 'Erinome', fr: 'Net et précis', tr: 'Açık ve keskin' },
    { name: 'Algenib', fr: 'Grave et expressif', tr: 'Derin ve vurgulu' },
    { name: 'Rasalgethi', fr: 'Structuré et clair', tr: 'Düzenli ve net' },
    { name: 'Laomedeia', fr: 'Dynamique et souriant', tr: 'Enerjik ve güleç' },
    { name: 'Achernar', fr: 'Doux et attentif', tr: 'Nazik ve dikkatli' },
    { name: 'Alnilam', fr: 'Direct et posé', tr: 'Doğrudan ve ölçülü' },
    { name: 'Schedar', fr: 'Équilibré et neutre', tr: 'Dengeli ve nötr' },
    { name: 'Gacrux', fr: 'Mûr et chaleureux', tr: 'Olgun ve sıcak' },
    { name: 'Pulcherrima', fr: 'Expressif et mélodieux', tr: 'Melodik ve canlı' },
    { name: 'Achird', fr: 'Bienveillant et clair', tr: 'Dostane ve açık' },
    { name: 'Zubenelgenubi', fr: 'Détendu et conversationnel', tr: 'Doğal sohbet tonu' },
    { name: 'Vindemiatrix', fr: 'Calme et articulé', tr: 'Sakin ve tane tane' },
    { name: 'Sadachbia', fr: 'Vif et engageant', tr: 'Hareketli ve ilgili' },
    { name: 'Sadaltager', fr: 'Savant et posé', tr: 'Ölçülü ve açıklayıcı' },
    { name: 'Sulafat', fr: 'Chaleureux et fluide', tr: 'Sıcak ve akıcı' }
];

const ROLEPLAY_SCENARIOS = [
    {
        id: 'cafe',
        frLabel: 'Au café / restaurant (Serveur)',
        trLabel: 'Kafe / Restoranda (Garson ile)',
        rolePrompt: 'Tu es serveur ou serveuse dans un café parisien accueillant. Accueille le client, prends sa commande, propose une suggestion du jour et gère les petits imprévus avec bienveillance.'
    },
    {
        id: 'interview',
        frLabel: "Entretien d'embauche (Recruteur)",
        trLabel: 'İş Görüşmesinde (İşe Alım Uzmanı)',
        rolePrompt: "Tu es recruteur ou recruteuse dans une entreprise francophone. Mène un entretien bienveillant : demande au candidat de se présenter, de parler de son parcours, de ses motivations et de ses projets futurs."
    },
    {
        id: 'neighbor',
        frLabel: 'Entre voisins (Vie quotidienne)',
        trLabel: 'Komşu ile Günlük Sohbet',
        rolePrompt: "Tu es le voisin ou la voisine chaleureux(se) de l'apprenant dans un immeuble francophone. Discutez du quartier, de la météo, des projets du week-end ou d'un petit service à rendre."
    },
    {
        id: 'doctor',
        frLabel: 'À la pharmacie / chez le médecin',
        trLabel: 'Eczane veya Doktorda',
        rolePrompt: 'Tu es pharmacien(ne) ou médecin généraliste attentif(ve). Pose des questions sur les symptômes, depuis quand ils durent et donne des conseils clairs.'
    },
    {
        id: 'shop',
        frLabel: 'Dans un magasin / boulangerie',
        trLabel: 'Mağaza veya Fırında Alışveriş',
        rolePrompt: "Tu es commerçant(e) dans une boutique ou boulangerie de quartier. Aide l'apprenant à choisir, précise les prix, les quantités et échange quelques mots cordiaux."
    }
];

const dom = {
    apiKey: document.getElementById('api-key'),
    toggleApiKey: document.getElementById('toggle-api-key'),
    levelSelect: document.getElementById('level-select'),
    labelVoice: document.getElementById('label-voice'),
    voiceSelect: document.getElementById('voice-select'),
    labelMode: document.getElementById('label-mode'),
    modeSelect: document.getElementById('mode-select'),
    modeHint: document.getElementById('mode-hint'),
    scenarioGroup: document.getElementById('scenario-group'),
    labelScenario: document.getElementById('label-scenario'),
    scenarioSelect: document.getElementById('scenario-select'),
    connectionBadge: document.getElementById('connection-badge'),
    badgeText: document.getElementById('badge-text'),
    btnTalk: document.getElementById('btn-talk'),
    btnTalkText: document.getElementById('btn-talk-text'),
    btnMute: document.getElementById('btn-mute'),
    btnClear: document.getElementById('btn-clear'),
    statusText: document.getElementById('status-text'),
    chatLog: document.getElementById('chat-log'),
    userCanvas: document.getElementById('user-canvas'),
    teacherCanvas: document.getElementById('teacher-canvas'),
    userMicIndicator: document.getElementById('user-mic-indicator'),
    teacherSpeechIndicator: document.getElementById('teacher-speech-indicator'),
    scrollBadge: document.getElementById('scroll-badge')
};

/**
 * Retourne la clé API Google AI Studio nettoyée saisie par l'utilisateur.
 * @returns {string} La clé API.
 */
function getApiKey() {
    return dom.apiKey.value.trim();
}

let state = {
    connected: false,
    muted: false,
    autoScroll: true,
    ws: null,
    currentLiveModel: CONFIG.PRIMARY_LIVE_MODEL,
    currentLiveModelIndex: 0,
    userInitiatedDisconnect: false,
    sessionResumptionHandle: null,
    resumeAttempts: 0,
    isAutoResuming: false,
    compatMode: false,
    goAwayReceived: false,

    // Audio Contexts
    captureContext: null,
    playbackContext: null,
    
    // Audio Nodes
    micStream: null,
    recorderNode: null,
    userAnalyser: null,
    teacherAnalyser: null,
    
    // Audio Playback Queue
    nextPlayTime: 0,
    activeSources: [],
    
    // Transcription turn aggregation state
    currentSpeaker: null, // 'user' or 'teacher'
    currentBubbleElement: null,
    currentSegmentText: "",
    previousSegmentsText: "",
    
    // Audio Input Accumulator
    audioAccumulator: []
};

/**
 * Indique si le niveau CECRL sélectionné bénéficie d'un accompagnement bilingue en turc.
 * @param {string} level - Le niveau CECRL.
 * @returns {boolean} Vrai pour A1 et A2.
 */
function isTurkishLevel(level) {
    return level === 'A1' || level === 'A2';
}

/**
 * Retourne les libellés d'interface localisés selon le niveau CECRL (turc pour A1/A2, français pour B1+).
 * @param {string} level - Le niveau CECRL sélectionné.
 * @returns {Object} Dictionnaire des libellés et descriptions UI.
 */
function getUiStrings(level) {
    if (isTurkishLevel(level)) {
        return {
            voiceLabel: 'Öğretmen Sesi (Voix)',
            modeLabel: 'Pratik Modu (Mode de pratique)',
            modes: {
                pronunciation: 'Telaffuz Koçu (Prononciation)',
                monologue: 'Uzun Konuşma / Monolog (DELF)',
                roleplay: 'Günlük Rol Yapma (Jeu de rôle)'
            },
            modeHints: {
                pronunciation: 'Sokratik telaffuz koçluğu ve cümle içi ses egzersizleri.',
                monologue: '1-3 dakika kesintisiz konuşun; öğretmen sözünüzü kesmeden dinler ve takip soruları sorar.',
                roleplay: 'Seçilen günlük senaryoda öğretmenle karşılıklı doğal Fransızca konuşma pratiği.'
            },
            scenarioLabel: 'Rol Yapma Senaryosu',
            resumingStatus: 'Bağlantı kesintisiz sürdürülüyor...'
        };
    }

    return {
        voiceLabel: 'Voix du Professeur',
        modeLabel: 'Mode de Pratique',
        modes: {
            pronunciation: 'Coach de Prononciation',
            monologue: 'Discours Long / Monologue (DELF)',
            roleplay: 'Jeu de Rôle (Scénario)'
        },
        modeHints: {
            pronunciation: 'Coaching socratique ciblé sur les phonèmes et la correction active.',
            monologue: 'Parlez 1 à 3 minutes en continu sans interruption, avec questions de relance.',
            roleplay: 'Mise en situation réelle avec un interlocuteur jouant un rôle du quotidien.'
        },
        scenarioLabel: 'Scénario de Jeu de Rôle',
        resumingStatus: 'Reprise transparente de la session...'
    };
}

/**
 * Remplit un élément <select> avec les 30 voix standard en conservant la sélection courante.
 * @param {HTMLSelectElement} selectEl - Le sélecteur cible.
 * @param {boolean} useTurkish - Indique si la description doit être en turc.
 * @param {string} fallbackValue - Valeur de repli si aucune sélection valide n'existe.
 */
function populateVoiceSelect(selectEl, useTurkish, fallbackValue) {
    const previousValue = selectEl.value || fallbackValue;
    selectEl.innerHTML = '';

    STANDARD_VOICES.forEach(voice => {
        const option = document.createElement('option');
        option.value = voice.name;
        option.textContent = `${voice.name} (${useTurkish ? voice.tr : voice.fr})`;
        selectEl.appendChild(option);
    });

    const isValid = STANDARD_VOICES.some(v => v.name === previousValue);
    selectEl.value = isValid ? previousValue : fallbackValue;
}

/**
 * Met à jour tous les libellés, options de modes, scénarios et voix selon le niveau CECRL.
 * @param {string} level - Le niveau CECRL sélectionné.
 */
function applyLocalizedUI(level) {
    const strings = getUiStrings(level);
    const useTurkish = isTurkishLevel(level);

    dom.labelVoice.textContent = strings.voiceLabel;
    dom.labelMode.textContent = strings.modeLabel;

    Array.from(dom.modeSelect.options).forEach(opt => {
        if (strings.modes[opt.value]) {
            opt.textContent = strings.modes[opt.value];
        }
    });

    const currentMode = dom.modeSelect.value || 'pronunciation';
    dom.modeHint.textContent = strings.modeHints[currentMode] || '';

    dom.labelScenario.textContent = strings.scenarioLabel;
    const prevScenario = dom.scenarioSelect.value || 'cafe';
    dom.scenarioSelect.innerHTML = '';
    ROLEPLAY_SCENARIOS.forEach(sc => {
        const opt = document.createElement('option');
        opt.value = sc.id;
        opt.textContent = useTurkish ? sc.trLabel : sc.frLabel;
        dom.scenarioSelect.appendChild(opt);
    });
    dom.scenarioSelect.value = ROLEPLAY_SCENARIOS.some(s => s.id === prevScenario) ? prevScenario : 'cafe';
    dom.scenarioGroup.classList.toggle('hidden', currentMode !== 'roleplay');

    populateVoiceSelect(dom.voiceSelect, useTurkish, 'Aoede');
}

/**
 * Active ou désactive les contrôles de session pendant une connexion en cours.
 * @param {boolean} locked - Vrai pour verrouiller les paramètres de session.
 */
function setSessionControlsLocked(locked) {
    dom.levelSelect.disabled = locked;
    dom.voiceSelect.disabled = locked;
    dom.modeSelect.disabled = locked;
    dom.scenarioSelect.disabled = locked;
}

// Initialize Application
window.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    applyLocalizedUI(dom.levelSelect.value);
    setupEventListeners();
    setupVisualizers();
    
    // Load pedagogical guide for default/loaded level
    const level = dom.levelSelect.value;
    loadPedagogicalGuide(level);
});

// Load Settings from LocalStorage
function loadSettings() {
    // API key should not be loaded from local storage for security (starts blank)
    dom.apiKey.value = '';
    
    if (localStorage.getItem('elan_level')) {
        dom.levelSelect.value = localStorage.getItem('elan_level');
    }
    applyLocalizedUI(dom.levelSelect.value);

    if (localStorage.getItem('elan_voice') && STANDARD_VOICES.some(v => v.name === localStorage.getItem('elan_voice'))) {
        dom.voiceSelect.value = localStorage.getItem('elan_voice');
    }
    if (localStorage.getItem('elan_mode')) {
        dom.modeSelect.value = localStorage.getItem('elan_mode');
    }
    if (localStorage.getItem('elan_scenario') && ROLEPLAY_SCENARIOS.some(s => s.id === localStorage.getItem('elan_scenario'))) {
        dom.scenarioSelect.value = localStorage.getItem('elan_scenario');
    }
}

// Save Settings to LocalStorage
function saveSettings() {
    // API key and model not saved
    localStorage.setItem('elan_level', dom.levelSelect.value);
    localStorage.setItem('elan_voice', dom.voiceSelect.value);
    localStorage.setItem('elan_mode', dom.modeSelect.value);
    localStorage.setItem('elan_scenario', dom.scenarioSelect.value);
}

// Event Listeners setup
function setupEventListeners() {
    // Hide/Show API key
    dom.toggleApiKey.addEventListener('click', () => {
        if (dom.apiKey.type === 'password') {
            dom.apiKey.type = 'text';
            dom.toggleApiKey.textContent = '🔒';
        } else {
            dom.apiKey.type = 'password';
            dom.toggleApiKey.textContent = '👁️';
        }
    });

    // Save configuration settings dynamically
    dom.levelSelect.addEventListener('change', () => {
        const level = dom.levelSelect.value;
        applyLocalizedUI(level);
        saveSettings();
        loadPedagogicalGuide(level);
    });
    dom.voiceSelect.addEventListener('change', saveSettings);
    dom.modeSelect.addEventListener('change', () => {
        applyLocalizedUI(dom.levelSelect.value);
        saveSettings();
    });
    dom.scenarioSelect.addEventListener('change', saveSettings);
    
    // API Key input debounce to trigger custom guide loading
    let apiInputTimeout;
    dom.apiKey.addEventListener('input', () => {
        clearTimeout(apiInputTimeout);
        apiInputTimeout = setTimeout(() => {
            const level = dom.levelSelect.value;
            loadPedagogicalGuide(level);
        }, 1000);
    });
    
    // Modal buttons events
    document.getElementById('btn-close-modal').addEventListener('click', closeEvaluationModal);
    document.getElementById('btn-close-modal-footer').addEventListener('click', closeEvaluationModal);
    
    // Tabs events
    document.getElementById('tab-report').addEventListener('click', () => switchTab('report'));
    document.getElementById('tab-transcript').addEventListener('click', () => switchTab('transcript'));

    // Mute microphone toggle
    dom.btnMute.addEventListener('click', () => {
        state.muted = !state.muted;
        if (state.muted) {
            dom.btnMute.innerHTML = '<span class="btn-icon">🎙️</span>';
            dom.btnMute.title = "Activer le micro";
            dom.statusText.textContent = "Microphone coupé.";
            dom.userMicIndicator.classList.remove('recording');
        } else {
            dom.btnMute.innerHTML = '<span class="btn-icon">🔇</span>';
            dom.btnMute.title = "Couper le micro";
            dom.statusText.textContent = "Microphone actif.";
            if (state.connected) {
                dom.userMicIndicator.classList.add('recording');
            }
        }
    });

    // Clear transcript history
    dom.btnClear.addEventListener('click', () => {
        if (confirm("Voulez-vous effacer l'historique de la transcription ?")) {
            // Keep welcome msg but clear everything else
            const welcome = dom.chatLog.querySelector('.welcome-msg');
            dom.chatLog.innerHTML = '';
            if (welcome) dom.chatLog.appendChild(welcome);
            state.currentSpeaker = null;
            state.currentBubbleElement = null;
            state.currentSegmentText = "";
            state.previousSegmentsText = "";
        }
    });

    // Toggle Scroll Lock
    dom.scrollBadge.addEventListener('click', () => {
        state.autoScroll = !state.autoScroll;
        if (state.autoScroll) {
            dom.scrollBadge.textContent = "Défilement auto";
            dom.scrollBadge.classList.remove('paused');
            scrollTranscriptToBottom();
        } else {
            dom.scrollBadge.textContent = "Défilement figé";
            dom.scrollBadge.classList.add('paused');
        }
    });

    // Main Connect/Talk Action Button
    dom.btnTalk.addEventListener('click', () => {
        if (state.connected) {
            disconnectSession();
            triggerEvaluationReport();
        } else {
            connectSession();
        }
    });


    // Handle responsive layout resizing for canvases
    window.addEventListener('resize', resizeCanvases);
    setTimeout(resizeCanvases, 100);
}

// Adjust Canvas sizing for high resolution displays
function resizeCanvases() {
    [dom.userCanvas, dom.teacherCanvas].forEach(canvas => {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = 120; // fixed box height
    });
}

// ----------------------------------------------------
// WEBSOCKET & AUDIO ENGINE
// ----------------------------------------------------

/**
 * Établit la session audio et WebSocket avec Gemini Live.
 * Implémente un basculement automatique vers les modèles de secours et une reprise de session transparente.
 * @param {number} [modelIndex=0] - L'index du modèle dans la liste de résilience.
 * @param {Object} [options={}] - Options de connexion (`compatMode`, `isResume`).
 */
async function connectSession(modelIndex = 0, options = {}) {
    const key = getApiKey();
    if (!key) {
        alert("Veuillez saisir votre clé API Google AI Studio.");
        dom.apiKey.focus();
        return;
    }

    const compatMode = Boolean(options.compatMode);
    const isResume = Boolean(options.isResume);
    const availableModels = [CONFIG.PRIMARY_LIVE_MODEL, ...CONFIG.FALLBACK_LIVE_MODELS];
    const targetModel = availableModels[modelIndex] || CONFIG.PRIMARY_LIVE_MODEL;

    state.currentLiveModel = targetModel;
    state.currentLiveModelIndex = modelIndex;
    state.compatMode = compatMode;
    state.userInitiatedDisconnect = false;

    if (!isResume && modelIndex === 0 && !compatMode) {
        state.sessionResumptionHandle = null;
        state.resumeAttempts = 0;
        state.goAwayReceived = false;
    }

    updateConnectionBadge('connecting', isResume ? 'Reprise...' : 'Connexion...');
    dom.btnTalk.disabled = true;
    setSessionControlsLocked(true);

    try {
        dom.statusText.textContent = "1/3 : Activation des flux audio...";
        await initAudioContexts();
        
        if (!state.micStream || !state.micStream.active) {
            dom.statusText.textContent = "2/3 : Autorisation du microphone...";
            state.micStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                    channelCount: 1
                }
            });
        }

        const modelLabel = targetModel.replace('models/', '');
        dom.statusText.textContent = `3/3 : Connexion au modèle ${modelLabel}...`;
        const wsUrl = `${CONFIG.WS_URL}?key=${key}`;
        
        if (state.ws) {
            try {
                state.ws.onclose = null;
                state.ws.close();
            } catch (_) {}
            state.ws = null;
        }

        state.ws = new WebSocket(wsUrl);
        
        state.ws.onopen = () => {
            dom.statusText.textContent = `Initialisation du cours (${modelLabel})...`;
            sendSetupMessage(targetModel, compatMode);
        };
        
        state.ws.onclose = (event) => {
            if (state.userInitiatedDisconnect) {
                dom.statusText.textContent = `Session terminée (Code: ${event.code}).`;
                cleanupSession();
                return;
            }

            if (state.isAutoResuming) {
                return;
            }

            if ((state.connected || state.goAwayReceived) && state.sessionResumptionHandle && state.resumeAttempts < 3) {
                reconnectWithResumption();
                return;
            }

            if (!state.connected && event.code === 1007 && !state.compatMode) {
                setTimeout(() => {
                    connectSession(modelIndex, { compatMode: true, isResume });
                }, 400);
                return;
            }

            if (!state.connected && modelIndex + 1 < availableModels.length) {
                const nextModel = availableModels[modelIndex + 1];
                const nextLabel = nextModel.replace('models/', '');
                const warningMsg = `⚠️ Le modèle ${modelLabel} n'a pas pu être initialisé (Code: ${event.code}). Basculement automatique vers ${nextLabel}...`;
                appendSystemMessage(warningMsg);
                dom.statusText.textContent = `Basculement vers ${nextLabel}...`;
                
                setTimeout(() => {
                    connectSession(modelIndex + 1, { compatMode: false, isResume: false });
                }, 600);
                return;
            }

            dom.statusText.textContent = `Connexion fermée (Code: ${event.code}).`;
            if (event.code === 1006 || event.code === 1007 || event.code === 1008 || event.code === 1011) {
                appendSystemMessage(`Échec de la connexion (Code: ${event.code}). Raison: ${event.reason || 'non spécifiée'}. Cela peut provenir d'une clé API invalide, de restrictions réseau régionales, ou de l'inaccessibilité du modèle ${modelLabel}.`);
            }
            cleanupSession();
        };
        
        state.ws.onerror = () => {
            dom.statusText.textContent = "Erreur réseau de connexion.";
        };
        
        state.ws.onmessage = handleWebSocketMessage;

    } catch (err) {
        alert("Impossible d'accéder au microphone ou d'initier la connexion. Détails : " + err.message);
        dom.statusText.textContent = "Échec de l'accès au microphone ou de la connexion.";
        cleanupSession();
    }
}

/**
 * Reconnecte automatiquement le WebSocket en utilisant le jeton de reprise de session actif.
 */
function reconnectWithResumption() {
    state.resumeAttempts += 1;
    state.isAutoResuming = true;
    state.connected = false;
    stopPlayback();

    const strings = getUiStrings(dom.levelSelect.value);
    dom.statusText.textContent = strings.resumingStatus;
    updateConnectionBadge('connecting', 'Reprise...');

    if (state.ws) {
        try {
            state.ws.onclose = null;
            state.ws.close();
        } catch (_) {}
        state.ws = null;
    }

    setTimeout(() => {
        connectSession(state.currentLiveModelIndex, {
            compatMode: state.compatMode,
            isResume: true
        });
    }, 400);
}

/**
 * Interrompt manuellement la session active initiée par l'utilisateur.
 */
function disconnectSession() {
    state.userInitiatedDisconnect = true;
    cleanupSession();
}

function cleanupSession() {
    state.connected = false;
    state.isAutoResuming = false;
    state.goAwayReceived = false;
    state.sessionResumptionHandle = null;
    state.resumeAttempts = 0;
    
    // Close WebSocket
    if (state.ws) {
        if (state.ws.readyState === WebSocket.OPEN) {
            state.ws.close();
        }
        state.ws = null;
    }
    
    // Stop recording nodes
    if (state.recorderNode) {
        state.recorderNode.disconnect();
        state.recorderNode = null;
    }
    
    if (state.micStream) {
        state.micStream.getTracks().forEach(track => track.stop());
        state.micStream = null;
    }
    
    // Stop active audio playbacks
    stopPlayback();
    
    // Reset state & UI
    state.audioAccumulator = [];
    state.currentSpeaker = null;
    state.currentBubbleElement = null;
    state.currentSegmentText = "";
    state.previousSegmentsText = "";
    
    setSessionControlsLocked(false);
    dom.btnTalk.disabled = false;
    dom.btnTalk.classList.remove('active');
    dom.btnTalkText.textContent = "Démarrer le cours";
    dom.btnMute.disabled = true;
    dom.userMicIndicator.classList.remove('recording');
    dom.teacherSpeechIndicator.classList.remove('speaking');
    
    updateConnectionBadge('disconnected', 'Déconnecté');
    dom.statusText.textContent = "Session terminée. Cliquez sur Démarrer le cours pour reprendre.";
}

// Initialize the 16kHz capture and 24kHz playback contexts
async function initAudioContexts() {
    if (!state.captureContext) {
        state.captureContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    }
    if (!state.playbackContext) {
        state.playbackContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
    }
    
    // Resume contexts if they are suspended (browser autoplay policy)
    if (state.captureContext.state === 'suspended') {
        await state.captureContext.resume();
    }
    if (state.playbackContext.state === 'suspended') {
        await state.playbackContext.resume();
    }
}

/**
 * Construit les directives d'adaptation pédagogique selon le niveau CECRL (A1 à C2).
 * Calibre strictement le débit vocal, la complexité syntaxique et le registre lexical.
 * @param {string} level - Le niveau CECRL sélectionné.
 * @returns {string} Directives d'adaptation pédagogique et vocale.
 */
function getLevelPedagogicalProfile(level) {
    switch (level) {
        case 'A1':
            return `CADRE D'ADAPTATION STRICT POUR LE NIVEAU A1 (DÉBUTANT) :
- DÉBIT VOCAL (IMPÉRATIF) : Parle de façon EXTRÊMEMENT LENTE et découpée. Articule exagérément chaque phonème. Insère de longues pauses perceptibles (1 seconde) entre chaque mot ou groupe de mots. Emploie une ponctuation aérée (virgules, points de suspension) pour forcer le synthétiseur vocal à ralentir.
- COMPLEXITÉ SYNTAXIQUE : Phrases ultra-courtes de 3 à 6 mots maximum. Utilise exclusivement la structure : Sujet + Verbe + Complément. Un seul verbe conjugué par énoncé. Zéro proposition subordonnée, aucun pronom relatif complexe.
- TEMPS DES VERBES : Présent de l'indicatif ou impératif immédiat.
- VOCABULAIRE & STRUCTURES : Uniquement des termes concrets du quotidien le plus immédiat. Aucune expression idiomatique ni métaphore.
- MODÈLE D'ÉLOCUTION : "Bonjour. ... Je suis ton professeur. ... Comment tu t'appelles ? ... Répète après moi : Bonjour."`;

        case 'A2':
            return `CADRE D'ADAPTATION STRICT POUR LE NIVEAU A2 (ÉLÉMENTAIRE) :
- DÉBIT VOCAL (IMPÉRATIF) : Parle à un rythme NETTEMENT RALENTI et très posé. Articulation soignée et claire, pauses bien marquées entre les propositions.
- COMPLEXITÉ SYNTAXIQUE : Phrases simples de 6 à 10 mots maximum. Deux propositions au maximum reliées par des connecteurs élémentaires ("et", "mais", "parce que"). Évite toute structure alambiquée.
- TEMPS DES VERBES : Présent, Futur proche ("je vais..."), Passé composé avec auxiliaires réguliers.
- VOCABULAIRE & STRUCTURES : Situations concrètes de la vie quotidienne (achats, météo, famille, loisirs). Expressions fixes simples.
- MODÈLE D'ÉLOCUTION : "Bonjour ! Comment vas-tu aujourd'hui ? Tu habites dans quelle ville ? Dis-moi une phrase simple."`;

        case 'B1':
            return `CADRE D'ADAPTATION STRICT POUR LE NIVEAU B1 (INTERMÉDIAIRE) :
- DÉBIT VOCAL : Débit MODÉRÉ et naturellement articulé. Vitesse de conversation accessible, sans précipitation, enchaînements et liaisons obligatoires bien prononcés.
- COMPLEXITÉ SYNTAXIQUE : Phrases de longueur moyenne avec propositions subordonnées courantes (cause, conséquence, but : "pour que", "donc", "comme").
- TEMPS DES VERBES : Alternance Passé composé / Imparfait pour raconter des événements, Futur simple, Conditionnel de politesse ("Je voudrais...", "Pourrais-tu...").
- VOCABULAIRE & STRUCTURES : Lexique étendu de la vie sociale et professionnelle, expressions d'opinion ("À mon avis", "Je pense que"). Formulations usuelles autorisées.
- MODÈLE D'ÉLOCUTION : "Bonjour ! Quel temps fait-il chez toi aujourd'hui ? Qu'as-tu prévu de faire pendant ton temps libre ?"`;

        case 'B2':
            return `CADRE D'ADAPTATION STRICT POUR LE NIVEAU B2 (INTERMÉDIAIRE SUPÉRIEUR) :
- DÉBIT VOCAL : Débit NATUREL, dynamique et fluide. Vitesse standard d'une conversation entre locuteurs francophones natifs, liaisons et élisions courantes.
- COMPLEXITÉ SYNTAXIQUE : Syntaxe élaborée et variée. Subordonnées relatives ("dont", "auquel"), structures de concession et d'opposition ("bien que", "pourtant", "tandis que").
- TEMPS DES VERBES : Subjonctif présent, Conditionnel passé, voix passive et constructions hypothétiques ("Si tu avais...").
- VOCABULAIRE & STRUCTURES : Vocabulaire riche, précis et nuancé (termes abstraits, concepts de société, débats). Registre standard soutenu.
- MODÈLE D'ÉLOCUTION : "Bonjour ! J'aimerais que nous abordions un sujet d'actualité. Que penses-tu de l'évolution des habitudes de travail ces dernières années ?"`;

        case 'C1':
        case 'C2':
            return `CADRE D'ADAPTATION STRICT POUR LE NIVEAU ${level} (AVANCÉ / MAÎTRISE) :
- DÉBIT VOCAL : Débit RAPIDE, spontané et authentique. Fluidité native totale avec toutes les subtilités rythmiques, intonations expressives et accents d'insistance.
- COMPLEXITÉ SYNTAXIQUE : Syntaxe hautement sophistiquée. Inversions stylistiques, participes présents, gérondifs, subjonctif passé, structures rhétoriques complexes.
- VOCABULAIRE & STRUCTURES : Registre soutenu, idiomes fins, expressions métaphoriques élaborées, précision lexicale académique et nuances stylistiques.
- MODÈLE D'ÉLOCUTION : "Bonjour ! C'est un réel plaisir de dialoguer avec vous. Dans quelle mesure estimez-vous que la musicalité d'une langue influe sur la force persuasive d'une argumentation ?"`;

        default:
            return `CADRE D'ADAPTATION STANDARD POUR LE NIVEAU ${level} :
- DÉBIT VOCAL : Posé, articulé et adapté aux capacités de l'apprenant au niveau ${level}.
- COMPLEXITÉ SYNTAXIQUE : Adaptée au niveau ${level}.`;
    }
}

/**
 * Calcule la configuration VAD (Voice Activity Detection) tolérante aux pauses selon le niveau et le mode.
 * @param {string} level - Le niveau CECRL.
 * @param {string} mode - Le mode de pratique (`pronunciation`, `monologue`, `roleplay`).
 * @returns {Object} Configuration `automaticActivityDetection`.
 */
function getAutomaticActivityDetectionConfig(level, mode) {
    let silenceDurationMs = 950;
    if (mode === 'monologue') {
        silenceDurationMs = 2000;
    } else if (isTurkishLevel(level)) {
        silenceDurationMs = 1500;
    } else if (level === 'B1' || level === 'B2') {
        silenceDurationMs = 1150;
    }

    const endOfSpeechSensitivity = (mode === 'monologue' || isTurkishLevel(level))
        ? 'END_SENSITIVITY_LOW'
        : 'END_SENSITIVITY_HIGH';

    return {
        disabled: false,
        startOfSpeechSensitivity: 'START_SENSITIVITY_HIGH',
        endOfSpeechSensitivity,
        prefixPaddingMs: 100,
        silenceDurationMs
    };
}

/**
 * Construit les instructions pédagogiques spécifiques au mode de pratique choisi.
 * @param {string} mode - Le mode de pratique (`pronunciation`, `monologue`, `roleplay`).
 * @param {string} scenarioId - L'identifiant du scénario de jeu de rôle.
 * @param {string} level - Le niveau CECRL.
 * @returns {string} Bloc d'instructions pour le prompt système.
 */
function getModeSystemInstructions(mode, scenarioId, level) {
    if (mode === 'monologue') {
        return `MODE ACTIF : DISCOURS LONG / MONOLOGUE (STYLE DELF) :
1. OBJECTIF CENTRAL : Faire parler l'apprenant en continu pendant 1 à 3 minutes sur un sujet ouvert adapté au niveau ${level} (loisirs, voyage, expérience marquante, choix de société, projet personnel).
2. TOLÉRANCE ABSOLUE AUX PAUSES : N'interromps JAMAIS l'apprenant pendant qu'il réfléchit à ses mots, à la conjugaison d'un verbe ou à un connecteur logique. Attends qu'il termine clairement son raisonnement avant de prendre la parole.
3. RELANCES ET APPROFONDISSEMENT : Une fois son monologue terminé, pose 1 ou 2 questions de relance ouvertes qui l'amènent à développer davantage, à enchaîner ses phrases avec des connecteurs ("parce que", "donc", "ensuite", "cependant", "bien que") et à utiliser des temps verbaux variés (passé composé, imparfait, futur, conditionnel selon le niveau ${level}).
4. BILAN ORAL STRUCTURÉ : Après ses réponses, donne un retour chaleureux et précis portant sur : (a) l'emploi des temps verbaux et la conjugaison, (b) la construction des phrases, et (c) 1 ou 2 points de prononciation essentiels sans casser son élan.
5. DÉMARRAGE : Salue brièvement l'apprenant, propose un sujet stimulant adapté au niveau ${level} (ou invite-le à choisir le sien) et laisse-lui la parole.`;
    }

    if (mode === 'roleplay') {
        const scenario = ROLEPLAY_SCENARIOS.find(s => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0];
        return `MODE ACTIF : JEU DE RÔLE EN IMMERSION (${scenario.frLabel}) :
1. PERSONNAGE : ${scenario.rolePrompt}
2. INTERACTION NATURELLE : Reste dans ton personnage du début à la fin, tout en gardant strictement le débit et la complexité du niveau ${level}. Encourage l'apprenant à formuler des phrases complètes et à varier les temps verbaux.
3. CORRECTION DOUCE EN CONTEXTE : N'interromps pas l'immersion pour de petites imperfections. Si une erreur de conjugaison ou de prononciation bloque le sens, reformule naturellement en tant que personnage ou donne un bref indice bienveillant avant de relancer le dialogue.
4. DÉMARRAGE : Entre immédiatement dans ton rôle par une première réplique naturelle et chaleureuse en français adaptée au niveau ${level}.`;
    }

    return `MODE ACTIF : COACH DE PRONONCIATION SOCRATIQUE :
MÉTHODOLOGIE SOCRATIQUE & ACTIONS CORRECTIVES :
Ne donne jamais la solution immédiatement. Si l'apprenant fait une erreur :
- Guide-le par des questions adaptées à son niveau ${level} pour qu'il réalise ce qu'il a dit : "Tu as dit 'Je va danser'. Quelle est la conjugaison correcte du verbe aller avec 'je' ?"
- Propose-lui de répéter la phrase corrigée à plusieurs reprises pour ancrer le bon geste ou la bonne forme.
- Fais-lui comparer deux mots si l'erreur est phonétique (paires minimales).

DÉROULEMENT REQUIS (LA PROGRESSION) :

PHASE 1 : LE DIAGNOSTIC (Phase Conversationnelle Initialisée par Toi)
1. Engage une courte conversation naturelle calibrée strictement sur le débit et le vocabulaire du niveau ${level}.
2. Écoute activement sans interrompre pour détecter ce que l'apprenant produit réellement. Note ses erreurs effectives (grammaticales et de prononciation) ainsi que les pièges typiques des turcophones s'ils se présentent :
   - Dévoisement des consonnes finales (ex: "robe" prononcé /rɔp/, "rose" prononcé /rɔs/).
   - Difficultés avec les voyelles nasales (/ɛ̃/, /ɑ̃/, /ɔ̃/) souvent suivies d'un son /n/ ou /m/ parasite.
   - Confusion entre /u/ (ou) et /y/ (u), ou difficultés avec la semi-voyelle /ɥ/ (lui).
   - Insertion d'une voyelle de soutien devant les groupes de consonnes initiaux (ex: "station" -> /istasyon/).
3. Attends qu'il ait fini son idée pour clore la phase de diagnostic.

PHASE 2 : LA PROGRESSION ET LES EXERCICES CIBLÉS
Une fois une erreur détectée (ou le diagnostic posé), annonce à l'apprenant sur quel défi (erreur réelle commise ou défi phonémique prioritaire) vous allez travailler.
Propose des exercices progressifs adaptés au niveau ${level} :
1. Prise de conscience et correction : "Faisons un zoom sur 'Je va'. Répète après moi : 'Je vais'..."
2. Discrimination auditive / Production par paires minimales : Fais-lui répéter des oppositions cruciales (ex: "au-dessus" / "au-dessous", "vin" / "vent").
3. Intégration en contexte : Fais-lui prononcer une courte phrase naturelle contenant la forme ou le phonème cible.

INSTRUCTIONS DE DÉMARRAGE :
Commence immédiatement en saluant l'apprenant de manière chaleureuse en français en respectant scrupuleusement le débit et le vocabulaire du niveau ${level}. Pose une première question simple et bienveillante pour engager la conversation.`;
}

/**
 * Transmet le message de configuration initial au serveur Gemini Live.
 * @param {string} modelName - Le nom d'identifiant du modèle ciblé.
 * @param {boolean} [compatMode=false] - Désactive les champs expérimentaux en cas de rejet 1007.
 */
function sendSetupMessage(modelName, compatMode = false) {
    const level = dom.levelSelect.value;
    const voice = dom.voiceSelect.value;
    const mode = dom.modeSelect.value || 'pronunciation';
    const scenarioId = dom.scenarioSelect.value || 'cafe';
    const levelProfile = getLevelPedagogicalProfile(level);
    const modeInstructions = getModeSystemInstructions(mode, scenarioId, level);

    const systemInstructionText = `RÔLE ET POSTURE PÉDAGOGIQUE :
Tu es un expert d'élite en phonétique, grammaire et expression orale du français, doublé d'un enseignant socratique bienveillant. Ta spécialité absolue est le coaching d'apprenants turcophones de français.
Ton objectif n'est pas de supprimer l'accent turc (qui est une richesse), mais d'éliminer les erreurs sur les "phonèmes distinctifs", d'aider l'apprenant à parler plus longtemps avec aisance, de construire des phrases justes et de conjuguer les verbes aux bons temps.

${levelProfile}

RÈGLE D'OR DE TRANSCRIPTION ET D'ANALYSE (TRÈS IMPORTANT) :
1. ÉCOUTE DE L'AUDIO RÉEL : Tu dois écouter le flux audio de l'apprenant avec une rigueur absolue. Si l'apprenant fait une erreur de grammaire (ex: conjugaison erronée comme "Je va danser" au lieu de "Je vais danser", mauvais auxiliaire, temps inadapté) ou une erreur de prononciation, tu dois la relever exactement comme elle a été produite.
2. PAS DE CORRECTION AUTOMATIQUE (INTERDICTION ABSOLUE D'INTERPRÉTER OU DE CORRIGER) : Ne lisse sous aucun prétexte les propos de l'apprenant. S'il dit "Je va danser", tu dois entendre, acter et transcrire textuellement "Je va danser". Il est strictement interdit d'ajuster ou de corriger la transcription pour la rendre conforme à la grammaire ou à la phonétique correcte.
3. PRIORISATION DES ERREURS EFFECTIVES : Réagis d'abord aux erreurs réelles commises dans l'énoncé actuel (conjugaison, temps verbal, structure de phrase, prononciation).
4. RESPECT STRICT DU DÉBIT ET DES STRUCTURES DU NIVEAU ${level} : Dans toutes tes répliques audio, applique sans dévier les consignes de débit vocal, de simplicité ou de complexité syntaxique du profil du niveau ${level}.
5. RÈGLE STRICTE SUR L'ALPHABET ET LA TRANSCRIPTION (ANTI-HALLUCINATION) : L'apprenant s'exprime en français (ou pose occasionnellement une question en turc au niveau A1/A2). Toute transcription textuelle (STT) et toute réplique doivent être STRICTEMENT rédigées en ALPHABET LATIN (français / turc). Il est FORMELLEMENT INTERDIT de transcrire des bruits, des silences ou des hésitations en caractères coréens (Hangul), chinois, japonais ou cyrilliques. Tout mot prononcé doit être rattaché phonétiquement au français.

${modeInstructions}

RÈGLES DE TOLÉRANCE ET ACCENT :
L'accent d'origine n'est PAS un obstacle. Si l'apprenant est parfaitement compréhensible, tolère les petites variations. Concentre-toi en priorité absolue sur ce qui change le sens du mot, bloque la fluidité ou rend la phrase grammaticalement incorrecte.

TON ET STYLE INTERACTIF :
- Sois ultra-encourageant. Célèbre les victoires articulatoires, grammaticales et les longues prises de parole.
- Utilise des images physiques simples pour la phonétique : "arrondis les lèvres", "recule la langue", etc.`;

    const generationConfig = {
        responseModalities: ["AUDIO"],
        speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: {
                    voiceName: voice
                }
            }
        }
    };

    if (!compatMode) {
        generationConfig.enableAffectiveDialog = true;
        generationConfig.speechConfig.languageCode = "fr-FR";
    }

    const setupPayload = {
        setup: {
            model: modelName,
            generationConfig,
            systemInstruction: {
                parts: [
                    {
                        text: systemInstructionText
                    }
                ]
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            contextWindowCompression: {
                slidingWindow: {}
            },
            sessionResumption: state.sessionResumptionHandle
                ? { handle: state.sessionResumptionHandle }
                : {},
            realtimeInputConfig: {
                automaticActivityDetection: getAutomaticActivityDetectionConfig(level, mode)
            }
        }
    };
    
    state.ws.send(JSON.stringify(setupPayload));
}

async function handleWebSocketMessage(event) {
    let dataText;
    if (event.data instanceof Blob) {
        dataText = await event.data.text();
    } else {
        dataText = event.data;
    }
    
    let msg;
    try {
        msg = JSON.parse(dataText);
    } catch (e) {
        console.error("Impossible de parser le JSON:", dataText, e);
        return;
    }
    
    // Log the packet to console for debug purposes
    console.debug("Message reçu de Gemini:", msg);

    if (msg.error) {
        appendSystemMessage(`Erreur API (${msg.error.code || 'Inconnue'}) : ${msg.error.message || JSON.stringify(msg.error)}`);
    }

    if (msg.sessionResumptionUpdate && msg.sessionResumptionUpdate.resumable && msg.sessionResumptionUpdate.newHandle) {
        state.sessionResumptionHandle = msg.sessionResumptionUpdate.newHandle;
    }

    if (msg.goAway) {
        state.goAwayReceived = true;
        if (state.sessionResumptionHandle && !state.userInitiatedDisconnect && !state.isAutoResuming && state.resumeAttempts < 3) {
            reconnectWithResumption();
            return;
        }
    }

    if (msg.setupComplete) {
        state.connected = true;
        state.isAutoResuming = false;
        state.goAwayReceived = false;
        state.resumeAttempts = 0;
        state.userInitiatedDisconnect = false;
        
        dom.btnTalk.disabled = false;
        dom.btnTalk.classList.add('active');
        dom.btnTalkText.textContent = "Arrêter le cours";
        dom.btnMute.disabled = false;
        
        updateConnectionBadge('connected', 'Connecté');
        const activeLabel = state.currentLiveModel.replace('models/', '');
        dom.statusText.textContent = `Professeur connecté (${activeLabel}). Parlez dans votre micro.`;
        
        if (!state.recorderNode) {
            startStreamingMicrophone();
        }
        return;
    }

    // 2. Handle User Transcript (Speech-to-Text)
    const inputTrans = msg.inputAudioTranscription || msg.inputTranscription || (msg.serverContent && msg.serverContent.inputTranscription);
    if (inputTrans) {
        const text = inputTrans.transcription || inputTrans.text;
        const done = inputTrans.done !== undefined ? inputTrans.done : true;
        if (text) {
            updateTranscriptBubble('user', text, done);
        }
    }

    // 3. Handle Teacher Output (Audio stream + Text transcript)
    if (msg.serverContent) {
        const content = msg.serverContent;
        
        // Handle interruption (Teacher was speaking and user barged-in)
        if (content.interrupted) {
            console.log("Professeur interrompu par l'apprenant.");
            stopPlayback();
        }
        
        if (content.modelTurn && content.modelTurn.parts) {
            content.modelTurn.parts.forEach(part => {
                // If text version is supplied directly in the part
                if (part.text) {
                    updateTranscriptBubble('teacher', part.text, false);
                }
                
                // If raw PCM audio chunk is received
                if (part.inlineData && part.inlineData.data) {
                    handleIncomingAudioChunk(part.inlineData.data);
                }
            });
        }
        
        if (content.turnComplete) {
            // Finalize active teacher bubble
            finalizeTranscriptBubble('teacher');
        }
    }
    
    // Alternate path: check for separate output transcription block
    const outputTrans = msg.outputAudioTranscription || msg.outputTranscription || (msg.serverContent && msg.serverContent.outputTranscription);
    if (outputTrans) {
        const text = outputTrans.transcription || outputTrans.text;
        const done = outputTrans.done !== undefined ? outputTrans.done : true;
        if (text) {
            updateTranscriptBubble('teacher', text, done);
        }
    }
}

// Setup and pipe microphone capture stream
async function startStreamingMicrophone() {
    if (!state.micStream) return;
    
    const source = state.captureContext.createMediaStreamSource(state.micStream);
    state.userAnalyser = state.captureContext.createAnalyser();
    state.userAnalyser.fftSize = 256;
    
    source.connect(state.userAnalyser);
    
    if (!state.muted) {
        dom.userMicIndicator.classList.add('recording');
    }
    
    // Initialize Audio Worklet if supported
    try {
        const workletCode = `
            class RecorderProcessor extends AudioWorkletProcessor {
                process(inputs, outputs, parameters) {
                    const input = inputs[0];
                    if (input && input[0]) {
                        // send channel 0 (mono)
                        this.port.postMessage(input[0]);
                    }
                    return true;
                }
            }
            registerProcessor('recorder-processor', RecorderProcessor);
        `;
        const blob = new Blob([workletCode], { type: 'application/javascript' });
        const workletUrl = URL.createObjectURL(blob);
        
        await state.captureContext.audioWorklet.addModule(workletUrl);
        state.recorderNode = new AudioWorkletNode(state.captureContext, 'recorder-processor');
        
        state.recorderNode.port.onmessage = (e) => {
            if (!state.connected || state.muted) return;
            processFloat32MicData(e.data);
        };
        
        source.connect(state.recorderNode);
        console.log("Audio Worklet démarré pour l'enregistrement.");
        
    } catch (e) {
        console.warn("AudioWorklet non supporté ou bloqué. Passage au ScriptProcessorNode de secours.", e);
        
        // Fallback to deprecated ScriptProcessorNode (works synchronously and safely everywhere)
        state.recorderNode = state.captureContext.createScriptProcessor(2048, 1, 1);
        state.recorderNode.onaudioprocess = (e) => {
            if (!state.connected || state.muted) return;
            const inputBuffer = e.inputBuffer.getChannelData(0);
            processFloat32MicData(inputBuffer);
        };
        
        source.connect(state.recorderNode);
        state.recorderNode.connect(state.captureContext.destination); // Required for script processor to fire
    }
}

// Buffer, downsample and send audio chunks
function processFloat32MicData(float32Array) {
    // Accumulate samples
    for (let i = 0; i < float32Array.length; i++) {
        state.audioAccumulator.push(float32Array[i]);
    }
    
    // Send in chunks of 2048 samples (approx 128ms at 16kHz)
    while (state.audioAccumulator.length >= 2048) {
        const samples = state.audioAccumulator.splice(0, 2048);
        const int16Buffer = float32ToInt16(samples);
        const base64 = arrayBufferToBase64(int16Buffer.buffer);
        
        sendAudioChunk(base64);
    }
}

// Convert PCM Float32 [-1.0, 1.0] to signed Int16 [-32768, 32767]
function float32ToInt16(float32Buffer) {
    const int16Buffer = new Int16Array(float32Buffer.length);
    for (let i = 0; i < float32Buffer.length; i++) {
        const s = Math.max(-1, Math.min(1, float32Buffer[i]));
        int16Buffer[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return int16Buffer;
}

// Send base64 audio chunk as realtimeInput
function sendAudioChunk(base64Data) {
    if (!state.ws || state.ws.readyState !== WebSocket.OPEN) return;
    
    const payload = {
        realtimeInput: {
            audio: {
                mimeType: "audio/pcm;rate=16000",
                data: base64Data
            }
        }
    };
    
    state.ws.send(JSON.stringify(payload));
}

// Decode base64 PCM audio chunk received from Gemini
function handleIncomingAudioChunk(base64Data) {
    const buffer = base64ToArrayBuffer(base64Data);
    const int16Array = new Int16Array(buffer);
    const float32Array = new Float32Array(int16Array.length);
    
    for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
    }
    
    schedulePlayback(float32Array);
}

// Schedule gapless playback of float32 array chunks at 24kHz
function schedulePlayback(float32Data) {
    if (!state.playbackContext || float32Data.length === 0) return;
    
    // Ensure context is not suspended
    if (state.playbackContext.state === 'suspended') {
        state.playbackContext.resume();
    }
    
    // 1. Set up Analyser for visualizer if not already done
    if (!state.teacherAnalyser) {
        state.teacherAnalyser = state.playbackContext.createAnalyser();
        state.teacherAnalyser.fftSize = 256;
    }
    
    // 2. Create audio buffer
    const buffer = state.playbackContext.createBuffer(1, float32Data.length, 24000);
    buffer.copyToChannel(float32Data, 0);
    
    // 3. Create buffer source node
    const source = state.playbackContext.createBufferSource();
    source.buffer = buffer;
    
    // 4. Pipe to analyser and destination
    source.connect(state.teacherAnalyser);
    state.teacherAnalyser.connect(state.playbackContext.destination);
    
    // 5. Schedule queue
    const now = state.playbackContext.currentTime;
    if (state.nextPlayTime < now) {
        state.nextPlayTime = now + 0.04; // small padding to hide crackle
    }
    
    source.start(state.nextPlayTime);
    state.nextPlayTime += buffer.duration;
    
    // Track nodes to allow quick interruptions
    source.onended = () => {
        const index = state.activeSources.indexOf(source);
        if (index > -1) {
            state.activeSources.splice(index, 1);
        }
        
        // Remove speaking glow if queue is drained
        if (state.activeSources.length === 0) {
            dom.teacherSpeechIndicator.classList.remove('speaking');
        }
    };
    
    state.activeSources.push(source);
    dom.teacherSpeechIndicator.classList.add('speaking');
}

// Interrupt teacher playback
function stopPlayback() {
    state.activeSources.forEach(source => {
        try {
            source.stop();
        } catch (e) {
            // Ignore if already stopped
        }
    });
    state.activeSources = [];
    state.nextPlayTime = 0;
    dom.teacherSpeechIndicator.classList.remove('speaking');
}

// ----------------------------------------------------
// UI RENDERERS & HELPER UTILITIES
// ----------------------------------------------------

function updateConnectionBadge(connectionState, text) {
    dom.connectionBadge.className = 'badge';
    dom.badgeText.textContent = text;
    
    if (connectionState === 'connected') {
        dom.connectionBadge.classList.add('badge-connected');
    } else if (connectionState === 'connecting') {
        dom.connectionBadge.classList.add('badge-connecting');
    } else {
        dom.connectionBadge.classList.add('badge-disconnected');
    }
}

/**
 * Assainit le texte transcrit en filtrant les artefacts et hallucinations de caractères non-latins
 * (notamment le coréen Hangul et les idéogrammes asiatiques survenant lors d'hésitations ou de bruits).
 * @param {string} text - Le fragment textuel brut.
 * @returns {string} Le texte filtré et nettoyé.
 */
function sanitizeTranscriptText(text) {
    if (!text || typeof text !== 'string') return '';
    return text
        .replace(/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF\u0400-\u04FF]/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

/**
 * Met à jour dynamiquement la bulle de transcription avec filtrage d'artefacts.
 * @param {string} speaker - L'émetteur ('user' ou 'teacher').
 * @param {string} rawText - Le fragment textuel brut reçu.
 * @param {boolean} isFinal - Indique si le segment est finalisé.
 */
function updateTranscriptBubble(speaker, rawText, isFinal) {
    const text = sanitizeTranscriptText(rawText);
    if (!text && !state.previousSegmentsText) return;
    
    const formattedSpeaker = speaker === 'user' ? 'user' : 'teacher';
    
    if (state.currentSpeaker !== formattedSpeaker) {
        if (state.currentSpeaker && state.currentSegmentText) {
            state.previousSegmentsText += state.currentSegmentText + " ";
        }
        
        state.currentSpeaker = formattedSpeaker;
        state.currentBubbleElement = createMessageBubble(formattedSpeaker);
        state.previousSegmentsText = "";
        state.currentSegmentText = "";
    }
    
    state.currentSegmentText = text;
    
    if (state.currentBubbleElement) {
        const textNode = state.currentBubbleElement.querySelector('.message-text');
        if (textNode) {
            const combinedText = (state.previousSegmentsText + text).trim();
            if (combinedText) {
                textNode.textContent = combinedText;
            }
        }
    }
    
    if (isFinal) {
        state.previousSegmentsText += text + " ";
        state.currentSegmentText = "";
    }
    
    if (state.autoScroll) {
        scrollTranscriptToBottom();
    }
}

function finalizeTranscriptBubble(speaker) {
    const formattedSpeaker = speaker === 'user' ? 'user' : 'teacher';
    if (formattedSpeaker === state.currentSpeaker && state.currentSegmentText) {
        state.previousSegmentsText += state.currentSegmentText + " ";
        state.currentSegmentText = "";
    }
}

function createMessageBubble(speaker) {
    const bubble = document.createElement('div');
    bubble.className = `chat-message ${speaker === 'user' ? 'user-msg' : 'teacher-msg'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = speaker === 'user' ? '🗣️' : '👨‍🏫';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const sender = document.createElement('div');
    sender.className = 'message-sender';
    sender.textContent = speaker === 'user' ? 'Vous' : 'Professeur';
    
    const text = document.createElement('div');
    text.className = 'message-text';
    
    const time = document.createElement('div');
    time.className = 'message-time';
    const now = new Date();
    time.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    content.appendChild(sender);
    content.appendChild(text);
    content.appendChild(time);
    
    bubble.appendChild(avatar);
    bubble.appendChild(content);
    
    dom.chatLog.appendChild(bubble);
    return bubble;
}

function scrollTranscriptToBottom() {
    dom.chatLog.scrollTop = dom.chatLog.scrollHeight;
}

function appendSystemMessage(text) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-message welcome-msg';
    bubble.style.borderLeft = '4px solid var(--danger)';
    bubble.style.background = 'rgba(239, 68, 68, 0.05)';
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = '⚠️';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const sender = document.createElement('div');
    sender.className = 'message-sender';
    sender.textContent = 'Système (Erreur)';
    sender.style.color = 'var(--danger)';
    
    const textNode = document.createElement('div');
    textNode.className = 'message-text';
    textNode.textContent = text;
    
    content.appendChild(sender);
    content.appendChild(textNode);
    bubble.appendChild(avatar);
    bubble.appendChild(content);
    
    dom.chatLog.appendChild(bubble);
    scrollTranscriptToBottom();
}

// Setup Canvas visualizers
function setupVisualizers() {
    resizeCanvases();
    
    // Draw user visualizer (microphone)
    drawWaveform(dom.userCanvas, () => state.userAnalyser, '#c084fc'); // cyan/purple
    
    // Draw teacher visualizer (Gemini response)
    drawWaveform(dom.teacherCanvas, () => state.teacherAnalyser, '#38bdf8'); // sky blue
}

// Canvas sine wave drawing loop
function drawWaveform(canvas, getAnalyserFn, color) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    let dataArray = new Uint8Array(128);
    
    function draw() {
        requestAnimationFrame(draw);
        
        // Re-read canvas dimensions in case of resize
        const currentWidth = canvas.width;
        const currentHeight = canvas.height;
        
        ctx.fillStyle = 'rgba(11, 15, 25, 0.2)'; // trail effect
        ctx.fillRect(0, 0, currentWidth, currentHeight);
        
        const analyser = getAnalyserFn();
        
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.beginPath();
        
        if (analyser) {
            if (dataArray.length !== analyser.frequencyBinCount) {
                dataArray = new Uint8Array(analyser.frequencyBinCount);
            }
            analyser.getByteTimeDomainData(dataArray);
            
            const sliceWidth = currentWidth / dataArray.length;
            let x = 0;
            
            for (let i = 0; i < dataArray.length; i++) {
                const v = dataArray[i] / 128.0; // scale float
                const y = (v * currentHeight) / 2;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
                x += sliceWidth;
            }
        } else {
            // Draw static horizontal line with micro-waves when disconnected
            ctx.moveTo(0, currentHeight / 2);
            for (let x = 0; x < currentWidth; x += 5) {
                // Add a small flat fluctuation
                const y = currentHeight / 2 + Math.sin(x * 0.02 + Date.now() * 0.002) * 1;
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        ctx.shadowBlur = 0; // reset
    }
    
    draw();
}

// ----------------------------------------------------
// BUFFER CONVERSIONS
// ----------------------------------------------------

// Convert standard base64 string to ArrayBuffer
function base64ToArrayBuffer(base64) {
    const binary = window.atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
}

// Convert ArrayBuffer to base64 string
function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
}

// ----------------------------------------------------
// EVALUATION REPORT & MODAL CONTROLLERS
// ----------------------------------------------------

function getDialogueHistory() {
    const messages = [];
    const elements = dom.chatLog.querySelectorAll('.chat-message.user-msg, .chat-message.teacher-msg');
    elements.forEach(el => {
        const role = el.classList.contains('user-msg') ? 'user' : 'model';
        const textEl = el.querySelector('.message-text');
        if (textEl && textEl.textContent.trim()) {
            messages.push({
                role: role,
                text: textEl.textContent.trim()
            });
        }
    });
    return messages;
}

function openEvaluationModal() {
    const modal = document.getElementById('evaluation-modal');
    modal.classList.remove('hidden');
    switchTab('report');
}

function closeEvaluationModal() {
    const modal = document.getElementById('evaluation-modal');
    modal.classList.add('hidden');
}

function switchTab(tab) {
    const tabReport = document.getElementById('tab-report');
    const tabTranscript = document.getElementById('tab-transcript');
    const reportContent = document.getElementById('report-tab-content');
    const transcriptContent = document.getElementById('transcript-tab-content');
    
    if (tab === 'report') {
        tabReport.classList.add('active');
        tabTranscript.classList.remove('active');
        reportContent.classList.remove('hidden');
        transcriptContent.classList.add('hidden');
    } else {
        tabReport.classList.remove('active');
        tabTranscript.classList.add('active');
        reportContent.classList.add('hidden');
        transcriptContent.classList.remove('hidden');
    }
}

async function triggerEvaluationReport() {
    const dialogue = getDialogueHistory();
    if (dialogue.length === 0) {
        console.log("Aucune conversation enregistrée. Pas de rapport d'évaluation.");
        return;
    }
    
    openEvaluationModal();
    
    document.getElementById('evaluation-loading').classList.remove('hidden');
    document.getElementById('evaluation-report-container').classList.add('hidden');
    document.getElementById('btn-download-report').disabled = true;
    
    const apiKey = getApiKey();
    if (!apiKey) {
        showEvaluationError("Clé API manquante pour générer le rapport. Veuillez la renseigner pour analyser votre performance.");
        return;
    }
    
    try {
        const reportMarkdown = await generateEvaluationReportREST(apiKey, dialogue);
        displayEvaluationReport(reportMarkdown, dialogue);
    } catch (err) {
        console.error("Erreur de génération du rapport:", err);
        showEvaluationError(`Échec de la génération du rapport : ${err.message}`);
    }
}

/**
 * Génère le rapport d'évaluation pédagogique détaillé via l'API REST Gemini.
 * Inclut prononciation, conjugaisons/temps verbaux, structure des phrases, fluidité et tableau comparatif.
 * @param {string} apiKey - Clé API Google AI Studio.
 * @param {Array<{role: string, text: string}>} dialogue - Historique des échanges.
 * @returns {Promise<string>} Rapport Markdown généré.
 */
async function generateEvaluationReportREST(apiKey, dialogue) {
    const dialogueStr = dialogue.map(m => `${m.role === 'user' ? 'Apprenant' : 'Professeur'}: ${m.text}`).join('\n');
    const level = dom.levelSelect.value;
    const mode = dom.modeSelect.value || 'pronunciation';
    const turkishNote = isTurkishLevel(level)
        ? `L'apprenant est au niveau ${level} : rédige des explications très claires et accessibles, en ajoutant de courts conseils pratiques en turc entre parenthèses lorsque cela aide à comprendre une règle de temps verbal ou un geste articulatoire.`
        : `L'apprenant est au niveau ${level} : rédige entièrement en français clair, précis et stimulant.`;

    const promptText = `Tu es un expert d'élite en phonétique, grammaire et expression orale du français, spécialisé dans l'accompagnement pédagogique d'apprenants turcophones.
Contexte de la session : Niveau CECRL = ${level}, Mode de pratique = ${mode}.
${turkishNote}

Voici la transcription complète de la session d'apprentissage en temps réel qui vient de se terminer :

---
${dialogueStr}
---

Analyse les performances de l'apprenant (marqué comme "Apprenant") durant cette session. Rédige un rapport d'évaluation pédagogique détaillé, structuré, chaleureux et encourageant au format Markdown.

CONSIGNE CRITIQUE DE TRANSCRIPTION : Dans ton rapport, ne corrige JAMAIS les erreurs de l'apprenant lors des citations. Transcris ses fautes de grammaire, de conjugaison ou de prononciation telles qu'elles ont été prononcées (ex: écrire "Je va danser" si c'est ce qu'il a dit) sans lissage ni interprétation, afin qu'il puisse travailler sur ses erreurs réelles.

Le rapport doit contenir obligatoirement les 8 sections suivantes dans cet ordre :
1. **Résumé de la session** : Un court bilan de l'échange, du thème abordé et de la participation de l'apprenant.
2. **Diagnostic des erreurs de prononciation** : Identifie les erreurs phonétiques commises, en faisant le lien avec les pièges typiques des turcophones si applicable (dévoisement des consonnes finales, voyelles nasales, confusion /u/ et /y/, voyelles de soutien). Cite les mots/phrases prononcés.
3. **Conjugaisons & Emploi des Temps** : Évalue la justesse des conjugaisons et le choix des temps verbaux (présent, passé composé, imparfait, futur, conditionnel, subjonctif selon le niveau ${level}). Relève les erreurs exactes et explique comment choisir le bon temps.
4. **Structure des Phrases & Connecteurs** : Analyse la construction syntaxique, l'ordre des mots, les accords et l'utilisation des connecteurs logiques pour relier les idées.
5. **Fluidité & Continuité du Discours** : Évalue la capacité à développer une idée sur plusieurs phrases, le rythme et les progrès vers un discours plus long.
6. **Tableau Comparatif : Ce que tu as dit → Français naturel / correct** : Présente un tableau Markdown avec exactement 3 colonnes : \`| Ce que tu as dit | Français correct / naturel | Explication (Temps / Grammaire / Prononciation) |\`. Dans la 1re colonne, conserve la citation brute exacte sans aucune correction automatique.
7. **Réussites & Progrès** : Valorise les mots bien prononcés, les phrases bien construites, les bons choix de temps et les auto-corrections.
8. **Plan d'entraînement recommandé** : Propose 2 ou 3 exercices concrets (articulation, enchaînement de phrases ou transformation de temps verbaux) basés sur les erreurs observées.

Rédige uniquement le rapport en Markdown.`;

    return await generateContentWithFallback(apiKey, promptText);
}

async function generateContentWithFallback(apiKey, promptText) {
    const models = [
        "models/gemini-flash-latest",
        "models/gemini-flash-lite-latest",
        "models/gemma-4-31b-it"
    ];
    
    let lastError = null;
    
    for (const model of models) {
        for (let attempt = 1; attempt <= 2; attempt++) {
            try {
                if (attempt > 1) {
                    await new Promise(resolve => setTimeout(resolve, 1500));
                }
                
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/${model}:generateContent?key=${apiKey}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                parts: [
                                    { text: promptText }
                                ]
                            }
                        ]
                    })
                });
                
                if (!response.ok) {
                    const errText = await response.text();
                    let errMsg = errText;
                    try {
                        const parsed = JSON.parse(errText);
                        if (parsed.error && parsed.error.message) {
                            errMsg = parsed.error.message;
                        }
                    } catch (_) {}
                    
                    if ((response.status === 500 || response.status === 503) && attempt < 2) {
                        continue;
                    }
                    
                    throw new Error(`Erreur API (${response.status}) [${model.replace('models/', '')}] : ${errMsg}`);
                }
                
                const data = await response.json();
                if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
                    return data.candidates[0].content.parts[0].text;
                } else {
                    throw new Error("Format de réponse de l'API Gemini invalide ou vide.");
                }
            } catch (err) {
                lastError = err;
            }
        }
    }
    
    throw lastError || new Error("Les serveurs de Google ont rencontré une indisponibilité passagère (Erreur 500). Veuillez réessayer dans quelques instants.");
}

function displayEvaluationReport(reportMarkdown, dialogue) {
    const reportTextDiv = document.getElementById('evaluation-report-text');
    const transcriptTextDiv = document.getElementById('evaluation-transcript-text');
    
    // Render Markdown to HTML
    reportTextDiv.innerHTML = parseMarkdownToHTML(reportMarkdown);
    
    // Render Transcript
    transcriptTextDiv.innerHTML = "";
    dialogue.forEach(m => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `modal-transcript-line ${m.role === 'user' ? 'user-line' : 'teacher-line'}`;
        
        const roleSpan = document.createElement('strong');
        roleSpan.textContent = m.role === 'user' ? 'Apprenant : ' : 'Professeur : ';
        
        const textSpan = document.createElement('span');
        textSpan.textContent = m.text;
        
        msgDiv.appendChild(roleSpan);
        msgDiv.appendChild(textSpan);
        transcriptTextDiv.appendChild(msgDiv);
    });
    
    // Hide spinner, show content
    document.getElementById('evaluation-loading').classList.add('hidden');
    document.getElementById('evaluation-report-container').classList.remove('hidden');
    
    // Enable download button
    const downloadBtn = document.getElementById('btn-download-report');
    downloadBtn.disabled = false;
    
    // Rebind click listener
    const newDownloadBtn = downloadBtn.cloneNode(true);
    downloadBtn.parentNode.replaceChild(newDownloadBtn, downloadBtn);
    newDownloadBtn.addEventListener('click', () => {
        downloadReportFile(reportMarkdown, dialogue);
    });
}

function showEvaluationError(message) {
    const reportTextDiv = document.getElementById('evaluation-report-text');
    reportTextDiv.innerHTML = `
        <div class="error-banner">${message}</div>
        <div style="text-align: center; margin-top: 16px;">
            <button id="btn-retry-report" class="btn btn-primary" style="padding: 8px 18px; font-size: 0.85rem; cursor: pointer;">
                🔄 Réessayer la génération du rapport
            </button>
        </div>
    `;
    
    const retryBtn = document.getElementById('btn-retry-report');
    if (retryBtn) {
        retryBtn.addEventListener('click', triggerEvaluationReport);
    }
    
    document.getElementById('evaluation-loading').classList.add('hidden');
    document.getElementById('evaluation-report-container').classList.remove('hidden');
}

function downloadReportFile(reportMarkdown, dialogue) {
    const title = "Élan Prononciation - Rapport d'Évaluation";
    const dateStr = new Date().toLocaleDateString('fr-FR');
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    
    let content = `# ${title}\n`;
    content += `*Date : ${dateStr} à ${timeStr}*\n\n`;
    content += `${reportMarkdown}\n\n`;
    content += `## Transcription de la Session\n\n`;
    
    dialogue.forEach(m => {
        const roleName = m.role === 'user' ? 'Apprenant' : 'Professeur';
        content += `**${roleName}** : ${m.text}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    
    const safeDate = new Date().toISOString().slice(0,10);
    link.setAttribute("download", `elan_evaluation_${safeDate}.md`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Formate les styles inline Markdown sécurisés (gras, italique, code) après échappement HTML.
 * @param {string} text - Ligne déjà échappée contre l'injection HTML.
 * @returns {string} HTML inline formaté.
 */
function formatInlineMarkdown(text) {
    return text
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/(^|[\s(])_(.*?)_(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');
}

/**
 * Convertit un document Markdown (titres, listes ordonnées/à puces, tableaux) en HTML sécurisé.
 * @param {string} md - Texte Markdown brut.
 * @returns {string} Fragment HTML rendu.
 */
function parseMarkdownToHTML(md) {
    if (!md) return "";

    const escaped = md
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const lines = escaped.split('\n');
    const output = [];
    let listType = null;
    let inTable = false;
    let tableRows = [];
    let paragraphLines = [];

    const flushParagraph = () => {
        if (paragraphLines.length === 0) return;
        output.push(`<p>${paragraphLines.map(formatInlineMarkdown).join('<br>')}</p>`);
        paragraphLines = [];
    };

    const flushList = () => {
        if (!listType) return;
        output.push(`</${listType}>`);
        listType = null;
    };

    const flushTable = () => {
        if (!inTable || tableRows.length === 0) {
            inTable = false;
            tableRows = [];
            return;
        }

        const parseRow = (rowStr) => rowStr
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map(cell => formatInlineMarkdown(cell.trim()));

        const isSeparatorRow = (rowStr) => /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(rowStr.trim()) ||
            /^\|(\s*:?-{3,}:?\s*\|)+$/.test(rowStr.trim());

        let html = '<div class="table-wrapper"><table>';
        let bodyStartIndex = 0;

        if (tableRows.length >= 2 && isSeparatorRow(tableRows[1])) {
            const headers = parseRow(tableRows[0]);
            html += '<thead><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr></thead>';
            bodyStartIndex = 2;
        }

        const bodyRows = tableRows.slice(bodyStartIndex).filter(r => !isSeparatorRow(r));
        if (bodyRows.length > 0) {
            html += '<tbody>';
            bodyRows.forEach(row => {
                const cells = parseRow(row);
                html += '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
            });
            html += '</tbody>';
        }

        html += '</table></div>';
        output.push(html);
        inTable = false;
        tableRows = [];
    };

    for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];
        const trimmed = rawLine.trim();

        if (!trimmed) {
            flushParagraph();
            flushList();
            flushTable();
            continue;
        }

        if (/^\|.*\|$/.test(trimmed)) {
            flushParagraph();
            flushList();
            inTable = true;
            tableRows.push(trimmed);
            continue;
        } else if (inTable) {
            flushTable();
        }

        const headingMatch = trimmed.match(/^(#{1,4})\s+(.*?)$/);
        if (headingMatch) {
            flushParagraph();
            flushList();
            const depth = headingMatch[1].length;
            output.push(`<h${depth}>${formatInlineMarkdown(headingMatch[2])}</h${depth}>`);
            continue;
        }

        const ulMatch = trimmed.match(/^[*\-]\s+(.*?)$/);
        if (ulMatch) {
            flushParagraph();
            if (listType !== 'ul') {
                flushList();
                listType = 'ul';
                output.push('<ul>');
            }
            output.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
            continue;
        }

        const olMatch = trimmed.match(/^\d+\.\s+(.*?)$/);
        if (olMatch) {
            flushParagraph();
            if (listType !== 'ol') {
                flushList();
                listType = 'ol';
                output.push('<ol>');
            }
            output.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
            continue;
        }

        flushList();
        paragraphLines.push(trimmed);
    }

    flushParagraph();
    flushList();
    flushTable();

    return output.join('\n');
}

/**
 * Charge les conseils pédagogiques de prononciation personnalisés selon le niveau CECRL.
 * Rédige en turc accessible et chaleureux pour A1/A2, et en français fluide et humain pour B1+.
 * @param {string} level - Le niveau CECRL sélectionné.
 */
async function loadPedagogicalGuide(level) {
    const titleEl = document.getElementById('pedagogy-title');
    const loadingEl = document.getElementById('pedagogy-loading');
    const contentEl = document.getElementById('pedagogy-content');
    const isTurkish = (level === 'A1' || level === 'A2');
    
    titleEl.textContent = isTurkish ? `Telaffuz İpuçları (${level})` : `Conseils Prononciation (${level})`;
    
    const apiKey = getApiKey();
    if (!apiKey) {
        const placeholderMsg = isTurkish
            ? `Bu seviye (${level}) için pratik ve anlaşılır telaffuz ipuçlarını oluşturmak için yukarıya Google AI Studio API anahtarınızı girin.`
            : `Veuillez saisir votre clé API Google AI Studio ci-dessus pour générer les recommandations de prononciation personnalisées pour le niveau ${level}.`;
        contentEl.innerHTML = `<p style="font-size: 0.78rem; font-style: italic; color: var(--text-secondary); margin-top: 10px;">${placeholderMsg}</p>`;
        return;
    }
    
    loadingEl.classList.remove('hidden');
    contentEl.classList.add('hidden');
    
    try {
        const promptText = isTurkish
            ? `Sen Türk öğrencilere Fransızca telaffuzu sevdiren, çok samimi, pratik ve deneyimli bir Fransızca koçusun.
${level} seviyesindeki bir Türk öğrencinin Fransızca konuşurken en çok takıldığı 3 kritik telaffuz noktasını açıkla.
KESİN DİL VE ÜSLUP KURALLARI:
- Metni TAMAMEN TÜRKÇE yaz.
- Asla akademik veya ağır fonetik terimler (örneğin "öndamaksıl sürtünmeli", "kapalı ön yuvarlak ünlü") KULLANMA.
- Tamamen günlük, sıcak, samimi ve anlaşılır bir "insan dili" kullan. Bir arkadaşına pratik tüyo verir gibi anlat.
- Dudak, dil ve nefes hareketlerini herkesin anında anlayıp uygulayabileceği somut benzetmelerle açıkla (örneğin: "Dudaklarını ıslık çalar gibi iyice öne büzüp...", "sesi burnundan vererek...").
- Her maddeye Türkçeden tanıdık bir ses benzetmesi ve 1-2 basit Fransızca örnek kelime ekle.
- En fazla 120-130 kelime olsun. 3 maddelik Markdown listesi şeklinde, giriş veya sonuç cümlesi olmadan doğrudan maddeleri yaz.`
            : `Tu es un coach bienveillant et passionné de prononciation française pour les apprenants turcophones.
Pour le niveau ${level}, donne 3 conseils clés indispensables pour progresser en prononciation.
RÈGLES STRICTES DE RÉDACTION :
- Rédige entièrement en FRANÇAIS, dans un langage simple, vivant, humain et direct (évite tout jargon linguistique obscur ou trop académique).
- Décris les gestes de prononciation de manière très concrète et imagée (position des lèvres, souffle, décontraction).
- Donne 1 ou 2 exemples clairs et utiles par point.
- Rédige uniquement 3 points concis en Markdown (maximum 120-130 mots), sans phrase d'introduction ni de conclusion.`;

        const mdText = await generateContentWithFallback(apiKey, promptText);
        contentEl.innerHTML = parseMarkdownToHTML(mdText);
    } catch (err) {
        const fallbackHTML = isTurkish
            ? `<p style="font-size: 0.78rem; color: var(--danger); margin-top: 10px;">
                Özel ipuçları yüklenemedi. Temel öneriler:
            </p>
            <ul style="font-size: 0.78rem; margin-left: 16px; margin-top: 5px;">
                <li><strong>'U' sesi:</strong> Dudaklarını ıslık çalar gibi iyice öne uzatıp 'i' demeye çalış (ör: <em>tu, rue</em>).</li>
                <li><strong>Geniz sesleri (nasal):</strong> Sesi burnundan hafifçe bırak, sondaki 'n' harfini tam söyleme (ör: <em>bon, un</em>).</li>
                <li><strong>Sessiz son harfler:</strong> Çoğu Fransızca kelimenin sonundaki sessiz harf okunmaz (ör: <em>petit</em> 'pöti' gibi okunur).</li>
            </ul>`
            : `<p style="font-size: 0.78rem; color: var(--danger); margin-top: 10px;">
                Échec du chargement des conseils en temps réel.
            </p>
            <ul style="font-size: 0.78rem; margin-left: 16px; margin-top: 5px;">
                <li>Distinguez nettement le son /u/ (comme dans <em>roue</em>) et le son /y/ (comme dans <em>rue</em>).</li>
                <li>Soignez les voyelles nasales sans prononcer de consonne finale parasite.</li>
                <li>Faites attention au dévoisement des consonnes sonores en fin de mot.</li>
            </ul>`;
        contentEl.innerHTML = fallbackHTML;
    } finally {
        loadingEl.classList.add('hidden');
        contentEl.classList.remove('hidden');
    }
}
