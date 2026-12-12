// Configuración principal de los sonidos disponibles.
// Las rutas apuntan una sola vez a los MP3 originales de la carpeta Sonidos.
const sounds = [
    { id: "campanas", name: "Campanas", emoji: "🔔", src: "Sonidos/campanas.mp3", volume: 0.5 },
    { id: "didgerido", name: "Didgerido", emoji: "🪈", src: "Sonidos/didgerido.mp3", volume: 0.5 },
    { id: "fogata", name: "Fogata", emoji: "🔥", src: "Sonidos/fogata.mp3", volume: 0.54 },
    { id: "fuego", name: "Fuego", emoji: "🔥", src: "Sonidos/fuego.mp3", volume: 0.88 },
    { id: "handpan", name: "Handpan", emoji: "🥁", src: "Sonidos/handpan.mp3", volume: 0.5 },
    { id: "mar", name: "Mar", emoji: "🌊", src: "Sonidos/mar.mp3", volume: 0.5 },
    { id: "gato", name: "Gato", emoji: "🐈", src: "Sonidos/ronroneo.mp3", volume: 1 },
    { id: "tormenta", name: "Tormenta", emoji: "🌧️", src: "Sonidos/tormenta.mp3", volume: 0.57 },
    { id: "monje", name: "Monje", emoji: "🧘", src: "Sonidos/monje.mp3", volume: 0.5 },
    { id: "marron", name: "Sonido marrón", emoji: "🟤", src: "Sonidos/sonido marron.mp3", volume: 0.69 },
    { id: "blanco", name: "Sonido blanco", emoji: "⚪", src: "Sonidos/sonido blanco.mp3", volume: 0.5 },
    { id: "olas", name: "Olas", emoji: "🌊", src: "Sonidos/olas.mp3", volume: 0.5 }
];

let masterVolume = 0.8;
let isMasterPlaying = false;
let timerEndTime = null;
let timerInterval = null;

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
                ${sound.emoji}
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
    if (isMasterPlaying) {
        sounds.forEach(sound => {
            sound.audio.pause();
            sound.isPlaying = false;
        });
        isMasterPlaying = false;
    } else {
        const results = await Promise.all(sounds.map(async sound => {
            try {
                await sound.audio.play();
                sound.isPlaying = true;
                return true;
            } catch (error) {
                sound.isPlaying = false;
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
    button.textContent = isMasterPlaying ? "Ⅱ" : "▶";
    button.setAttribute("aria-label", isMasterPlaying ? "Pausar todos los sonidos" : "Reproducir todos los sonidos");
}

function updateMasterStatus() {
    const activeCount = sounds.filter(sound => sound.isPlaying).length;
    document.getElementById("activeCountText").textContent = `${activeCount} de ${sounds.length} activos`;
    document.getElementById("masterStatusText").textContent = activeCount > 0 ? "Sonidos reproduciéndose" : "Reproductor pausado";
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
        nameButton.textContent = `⭐ ${name}`;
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

renderSounds();
loadPresets();
