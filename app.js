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
    { id: "naturaleza", name: "Naturaleza", src: "Sonidos/naturaleza.mp3", volume: 0.5 },
    { id: "hz_174", name: "174 Hz", src: "Sonidos/174 hz.mp3", volume: 0.5 },
    { id: "hz_285", name: "285 Hz", src: "Sonidos/285 hz.mp3", volume: 0.5 },
    { id: "hz_396", name: "396 Hz", src: "Sonidos/396 hz.mp3", volume: 0.5 },
    { id: "hz_432", name: "432 Hz", src: "Sonidos/432 hz.mp3", volume: 0.5 },
    { id: "hz_440", name: "440 Hz", src: "Sonidos/440 hz.mp3", volume: 0.5 },
    { id: "hz_528", name: "528 Hz", src: "Sonidos/528 hz.mp3", volume: 0.5 },
    { id: "hz_777", name: "777 Hz", src: "Sonidos/777 hz.mp3", volume: 0.5 },
    { id: "ondas_delta", name: "Ondas delta", src: "Sonidos/ondas delta.mp3", volume: 0.5 },
    { id: "ondas_theta", name: "Ondas theta", src: "Sonidos/ondas theta.mp3", volume: 0.5 },
    { id: "cuenco_tibetano", name: "Cuenco tibetano", src: "Sonidos/cuenco tibetano.mp3", volume: 0.5 },
    { id: "angeles", name: "Ángeles", src: "Sonidos/angeles.mp3", volume: 0.5 },
    { id: "meditacion", name: "Meditación", src: "Sonidos/meditacion.mp3", volume: 0.5 }
];

let masterVolume = 0.8;
let isMasterPlaying = false;

// Web Audio API
let audioContext = null;
let masterGain = null;
const soundBuffers = new Map(); // id -> AudioBuffer
const soundSources = new Map(); // id -> { gainNode, sources, nextStartTime, scheduler, stopped, fade }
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
    naturaleza: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7z"/><path d="M16 14v-6M12 10h8M10 14h12"/></svg>',
    hz_174: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12 5v9a4 4 0 0 0 8 0V5"/><path d="M16 18v8M12 26h8"/><path d="M7 9c-3 4-3 9 0 13M25 9c3 4 3 9 0 13"/></svg>',
    hz_285: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12 6v8a4 4 0 0 0 8 0V6"/><path d="M16 18v8M12 26h8"/><path d="M8 10c-2 3-2 7 0 10M24 10c2 3 2 7 0 10"/><path d="M5 7c-3 5-3 11 0 16M27 7c3 5 3 11 0 16"/></svg>',
    hz_396: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12 12v6a4 4 0 0 0 8 0v-6"/><path d="M16 22v4M12 26h8"/><path d="M7 22c-4-5-4-13 1-18M25 22c4-5 4-13-1-18"/><path d="M6 15c-2-3-2-7 1-10M26 15c2-3 2-7-1-10"/></svg>',
    hz_432: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13"/><path d="M12 9v7a4 4 0 0 0 8 0V9"/><path d="M16 20v4M12 24h8"/></svg>',
    hz_440: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 6v8a4 4 0 0 0 8 0V6"/><path d="M13 18v8M9 26h8"/><path d="M24 7v13"/><circle cx="21.8" cy="20" r="2.2"/><path d="M24 7c2 .5 3.5 1.8 4 4"/></svg>',
    hz_528: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C10 23 4 19 4 13c0-4 3-7 7-7 2.3 0 4.2 1.2 5 3 .8-1.8 2.7-3 5-3 4 0 7 3 7 7 0 6-6 10-12 14z"/><path d="M6 15h5l2-4 3 8 2-4h8"/></svg>',
    hz_777: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="4.8" rx="5" ry="1.8"/><path d="M11 9v7a5 5 0 0 0 10 0V9"/><path d="M16 21v5M12 26h8"/><path d="M5 12l2 1M4.5 17h2M27 12l-2 1M27.5 17h-2"/></svg>',
    ondas_delta: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 16c4-10 8-10 12 0s8 10 12 0"/></svg>',
    ondas_theta: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 16c1.5-7 2.5-7 4 0s2.5 7 4 0 2.5-7 4 0 2.5 7 4 0 2.5-7 4 0 2.5 7 4 0"/></svg>',
    cuenco_tibetano: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 15h22c0 7-4 11-11 11S5 22 5 15z"/><path d="M23 5l-4 7.5"/><circle cx="18" cy="14" r="2"/><path d="M9 11c-2-2-2-5 0-7M6 11c-2-2-2-6 0-8"/></svg>',
    angeles: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="5" rx="4.5" ry="1.7"/><path d="M15 14C11 10 6 10 3 13c3 0 5 2 6 4-2 0-4 1-5 3 3-1 6 0 8 2 1-2 2-5 3-8zM17 14c4-4 9-4 12-1-3 0-5 2-6 4 2 0 4 1 5 3-3-1-6 0-8 2-1-2-2-5-3-8z"/><path d="M11 26c1-2.5 2-2.5 3 0s2 2.5 3 0 2-2.5 3 0"/></svg>',
    meditacion: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="7.5" r="3.2"/><path d="M16 11.5c-3 0-4 3-4.5 6.5-.2 1.5.5 3 2.5 3h4c2 0 2.7-1.5 2.5-3-.5-3.5-1.5-6.5-4.5-6.5z"/><path d="M11.5 14c-2.5 1.5-4.5 4.5-5 8M20.5 14c2.5 1.5 4.5 4.5 5 8"/><path d="M5 25.5c2-2 5-3.5 8-3.5 1.2 1.2 2.2 2.5 3 4 .8-1.5 1.8-2.8 3-4 3 0 6 1.5 8 3.5-2.5 2.3-6.5 3.5-11 3.5s-8.5-1.2-11-3.5z"/><path d="M6.5 6c-1.2 2-1.2 4 0 6M25.5 6c1.2 2 1.2 4 0 6"/></svg>'
};

