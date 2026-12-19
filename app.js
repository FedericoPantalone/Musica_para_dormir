// Configuración principal de los sonidos disponibles.
// Las rutas apuntan una sola vez a los MP3 originales de la carpeta Sonidos.
const sounds = [
    { id: "campanas", name: "Campanas", src: "Sonidos/campanas.mp3", volume: 0.5 },
    { id: "didgerido", name: "Didgerido", src: "Sonidos/didgerido.mp3", volume: 0.5 },
    { id: "fogata", name: "Fogata", src: "Sonidos/fogata.mp3", volume: 0.5 },
    { id: "fuego", name: "Fuego", src: "Sonidos/fuego.mp3", volume: 0.5 },
    { id: "handpan", name: "Handpan", src: "Sonidos/handpan.mp3", volume: 0.5 },
    { id: "mar", name: "Mar", src: "Sonidos/mar.mp3", volume: 0.5 },
    { id: "gato", name: "Gato", src: "Sonidos/ronroneo.mp3", volume: 0.5 },
    { id: "tormenta", name: "Tormenta", src: "Sonidos/tormenta.mp3", volume: 0.5 },
    { id: "monje", name: "Monje", src: "Sonidos/monje.mp3", volume: 0.5 },
    { id: "marron", name: "Sonido marrón", src: "Sonidos/sonido marron.mp3", volume: 0.5 },
    { id: "blanco", name: "Sonido blanco", src: "Sonidos/sonido blanco.mp3", volume: 0.5 },
    { id: "olas", name: "Olas", src: "Sonidos/olas.mp3", volume: 0.5 },
    { id: "caja", name: "Caja musical", src: "Sonidos/caja musical.mp3", volume: 0.5 },
    { id: "lluvia_techo", name: "Lluvia en techo", src: "Sonidos/lluvia en techo.mp3", volume: 0.5 },
    { id: "viento", name: "Viento", src: "Sonidos/viento.mp3", volume: 0.5 },
    { id: "lechuza", name: "Lechuza", src: "Sonidos/lechuza.mp3", volume: 0.5 },
    { id: "grillo", name: "Grillo", src: "Sonidos/grillo.mp3", volume: 0.5 },
    { id: "bajo_agua", name: "Bajo el agua", src: "Sonidos/bajo el agua.mp3", volume: 0.5 },
    { id: "piano", name: "Piano", src: "Sonidos/piano.mp3", volume: 0.5 },
    { id: "rana", name: "Rana", src: "Sonidos/rana.mp3", volume: 0.5 },
    { id: "reloj", name: "Reloj", src: "Sonidos/reloj.mp3", volume: 0.5 },
    { id: "naturaleza", name: "Naturaleza", src: "Sonidos/naturaleza.mp3", volume: 0.5 }
];

let masterVolume = 0.8;
let isMasterPlaying = false;
let timerEndTime = null;
let timerInterval = null;

// Web Audio API
let audioContext = null;
let masterGain = null;
const soundBuffers = new Map(); // id -> AudioBuffer
const soundSources = new Map(); // id -> { current, next, gainNode, crossfadeTimeout }
const CROSSFADE_DURATION = 3; // segundos

