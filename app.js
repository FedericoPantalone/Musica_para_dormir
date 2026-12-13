// Configuración principal de los sonidos disponibles.
// Las rutas apuntan una sola vez a los MP3 originales de la carpeta Sonidos.
const sounds = [
    { id: "campanas", name: "Campanas", emoji: "🔔", src: "Sonidos/campanas.mp3", volume: 0.5 },
    { id: "didgerido", name: "Didgerido", emoji: "🪈", src: "Sonidos/didgerido.mp3", volume: 0.5 },
    { id: "fogata", name: "Fogata", emoji: "🔥", src: "Sonidos/fogata.mp3", volume: 0.5 },
    { id: "fuego", name: "Fuego", emoji: "🔥", src: "Sonidos/fuego.mp3", volume: 0.5 },
    { id: "handpan", name: "Handpan", emoji: "🥁", src: "Sonidos/handpan.mp3", volume: 0.5 },
    { id: "mar", name: "Mar", emoji: "🌊", src: "Sonidos/mar.mp3", volume: 0.5 },
    { id: "gato", name: "Gato", emoji: "🐈", src: "Sonidos/ronroneo.mp3", volume: 0.5 },
    { id: "tormenta", name: "Tormenta", emoji: "🌧️", src: "Sonidos/tormenta.mp3", volume: 0.5 },
    { id: "monje", name: "Monje", emoji: "🧘", src: "Sonidos/monje.mp3", volume: 0.5 },
    { id: "marron", name: "Sonido marrón", emoji: "🟤", src: "Sonidos/sonido marron.mp3", volume: 0.5 },
    { id: "blanco", name: "Sonido blanco", emoji: "⚪", src: "Sonidos/sonido blanco.mp3", volume: 0.5 },
    { id: "olas", name: "Olas", emoji: "🌊", src: "Sonidos/olas.mp3", volume: 0.5 },
    { id: "caja", name: "Caja musical", emoji: "🎵", src: "Sonidos/caja musical.mp3", volume: 0.5 },
    { id: "lluvia_techo", name: "Lluvia en techo", emoji: "🏠", src: "Sonidos/lluvia en techo.mp3", volume: 0.5 },
    { id: "viento", name: "Viento", emoji: "💨", src: "Sonidos/viento.mp3", volume: 0.5 },
    { id: "lechuza", name: "Lechuza", emoji: "🦉", src: "Sonidos/lechuza.mp3", volume: 0.5 },
    { id: "grillo", name: "Grillo", emoji: "🦗", src: "Sonidos/grillo.mp3", volume: 0.5 },
    { id: "bajo_agua", name: "Bajo el agua", emoji: "🐠", src: "Sonidos/bajo el agua.mp3", volume: 0.5 },
    { id: "piano", name: "Piano", emoji: "🎹", src: "Sonidos/piano.mp3", volume: 0.5 }
];

let masterVolume = 0.8;
let isMasterPlaying = false;
let timerEndTime = null;
let timerInterval = null;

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
    piano: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="8" rx="2" width="24" height="18"/><path d="M9 8v18M14 8v18M19 8v18M24 8v18M11 8v11M16 8v11M21 8v11"/></svg>'
};

// Inicializa cada pista con reproducción continua y volumen individual.
sounds.forEach(sound => {
    sound.audio = new Audio(sound.src);
    sound.audio.loop = true;
    sound.audio.preload = "metadata";
    sound.audio.volume = sound.volume * masterVolume;
    sound.isPlaying = false;
});

function renderSounds() {
    const grid = document.getElementById("soundGrid");
    grid.innerHTML = "";

    sounds.forEach((sound, index) => {
        const card = document.createElement("article");
        card.className = `sound-card${sound.isPlaying ? " active" : ""}`;
        card.innerHTML = `
            <button class="sound-icon" type="button" aria-label="${sound.isPlaying ? "Pausar" : "Activar"} ${sound.name}">
                ${soundIcons[sound.id]}
            </button>
            <div class="sound-title">${sound.name}</div>
            <input class="sound-volume" type="range" min="0" max="1" step="0.01" value="${sound.volume}" aria-label="Volumen de ${sound.name}">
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

    if (sound.isPlaying) {
        sound.audio.pause();
        sound.isPlaying = false;
    } else {
        try {
            await sound.audio.play();
            sound.isPlaying = true;
        } catch (error) {
            console.error("No se pudo reproducir el audio:", error);
            alert("El navegador no pudo iniciar este audio. Pulsa nuevamente para intentarlo.");
        }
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

    if (isMasterPlaying) {
        sounds.forEach(sound => {
            if (sound.isPlaying) {
                sound.audio.pause();
            }
        });
        isMasterPlaying = false;
    } else {
        const selectedSounds = sounds.filter(sound => sound.isPlaying);

        if (selectedSounds.length === 0) {
            alert("Selecciona al menos un sonido antes de usar el botón Play.");
            updateMasterButton();
            updateMasterStatus();
            return;
        }

        const results = await Promise.all(selectedSounds.map(async sound => {
            try {
                await sound.audio.play();
                sound.isPlaying = true;
                return true;
            } catch (error) {
                console.error(`No se pudo reproducir "${sound.name}":`, error);
                return false;
            }
        }));
        isMasterPlaying = results.some(Boolean);
    }

    updateMasterButton();
    renderSounds();
}

function changeSoundVolume(index, value) {
    const sound = sounds[index];
    if (!sound) return;
    sound.volume = Number(value);
    sound.audio.volume = sound.volume * masterVolume;
}

function updateMasterVolume(value) {
    masterVolume = Number(value);
    sounds.forEach(sound => {
        sound.audio.volume = sound.volume * masterVolume;
    });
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
function startCustomTimer(minutesValue) {
    const input = document.getElementById("customTimerMinutes");
    const minutes = Number(minutesValue ?? input.value);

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
            if (isMasterPlaying) toggleMasterPlay();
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
    document.getElementById("customTimerMinutes").value = "";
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

function applyPreset(name) {
    const presets = JSON.parse(localStorage.getItem("musica_para_dormir_presets") || "{}");
    const preset = presets[name];
    if (!preset) return;

    sounds.forEach(sound => {
        const saved = preset.find(item => item.id === sound.id);
        if (!saved) return;
        sound.volume = saved.volume;
        sound.audio.volume = sound.volume * masterVolume;
        if (saved.isPlaying) {
            sound.audio.play().then(() => { sound.isPlaying = true; }).catch(console.error);
        } else {
            sound.audio.pause();
            sound.isPlaying = false;
        }
    });

    setTimeout(() => {
        isMasterPlaying = sounds.some(sound => sound.isPlaying);
        updateMasterButton();
        renderSounds();
    }, 100);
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
document.getElementById("startTimerBtn").addEventListener("click", () => startCustomTimer());
document.getElementById("cancelTimerBtn").addEventListener("click", cancelTimer);
document.querySelectorAll("[data-minutes]").forEach(button => {
    button.addEventListener("click", () => startCustomTimer(button.dataset.minutes));
});
document.getElementById("savePresetBtn").addEventListener("click", savePreset);

document.getElementById("openTimerBtn").addEventListener("click", () => {
    document.getElementById("timerModal").classList.remove("hidden");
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