// Inicializa estado de cada sonido
sounds.forEach(sound => {
    sound.isPlaying = false;
    sound.buffer = null;
    sound.loading = false;
    sound.loadPromise = null;
});

// Inicializa AudioContext en la primera interacción del usuario
function ensureAudioContext() {
    if (!audioContext) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        audioContext = new AudioCtx();
        masterGain = audioContext.createGain();
        masterGain.gain.value = masterVolume;
        masterGain.connect(audioContext.destination);
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    return audioContext;
}

// Carga perezosa del buffer de audio
async function loadSoundBuffer(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    if (!sound) return null;
    if (sound.buffer) return sound.buffer;
    if (sound.loadPromise) return sound.loadPromise;

    if (!ensureAudioContext()) return null;

    sound.loading = true;
    sound.loadPromise = (async () => {
        try {
            const response = await fetch(encodeURI(sound.src));
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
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
            sound.loadPromise = null;
        }
    })();
    return sound.loadPromise;
}

// Inicia el loop con crossfade para un sonido
function startSoundLoop(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    if (!sound || !sound.buffer || soundSources.has(soundId)) return;
    if (!ensureAudioContext()) return;
    if (audioContext.state === 'suspended') audioContext.resume();

    const entryGain = audioContext.createGain();
    entryGain.gain.value = sound.volume;
    entryGain.connect(masterGain);

    const duration = sound.buffer.duration;
    const fade = Math.min(CROSSFADE_DURATION, Math.max(0.08, duration / 4));

    const entry = {
        gainNode: entryGain,
        sources: new Set(),
        nextStartTime: audioContext.currentTime + 0.04,
        scheduler: null,
        stopped: false,
        fade
    };
    soundSources.set(soundId, entry);
    sound.isPlaying = true;

    const queueSource = when => {
        if (entry.stopped) return;
        const now = audioContext.currentTime;
        const startAt = Math.max(when, now + 0.03);
        const source = audioContext.createBufferSource();
        source.buffer = sound.buffer;

        const srcGain = audioContext.createGain();
        const g = srcGain.gain;
        g.setValueAtTime(0, startAt);
        g.linearRampToValueAtTime(1, startAt + fade);
        g.setValueAtTime(1, Math.max(startAt + fade + 0.001, startAt + duration - fade));
        g.linearRampToValueAtTime(0, startAt + duration);

        source.connect(srcGain);
        srcGain.connect(entryGain);
        source.start(startAt);
        source.stop(startAt + duration + 0.02);

        const record = { source, srcGain };
        entry.sources.add(record);
        source.onended = () => {
            entry.sources.delete(record);
            try { srcGain.disconnect(); } catch (e) { /* ya desconectado */ }
        };

        // El siguiente loop comienza antes de que termine, para el crossfade
        entry.nextStartTime = startAt + duration - fade;
    };

    const tick = () => {
        if (entry.stopped) return;
        const now = audioContext.currentTime;
        let guard = 0;
        while (entry.nextStartTime - now < 4 && guard < 8) {
            queueSource(entry.nextStartTime);
            guard++;
            if (entry.stopped) break;
        }
    };

    tick();
    entry.scheduler = setInterval(tick, 500);
}