// Iconos vectoriales uniformes con la estética redondeada del logo.
const soundIcons = {
    campanas: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 21h16l-2-3V12a6 6 0 0 0-12 0v6z"/><path d="M13 25h6M16 7V4M6 12H3M29 12h-3"/></svg>',
    didgerido: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 7c5 2 11 16 16 18"/><path d="M7 7l3-1c6 3 10 16 15 19l-2 2C17 23 12 12 7 7z"/><path d="M10 12l6 9M15 17l5 7"/></svg>',
    fogata: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27c-6 0-9-4-9-8 0-3 2-6 5-8 0 4 2 5 3 6-1-6 3-10 5-12 4 5 5 10 5 14 0 5-4 8-9 8z"/><path d="M16 27c-3 0-5-2-5-5 0-3 2-5 5-7 3 3 5 5 5 7 0 3-2 5-5 5z"/></svg>',
    fuego: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28C9 28 6 23 7 18c1-4 4-7 7-10 0 5 3 7 4 9 1-5 4-8 7-10 0 8 2 11 1 15-1 4-5 6-10 6z"/><path d="M16 25c-3 0-5-2-5-5 0-2 1-4 3-6 0 3 2 4 3 5 1-2 2-3 3-5 2 5 1 11-4 11z"/></svg>',
    handpan: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="18" rx="11" ry="8"/><ellipse cx="16" cy="16" rx="4" ry="3"/><path d="M8 18l4-2M20 16l4 2M12 24l4-4M20 24l-4-4"/></svg>',
    mar: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 12c3-3 6-3 9 0s6 3 9 0 6-3 8 0M3 18c3-3 6-3 9 0s6 3 9 0 6-3 8 0M3 24c3-3 6-3 9 0s6 3 9 0 6-3 8 0"/></svg>',
    gato: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 11l-2-6 7 4h4l7-4-2 6c2 2 3 5 2 8-2 6-8 8-13 5-5-2-7-7-3-13z"/><path d="M12 18h.1M20 18h.1M14 22c1 1 3 1 4 0M16 19v2"/></svg>',
    tormenta: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 20h16a5 5 0 0 0-1-10 8 8 0 0 0-15 2A4 4 0 0 0 8 20z"/><path d="M18 21l-4 6h5l-4 3M11 23l-2 5M25 22l-2 5"/></svg>',
    monje: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="10" r="5"/><path d="M10 27c0-7 3-11 6-11s6 4 6 11M7 27h18M10 18l-4 4M22 18l4 4"/></svg>',
    marron: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="2"/></svg>',
    blanco: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11"/><path d="M9 16h14M16 9v14M11 11l10 10M21 11L11 21"/></svg>',
    olas: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 17c3-5 7-5 10 0s7 5 10 0c2-3 3-3 4-3M4 23c3-4 7-4 10 0s7 4 10 0c2-2 3-2 4-2M4 11c3-4 7-4 10 0"/></svg>',
    caja: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="8" rx="3" ry="3" width="20" height="17"/><circle cx="12" cy="16" r="3"/><circle cx="20" cy="16" r="3"/><path d="M12 13v-4l8-2v9M12 9l8 4M9 25h14"/></svg>',
    lluvia_techo: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 15l12-8 12 8M8 13v13h16V13"/><path d="M10 18l-2 5M16 18l-2 5M22 18l-2 5"/></svg>',
    viento: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 10h17c4 0 4-6 1-6-2 0-3 2-3 3M4 16h21c4 0 4 6 1 6-2 0-3-2-3-3M4 22h12c3 0 3 4 1 5"/></svg>',
    lechuza: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 10l3-5 6 4 6-4 3 5c2 8-1 15-9 15S5 18 7 10z"/><circle cx="12" cy="15" r="3"/><circle cx="20" cy="15" r="3"/><path d="M16 18l-2 3h4zM11 25l-2 3M21 25l2 3"/></svg>',
    grillo: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="17" cy="17" rx="5" ry="9"/><path d="M13 10l-3-5M21 10l3-5M13 20l-6 3M21 20l6 3M14 26l-4 3M20 26l4 3M17 8V5"/></svg>',
    bajo_agua: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 16c5-6 12-7 18-3l5-4v14l-5-4c-6 4-13 3-18-3z"/><circle cx="11" cy="15" r="1"/><path d="M3 9c3 2 3 4 0 6M3 19c3 2 3 4 0 6"/></svg>',
    piano: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="8" rx="2" width="24" height="18"/><path d="M9 8v18M14 8v18M19 8v18M24 8v18M11 8v11M16 8v11M21 8v11"/></svg>',
    rana: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28c-5 0-9-3-10-7 1-4 4-7 8-7s7 3 8 7c-1 4-5 7-10 7z"/><circle cx="11" cy="23" r="3"/><circle cx="21" cy="23" r="3"/><path d="M10 28c2-3 5-5 6-7M22 28c-2-3-5-5-6-7"/></svg>',
    reloj: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13"/><path d="M16 6v8M16 14l4 4"/></svg>',
    naturaleza: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7z"/><path d="M16 14v-6M12 10h8M10 14h12"/></svg>'
};

// Inicializa estado de cada sonido
sounds.forEach(sound => {
    sound.isPlaying = false;
    sound.buffer = null;
    sound.loading = false;
});

// Inicializa AudioContext en la primera interacción del usuario
function ensureAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioContext.createGain();
        masterGain.gain.value = masterVolume;
        masterGain.connect(audioContext.destination);
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

