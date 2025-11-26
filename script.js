// ====== Cuenta regresiva ======
const countdown = document.getElementById("countdown");

// Configura aquí la fecha del evento:
const eventDate = new Date("2025-12-20T14:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
        countdown.innerHTML = "¡El evento ha comenzado!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdown.innerHTML = `
        ${days}d ${hours}h ${minutes}m ${seconds}s
    `;
}, 1000);


// ====== Botón de audio ======
const audio = document.getElementById("audio");
const audioBtn = document.getElementById("audioBtn");

audioBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        audioBtn.textContent = "⏸ Pausar Música";
    } else {
        audio.pause();
        audioBtn.textContent = "🎵 Reproducir Música";
    }
});