// Para el loop de un sonido con fade-out suave
function stopSoundLoop(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    const entry = soundSources.get(soundId);
    if (!entry) {
        if (sound) sound.isPlaying = false;
        return;
    }
    entry.stopped = true;
    if (entry.scheduler) clearInterval(entry.scheduler);

    const now = audioContext.currentTime;
    const g = entry.gainNode.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(0, now + 0.15);

    entry.sources.forEach(({ source }) => {
        try { source.stop(now + 0.16); } catch (e) { /* ya detenido */ }
    });

    soundSources.delete(soundId);
    if (sound) sound.isPlaying = false;
    setTimeout(() => {
        try { entry.gainNode.disconnect(); } catch (e) { /* ya desconectado */ }
    }, 250);
}

// Actualiza volumen de un sonido individual
function updateSoundGain(soundId) {
    const sound = sounds.find(s => s.id === soundId);
    const entry = soundSources.get(soundId);
    if (entry && sound) {
        entry.gainNode.gain.value = sound.volume;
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
    Array.from(soundSources.keys()).forEach(soundId => stopSoundLoop(soundId));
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
            sound.loading = true;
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

// ===== TEMPORIZADOR CIRCULAR (copia exacta del archivo de referencia) =====

// Configuración
const CX = 160;
const CY = 160;
const RADIUS = 120;
const MAX_SECONDS = 12 * 3600;

// Estado del temporizador
let totalSeconds = 0;
let isRunning = false;
let timerInterval = null;
let isDragging = false;
let lastAngle = null;
let lastDragHours = 0;
let circularTimerInited = false;

// Elementos DOM
let clockSvg = null;
let tickMarksGroup = null;
let markerGroup = null;
let progressArc = null;
let hoursGlowRing = null;
let hourPulseRing = null;
let setupTimeDisplay = null;
let countdownDisplay = null;
let hoursDisplay = null;
let minutesDisplay = null;
let cdHours = null;
let cdMinutes = null;
let cdSeconds = null;
let startPauseBtn = null;
let cancelBtn = null;
let statusBanner = null;
let modalCard = null;

// Inicializa el temporizador circular
function initCircularTimer() {
    if (circularTimerInited) return;

    clockSvg = document.getElementById('clockSvg');
    tickMarksGroup = document.getElementById('tickMarks');
    markerGroup = document.getElementById('markerGroup');
    progressArc = document.getElementById('progressArc');
    hoursGlowRing = document.getElementById('hoursGlowRing');
    hourPulseRing = document.getElementById('hourPulseRing');
    setupTimeDisplay = document.getElementById('setupTimeDisplay');
    countdownDisplay = document.getElementById('countdownDisplay');
    hoursDisplay = document.getElementById('hoursDisplay');
    minutesDisplay = document.getElementById('minutesDisplay');
    cdHours = document.getElementById('cdHours');
    cdMinutes = document.getElementById('cdMinutes');
    cdSeconds = document.getElementById('cdSeconds');
    startPauseBtn = document.getElementById('startTimerBtn');
    cancelBtn = document.getElementById('cancelTimerBtn');
    statusBanner = document.getElementById('statusBanner');
    modalCard = document.getElementById('modalCard') || document.querySelector('.timer-modal-panel');

    if (!clockSvg || !markerGroup) return;

    // 1. Generar 12 marcas radiales
    createTickMarks();

    // 2. Eventos de arrastre en el marcador
    markerGroup.addEventListener('mousedown', startDrag);
    markerGroup.addEventListener('touchstart', startDrag, { passive: false });

    // 3. Eventos en el SVG para iniciar arrastre cerca del perímetro
    clockSvg.addEventListener('mousedown', onSvgMouseDown);
    clockSvg.addEventListener('touchstart', onSvgTouchStart, { passive: false });

    // 4. Eventos globales de movimiento/fin
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('touchmove', handleDragMove, { passive: false });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);

    // 5. Botones
    startPauseBtn.addEventListener('click', toggleTimer);
    cancelBtn.addEventListener('click', resetTimer);

    // 6. UI inicial
    updateTimerUI();

    circularTimerInited = true;
}

// Genera las 12 marcas radiales
function createTickMarks() {
    tickMarksGroup.innerHTML = '';
    for (let i = 0; i < 12; i++) {
        const angleDeg = i * 30;
        const angleRad = (angleDeg - 90) * (Math.PI / 180);
        const innerR = RADIUS - 7;
        const outerR = RADIUS + 7;

        const x1 = CX + innerR * Math.cos(angleRad);
        const y1 = CY + innerR * Math.sin(angleRad);
        const x2 = CX + outerR * Math.cos(angleRad);
        const y2 = CY + outerR * Math.sin(angleRad);

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1.toFixed(2));
        line.setAttribute('y1', y1.toFixed(2));
        line.setAttribute('x2', x2.toFixed(2));
        line.setAttribute('y2', y2.toFixed(2));
        line.setAttribute('stroke', i === 0 ? '#cbd5e1' : '#8596ad');
        line.setAttribute('stroke-width', i === 0 ? '2.5' : '2');
        line.setAttribute('stroke-linecap', 'round');
        tickMarksGroup.appendChild(line);
    }
}