// Carga perezosa del buffer de audio
async function loadSoundBuffer(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    if (!sound) return null;
    if (sound.buffer) return sound.buffer;
    if (sound.loading) {
        // Esperar a que termine la carga en curso
        while (sound.loading) {
            await new Promise(r => setTimeout(r, 50));
        }
        return sound.buffer;
    }
    sound.loading = true;
    try {
        const response = await fetch(sound.src);
        const arrayBuffer = await response.arrayBuffer();
        const buffer = await audioContext.decodeAudioData(arrayBuffer);
        sound.buffer = buffer;
        return buffer;
    } catch (error) {
        console.error(`Error cargando ${soundId}:`, error);
        sound.buffer = null;
        return null;
    } finally {
        sound.loading = false;
    }
}

// Inicia el loop con crossfade para un sonido
function startSoundLoop(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    if (!sound || !sound.buffer || sound.isPlaying) return;

    const gainNode = audioContext.createGain();
    gainNode.gain.value = sound.volume * masterVolume;
    gainNode.connect(masterGain);

    const scheduleNext = (buffer, offset = 0) => {
        if (!sound.isPlaying) return;
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(gainNode);
        const duration = buffer.duration;
        const startTime = audioContext.currentTime + offset;
        source.start(startTime, 0, duration);
        // Programar el siguiente con crossfade
        const nextStartTime = startTime + duration - CROSSFADE_DURATION;
        const delay = nextStartTime - audioContext.currentTime;
        if (delay > 0) {
            sound.crossfadeTimeout = setTimeout(() => {
                if (sound.isPlaying) {
                    scheduleNext(buffer);
                }
            }, delay * 1000);
        } else {
            scheduleNext(buffer);
        }
        // Guardar referencia para poder pararlo
        if (!soundSources.has(soundId)) {
            soundSources.set(soundId, { current: source, gainNode, crossfadeTimeout: null });
        } else {
            const entry = soundSources.get(soundId);
            entry.current = source;
            entry.crossfadeTimeout = sound.crossfadeTimeout;
        }
    };

    scheduleNext(sound.buffer);
    sound.isPlaying = true;
}

// Para el loop de un sonido con fade-out suave
function stopSoundLoop(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    const entry = soundSources.get(soundId);
    if (!entry) {
        if (sound) sound.isPlaying = false;
        return;
    }
    const { current, gainNode, crossfadeTimeout } = entry;
    // Cancelar próximo crossfade
    if (crossfadeTimeout) clearTimeout(crossfadeTimeout);
    // Fade-out rápido (0.1s) y parar
    const now = audioContext.currentTime;
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.linearRampToValueAtTime(0, now + 0.1);
    if (current) {
        current.stop(now + 0.1);
    }
    soundSources.delete(soundId);
    if (sound) sound.isPlaying = false;
}

// Actualiza volumen de un sonido individual
function updateSoundGain(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    const entry = soundSources.get(soundId);
    if (entry && sound) {
        entry.gainNode.gain.value = sound.volume * masterVolume;
    }
}

// Actualiza master volume
function updateMasterGain() {
    if (masterGain) {
        masterGain.gain.value = masterVolume;
    }
}

// Para todos los sonidos
function stopAllSounds() {
    soundSources.forEach((entry, soundId) => {
        const { gainNode, crossfadeTimeout } = entry;
        if (crossfadeTimeout) clearTimeout(crossfadeTimeout);
        const now = audioContext.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.linearRampToValueAtTime(0, now + 0.1);
        if (entry.current) {
            entry.current.stop(now + 0.1);
        }
    });
    soundSources.clear();
    sounds.forEach(s => s.isPlaying = false);
}

function renderSounds() {
    const grid = document.getElementById("soundGrid");
    grid.innerHTML = "";

    sounds.forEach((sound, index) => {
        const card = document.createElement("article");
        const isLoading = sound.loading && !sound.buffer;
        card.className = `sound-card${sound.isPlaying ? " active" : ""}${isLoading ? " loading" : ""}`;
        card.innerHTML = `
            <button class="sound-icon" type="button" aria-label="${sound.isPlaying ? "Pausar" : "Activar"} ${sound.name}" ${isLoading ? "disabled" : ""}>
                ${soundIcons[sound.id]}
                ${isLoading ? '<span class="loading-spinner" aria-hidden="true"></span>' : ''}
            </button>
            <div class="sound-title">${sound.name}</div>
            <input class="sound-volume" type="range" min="0" max="1" step="0.01" value="${sound.volume}" aria-label="Volumen de ${sound.name}" ${isLoading ? "disabled" : ""}>
        `;

        card.querySelector(".sound-icon").addEventListener("click", () => toggleSound(index));
        card.querySelector(".sound-title").addEventListener("click", () => toggleSound(index));
        card.querySelector(".sound-volume").addEventListener("input", event => changeSoundVolume(index, event.target.value));
        grid.appendChild(card);
    });

    updateMasterStatus();
}