// Polar a cartesiano (grados, 0° = arriba)
function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = (angleDeg - 90) * (Math.PI / 180);
    return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
    };
}

// Path SVG para arco de progreso
function describeArc(cx, cy, r, startAngle, endAngle) {
    if (endAngle <= startAngle) return '';
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

// Actualiza la interfaz visual según totalSeconds
function updateTimerUI() {
    const clampedSeconds = Math.max(0, Math.min(MAX_SECONDS, Math.round(totalSeconds)));
    const hours = Math.floor(clampedSeconds / 3600);
    const minutes = Math.floor((clampedSeconds % 3600) / 60);
    const seconds = clampedSeconds % 60;

    // Textos setup
    hoursDisplay.textContent = hours;
    minutesDisplay.textContent = minutes;

    // Textos countdown
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMinutes.textContent = String(minutes).padStart(2, '0');
    cdSeconds.textContent = String(seconds).padStart(2, '0');

    // Alternar vistas
    if (isRunning) {
        setupTimeDisplay.classList.add('hidden');
        countdownDisplay.classList.remove('hidden');
        countdownDisplay.classList.add('flex');
    } else {
        countdownDisplay.classList.add('hidden');
        countdownDisplay.classList.remove('flex');
        setupTimeDisplay.classList.remove('hidden');
    }

    // Ángulo actual en la vuelta (0-360°)
    let currentTurnSeconds = totalSeconds % 3600;
    if (totalSeconds === MAX_SECONDS) currentTurnSeconds = 3600;
    const angleDeg = (currentTurnSeconds / 3600) * 360;

    // Posicionar y rotar el marcador
    const markerAngle = angleDeg % 360;
    const markerPos = polarToCartesian(CX, CY, RADIUS, markerAngle);
    markerGroup.setAttribute(
        'transform',
        `translate(${markerPos.x.toFixed(2)}, ${markerPos.y.toFixed(2)}) rotate(${markerAngle.toFixed(2)})`
    );

    // Arco de progreso
    if (hours > 0 && currentTurnSeconds === 0) {
        progressArc.setAttribute('d', '');
        hoursGlowRing.setAttribute('stroke-opacity', '0.45');
    } else {
        const arcAngle = Math.min(angleDeg, 359.9);
        progressArc.setAttribute('d', describeArc(CX, CY, RADIUS, 0, arcAngle));
        hoursGlowRing.setAttribute('stroke-opacity', hours > 0 ? '0.25' : '0');
    }

    // Botón iniciar deshabilitado si 0
    if (totalSeconds === 0 && !isRunning) {
        startPauseBtn.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
        startPauseBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }

    updateMainTimerWidget();
}

// Texto de cuenta atrás con formato HH:MM:SS
function getCountdownText() {
    const s = Math.max(0, Math.min(MAX_SECONDS, Math.round(totalSeconds)));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

// Muestra la cuenta atrás flotante en la página principal cuando el popup está cerrado
function updateMainTimerWidget() {
    const modal = document.getElementById('timerModal');
    const widget = document.getElementById('miniTimer');
    if (!modal || !widget) return;
    const shouldShow = isRunning && modal.classList.contains('hidden');
    widget.classList.toggle('hidden', !shouldShow);
    if (shouldShow) {
        const text = document.getElementById('miniTimerText');
        if (text) text.textContent = getCountdownText();
    }
}

// Mensaje temporal en pantalla
let toastTimeout = null;
function showToast(message) {
    const toast = document.getElementById('toastMessage');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Obtiene ángulo en grados [0, 360) desde evento
function getAngleFromEvent(evt) {
    const rect = clockSvg.getBoundingClientRect();
    const point = evt.touches && evt.touches.length > 0 ? evt.touches[0] : evt;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = point.clientX - centerX;
    const dy = point.clientY - centerY;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    return deg;
}

// Inicia arrastre
function startDrag(evt) {
    if (evt.stopPropagation) evt.stopPropagation();
    hideBanner();
    if (modalCard) modalCard.classList.remove('timer-finished');

    if (isRunning) {
        pauseTimer();
    }

    isDragging = true;
    markerGroup.classList.add('dragging');
    lastAngle = getAngleFromEvent(evt);
    handleDragMove(evt, true);
    if (evt.cancelable) evt.preventDefault();
}

// Maneja movimiento de arrastre
function handleDragMove(evt, isInitial) {
    if (!isDragging) return;
    const currentAngle = getAngleFromEvent(evt);

    if (isInitial === true) {
        const currentHours = Math.floor(totalSeconds / 3600);
        const newMinutes = Math.round((currentAngle / 360) * 60) % 60;
        totalSeconds = Math.min(MAX_SECONDS, currentHours * 3600 + newMinutes * 60);
        lastDragHours = Math.floor(totalSeconds / 3600);
        lastAngle = currentAngle;
        updateTimerUI();
        return;
    }

    // Detectar cruce por 0°/360° para sumar/restar horas
    let deltaAngle = currentAngle - lastAngle;
    if (deltaAngle > 180) {
        deltaAngle -= 360; // Antihorario
    } else if (deltaAngle < -180) {
        deltaAngle += 360; // Horario
    }

    const deltaSeconds = (deltaAngle / 360) * 3600;
    totalSeconds += deltaSeconds;

    if (totalSeconds < 0) totalSeconds = 0;
    if (totalSeconds > MAX_SECONDS) totalSeconds = MAX_SECONDS;

    // Pulso exterior al sumar una hora
    const newHours = Math.floor(totalSeconds / 3600);
    if (newHours > lastDragHours) triggerHourPulse();
    lastDragHours = newHours;

    lastAngle = currentAngle;
    updateTimerUI();
    if (evt.cancelable) evt.preventDefault();
}

// Pulso de luz en la circunferencia al sumar una hora
function triggerHourPulse() {
    if (!hourPulseRing) return;
    hourPulseRing.classList.remove('pulse');
    void hourPulseRing.getBoundingClientRect();
    hourPulseRing.classList.add('pulse');
}

// Termina arrastre
function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    lastAngle = null;
    markerGroup.classList.remove('dragging');
    // Redondear al minuto más cercano
    totalSeconds = Math.round(totalSeconds / 60) * 60;
    updateTimerUI();
}

// Click en SVG cerca del perímetro inicia arrastre
function onSvgMouseDown(evt) {
    const rect = clockSvg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(evt.clientX - cx, evt.clientY - cy);
    const scaledRadius = (RADIUS / 320) * rect.width;
    if (Math.abs(dist - scaledRadius) < 28) {
        startDrag(evt);
    }
}

function onSvgTouchStart(evt) {
    if (!evt.touches || evt.touches.length === 0) return;
    const rect = clockSvg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const touch = evt.touches[0];
    const dist = Math.hypot(touch.clientX - cx, touch.clientY - cy);
    const scaledRadius = (RADIUS / 320) * rect.width;
    if (Math.abs(dist - scaledRadius) < 32) {
        startDrag(evt);
    }
}

// Inicia / pausa temporizador
function toggleTimer() {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    if (totalSeconds <= 0) return;
    hideBanner();
    modalCard.classList.remove('timer-finished');
    isRunning = true;
    startPauseBtn.textContent = 'Pausar';
    startPauseBtn.classList.remove('button-primary');
    startPauseBtn.classList.add('running');

    timerInterval = setInterval(() => {
        if (totalSeconds > 1) {
            totalSeconds -= 1;
            updateTimerUI();
        } else {
            finishTimer();
        }
    }, 1000);
    updateTimerUI();
}

function pauseTimer() {
    isRunning = false;
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    startPauseBtn.textContent = 'Iniciar';
    startPauseBtn.classList.remove('running');
    startPauseBtn.classList.add('button-primary');
    updateTimerUI();
}

function finishTimer() {
    pauseTimer();
    totalSeconds = 0;
    updateTimerUI();
    showBanner('¡Temporizador finalizado! Reproducción apagada.');
    modalCard.classList.add('timer-finished');
    playFinishSound();

    // Apagar reproducción
    if (isMasterPlaying) {
        stopAllSounds();
        isMasterPlaying = false;
        updateMasterButton();
        renderSounds();
    }
}

function resetTimer() {
    pauseTimer();
    hideBanner();
    modalCard.classList.remove('timer-finished');
    totalSeconds = 0;
    updateTimerUI();
}

function showBanner(msg) {
    statusBanner.textContent = msg;
    statusBanner.classList.remove('hidden');
}

function hideBanner() {
    statusBanner.classList.add('hidden');
}

// Sonido de finalización (Web Audio API)
function playFinishSound() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
        const now = ctx.currentTime;

        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.25);

            gain.gain.setValueAtTime(0.001, now + idx * 0.25);
            gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.25 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.25 + 0.9);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now + idx * 0.25);
            osc.stop(now + idx * 0.25 + 0.95);
        });
    } catch (e) {
        // Ignorar si el navegador bloquea el audio
    }
}

// Funciones compatibilidad con código existente
function startCustomTimer(minutesValue, event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const minutes = Number(String(minutesValue ?? '').trim());
    if (!Number.isFinite(minutes) || minutes <= 0) return;

    totalSeconds = minutes * 60;
    if (totalSeconds > MAX_SECONDS) totalSeconds = MAX_SECONDS;
    updateTimerUI();
    startTimer();
}

function cancelTimer() {
    resetTimer();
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
// startTimerBtn y cancelTimerBtn se conectan dentro de initCircularTimer()
document.getElementById("savePresetBtn").addEventListener("click", savePreset);

document.getElementById("openTimerBtn").addEventListener("click", () => {
    document.getElementById("timerModal").classList.remove("hidden");
    initCircularTimer();
    updateMainTimerWidget();
});

document.getElementById("openPresetsBtn").addEventListener("click", () => {
    document.getElementById("presetsModal").classList.remove("hidden");
});

document.getElementById("miniTimerCancelBtn").addEventListener("click", () => {
    resetTimer();
    showToast("Temporizador anulado");
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById(button.dataset.closeModal).classList.add("hidden");
        updateMainTimerWidget();
    });
});

document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", event => {
        if (event.target === backdrop) {
            backdrop.classList.add("hidden");
            updateMainTimerWidget();
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach(modal => modal.classList.add("hidden"));
        updateMainTimerWidget();
    }
});

renderSounds();
loadPresets();
updateMasterButton();