async function toggleSound(index) {
    const sound = sounds[index];
    if (!sound) return;

    ensureAudioContext();

    if (sound.isPlaying) {
        stopSoundLoop(sound.id);
    } else {
        // Cargar buffer si no está cargado
        if (!sound.buffer) {
            renderSounds(); // Mostrar estado loading
            const buffer = await loadSoundBuffer(sound.id);
            if (!buffer) {
                alert("No se pudo cargar el sonido.");
                renderSounds();
                return;
            }
        }
        startSoundLoop(sound.id);
    }

    isMasterPlaying = sounds.some(item => item.isPlaying);
    updateMasterButton();
    renderSounds();
}

async function toggleMasterPlay() {
    const hasActiveSounds = sounds.some(sound => sound.isPlaying);

    if (!hasActiveSounds && !isMasterPlaying) {
        alert("Selecciona al menos un sonido antes de usar el botón Play.");
        updateMasterButton();
        updateMasterStatus();
        return;
    }

    ensureAudioContext();

    if (isMasterPlaying) {
        stopAllSounds();
        isMasterPlaying = false;
    } else {
        const selectedSounds = sounds.filter(sound => sound.isPlaying);

        if (selectedSounds.length === 0) {
            alert("Selecciona al menos un sonido antes de usar el botón Play.");
            updateMasterButton();
            updateMasterStatus();
            return;
        }

        // Cargar buffers que falten
        const soundsToLoad = selectedSounds.filter(s => !s.buffer);
        for (const sound of soundsToLoad) {
            renderSounds(); // Mostrar loading
            await loadSoundBuffer(sound.id);
        }

        // Iniciar todos los sonidos seleccionados
        for (const sound of selectedSounds) {
            if (sound.buffer) {
                startSoundLoop(sound.id);
            }
        }
        isMasterPlaying = true;
    }

    updateMasterButton();
    renderSounds();
}

function changeSoundVolume(index, value) {
    const sound = sounds[index];
    if (!sound) return;
    sound.volume = Number(value);
    updateSoundGain(sound.id);
}

function updateMasterVolume(value) {
    masterVolume = Number(value);
    updateMasterGain();
}

function updateMasterButton() {
    const button = document.getElementById("masterPlayBtn");
    button.innerHTML = isMasterPlaying
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>';
    const hasSelectedSounds = sounds.some(sound => sound.isPlaying);
    button.disabled = !hasSelectedSounds;
    button.setAttribute("aria-disabled", String(!hasSelectedSounds));
    button.setAttribute("aria-label", isMasterPlaying ? "Pausar todos los sonidos" : "Reproducir todos los sonidos");
    document.getElementById("masterStatusText").textContent = isMasterPlaying ? "Reproducir" : "Pausado";
}

function updateMasterStatus() {
    const activeCount = sounds.filter(sound => sound.isPlaying).length;
    document.getElementById("activeCountText").textContent = `${activeCount} de ${sounds.length} activos`;
    document.getElementById("masterStatusText").textContent = activeCount > 0 ? "Reproducir" : "Pausado";
}

// Temporizador de apagado.
function startCustomTimer(minutesValue, event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const minutes = Number(String(minutesValue ?? '').trim());

    if (!Number.isFinite(minutes) || minutes <= 0) {
        alert("Ingresa una cantidad válida de minutos.");
        return;
    }

    cancelTimer();
    timerEndTime = Date.now() + minutes * 60 * 1000;
    document.getElementById("timerCountdown").classList.remove("hidden");
    document.getElementById("cancelTimerBtn").classList.remove("hidden");
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        const remaining = timerEndTime - Date.now();
        if (remaining <= 0) {
            cancelTimer();
            if (isMasterPlaying) {
                stopAllSounds();
                isMasterPlaying = false;
                updateMasterButton();
                renderSounds();
            }
        } else {
            updateTimerDisplay();
        }
    }, 1000);
}

function updateTimerDisplay() {
    if (!timerEndTime) return;
    const remaining = Math.max(0, timerEndTime - Date.now());
    const totalSeconds = Math.ceil(remaining / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    document.getElementById("timerCountdown").textContent = `${hours}:${minutes}:${seconds}`;
}

function cancelTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerEndTime = null;
    document.getElementById("timerCountdown").classList.add("hidden");
    document.getElementById("cancelTimerBtn").classList.add("hidden");
    // Reset circular timer
    totalTimerMinutes = 0;
    updateCircularTimerDisplay(0);
}

// Circular timer logic
const RADIUS = 125;
const CENTER = 140;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const MAX_MINUTES = 12 * 60;
const SNAP_STEP = 5;

let totalTimerMinutes = 0;
let isDraggingTimer = false;

function initCircularTimer() {
    const hourMarks = document.getElementById('hourMarks');
    if (!hourMarks) return;
    // Dibujar 12 marcas de hora
    for (let h = 0; h < 12; h++) {
        const angle = (h / 12) * 2 * Math.PI;
        const x1 = CENTER + Math.cos(angle) * (RADIUS - 8);
        const y1 = CENTER + Math.sin(angle) * (RADIUS - 8);
        const x2 = CENTER + Math.cos(angle) * (RADIUS + 4);
        const y2 = CENTER + Math.sin(angle) * (RADIUS + 4);
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', x2); line.setAttribute('y2', y2);
        hourMarks.appendChild(line);
    }

    const svg = document.querySelector('.timer-svg');
    const hand = document.getElementById('timerHand');

    // Estado para tracking de rotaciones
    let lastAngle = null;
    let rotationCount = 0;

    function getAngleFromEvent(e) {
        const rect = svg.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return Math.atan2(clientY - cy, clientX - cx);
    }

    function angleToMinutesInHour(angle) {
        let deg = (angle * 180 / Math.PI + 90) % 360;
        if (deg < 0) deg += 360;
        const rawMinutes = (deg / 360) * 60;
        return Math.round(rawMinutes / SNAP_STEP) * SNAP_STEP;
    }

    function minutesToAngle(minutes) {
        const deg = (minutes % 60) / 60 * 360 - 90;
        return deg * Math.PI / 180;
    }

    function onDrag(e) {
        if (!isDraggingTimer) return;
        e.preventDefault();
        const angle = getAngleFromEvent(e);
        const minutesInHour = angleToMinutesInHour(angle);

        // Detectar rotaciones completas comparando con ángulo anterior
        if (lastAngle !== null) {
            let diff = angle - lastAngle;
            // Normalizar a [-PI, PI]
            while (diff <= -Math.PI) diff += 2 * Math.PI;
            while (diff > Math.PI) diff -= 2 * Math.PI;

            // Si hay un salto grande (> 180°), es una rotación completa
            if (diff > Math.PI - 0.1) {
                rotationCount--;
            } else if (diff < -Math.PI + 0.1) {
                rotationCount++;
            }
        }
        lastAngle = angle;

        // Calcular minutos totales: rotaciones * 60 + minutos en hora actual
        let totalMinutes = rotationCount * 60 + minutesInHour;
        totalMinutes = Math.max(0, Math.min(MAX_MINUTES, totalMinutes));

        totalTimerMinutes = totalMinutes;
        hand.style.transform = `rotate(${minutesToAngle(totalMinutes)}rad)`;
        updateCircularTimerDisplay(totalTimerMinutes);
    }

    function onStart(e) {
        isDraggingTimer = true;
        svg.style.cursor = 'grabbing';
        // Inicializar último ángulo
        lastAngle = getAngleFromEvent(e);
        // Calcular rotaciones iniciales basado en valor actual
        rotationCount = Math.floor(totalTimerMinutes / 60);
    }
    function onEnd() {
        isDraggingTimer = false;
        svg.style.cursor = 'grab';
        lastAngle = null;
    }

    svg.addEventListener('mousedown', onStart);
    svg.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('touchmove', onDrag, { passive: false });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);

    // Teclado
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp') { totalTimerMinutes = Math.min(MAX_MINUTES, totalTimerMinutes + (e.shiftKey ? 60 : 5)); }
        else if (e.key === 'ArrowDown') { totalTimerMinutes = Math.max(0, totalTimerMinutes - (e.shiftKey ? 60 : 5)); }
        else return;
        hand.style.transform = `rotate(${minutesToAngle(totalTimerMinutes)}rad)`;
        updateCircularTimerDisplay(totalTimerMinutes);
        // Actualizar rotationCount para coherencia
        rotationCount = Math.floor(totalTimerMinutes / 60);
    });
}

function updateCircularTimerDisplay(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const hoursVal = document.getElementById('hoursVal');
    const minsVal = document.getElementById('minsVal');
    const progressCircle = document.getElementById('progressCircle');
    if (hoursVal) hoursVal.textContent = h;
    if (minsVal) minsVal.textContent = m;
    if (progressCircle) {
        const progress = minutes / MAX_MINUTES;
        progressCircle.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
    }
}

// Mezclas guardadas localmente en el navegador.
function savePreset() {
    const input = document.getElementById("presetNameInput");
    const name = input.value.trim();
    if (!name) {
        alert("Escribe un nombre para guardar esta mezcla.");
        return;
    }

    const presets = JSON.parse(localStorage.getItem("musica_para_dormir_presets") || "{}");
    presets[name] = sounds.map(sound => ({ id: sound.id, isPlaying: sound.isPlaying, volume: sound.volume }));
    localStorage.setItem("musica_para_dormir_presets", JSON.stringify(presets));
    input.value = "";
    loadPresets();
}

async function applyPreset(name) {
    const presets = JSON.parse(localStorage.getItem("musica_para_dormir_presets") || "{}");
    const preset = presets[name];
    if (!preset) return;

    // Parar todo primero
    stopAllSounds();

    // Aplicar volúmenes y estados
    for (const sound of sounds) {
        const saved = preset.find(item => item.id === sound.id);
        if (!saved) continue;
        sound.volume = saved.volume;
        if (saved.isPlaying) {
            if (!sound.buffer) {
                await loadSoundBuffer(sound.id);
            }
            if (sound.buffer) {
                startSoundLoop(sound.id);
            }
        }
    }

    isMasterPlaying = sounds.some(sound => sound.isPlaying);
    updateMasterButton();
    updateMasterGain();
    renderSounds();
}

function deletePreset(event, name) {
    event.stopPropagation();
    const presets = JSON.parse(localStorage.getItem("musica_para_dormir_presets") || "{}");
    delete presets[name];
    localStorage.setItem("musica_para_dormir_presets", JSON.stringify(presets));
    loadPresets();
}

function loadPresets() {
    const container = document.getElementById("presetsContainer");
    const presets = JSON.parse(localStorage.getItem("musica_para_dormir_presets") || "{}");
    container.innerHTML = "";

    const names = Object.keys(presets);
    if (names.length === 0) {
        container.innerHTML = '<span style="color:#64748b;font-size:.75rem;font-style:italic">No tienes mezclas guardadas todavía.</span>';
        return;
    }

    names.forEach(name => {
        const badge = document.createElement("div");
        badge.className = "preset-badge";

        const nameButton = document.createElement("button");
        nameButton.type = "button";
        nameButton.textContent = name;
        nameButton.addEventListener("click", () => applyPreset(name));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "×";
        deleteButton.title = `Eliminar ${name}`;
        deleteButton.addEventListener("click", event => deletePreset(event, name));

        badge.append(nameButton, deleteButton);
        container.appendChild(badge);
    });
}

// Conecta los controles una sola vez al cargar la página.
document.getElementById("masterPlayBtn").addEventListener("click", toggleMasterPlay);
document.getElementById("masterVolume").addEventListener("input", event => updateMasterVolume(event.target.value));
document.getElementById("startTimerBtn").addEventListener("click", (e) => startCustomTimer(totalTimerMinutes, e));
document.getElementById("cancelTimerBtn").addEventListener("click", cancelTimer);
document.getElementById("savePresetBtn").addEventListener("click", savePreset);

let circularTimerInited = false;
document.getElementById("openTimerBtn").addEventListener("click", () => {
    document.getElementById("timerModal").classList.remove("hidden");
    if (!circularTimerInited) {
        initCircularTimer();
        circularTimerInited = true;
    }
});

document.getElementById("openPresetsBtn").addEventListener("click", () => {
    document.getElementById("presetsModal").classList.remove("hidden");
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.closeModal).classList.add("hidden");
    });
});

document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", event => {
        if (event.target === backdrop) backdrop.classList.add("hidden");
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach(modal => modal.classList.add("hidden"));
    }
});

renderSounds();
loadPresets();
updateMasterButton();
