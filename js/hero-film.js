(() => {
    "use strict";

    const film = document.getElementById("heroFilm");
    const toggle = document.getElementById("heroFilmToggle");
    if (!film?.dataset.src || !toggle) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controls = toggle.closest(".filmControls");
    const time = document.getElementById("filmTime");
    const connection = navigator.connection;
    let saveData = connection?.saveData;
    let inView = false;
    let playbackChoice = null; // Follow device preferences until the visitor chooses.

    function updateToggle() {
        toggle.dataset.playing = String(!film.paused);
        toggle.setAttribute("aria-label", film.paused ? "소개 영상 재생" : "소개 영상 일시정지");
    }

    function restorePoster(canRetry) {
        playbackChoice = false;
        toggle.hidden = !canRetry;
        controls.hidden = !canRetry;
        film.removeAttribute("src");
        film.load();
        updateToggle();
    }

    function syncPlayback() {
        const shouldPlay = playbackChoice ?? (!reducedMotion.matches && !saveData);
        if (!shouldPlay || !inView || document.hidden || document.body.classList.contains("modal-open")) {
            film.pause();
            return;
        }

        if (!film.paused) return;
        if (!film.hasAttribute("src")) film.src = film.dataset.src;
        film.play().catch((error) => {
            // Scrolling away while the video loads also cancels play().
            if (error.name !== "AbortError") restorePoster(error.name === "NotAllowedError");
        });
    }

    function preferencesChanged() {
        if (playbackChoice !== false) playbackChoice = null;
        syncPlayback();
    }

    film.muted = true;
    film.addEventListener("play", updateToggle);
    film.addEventListener("pause", updateToggle);
    film.addEventListener("timeupdate", () => {
        const elapsed = Math.floor(film.currentTime);
        time.textContent = String(elapsed).padStart(2, "0");
        controls.style.setProperty("--played", film.currentTime / (film.duration || 12));
    });
    film.addEventListener("error", () => restorePoster(false));
    toggle.addEventListener("click", () => {
        playbackChoice = film.paused;
        syncPlayback();
    });
    document.addEventListener("visibilitychange", syncPlayback);
    document.addEventListener("portfolio:modal", syncPlayback);
    reducedMotion.addEventListener("change", preferencesChanged);
    connection?.addEventListener("change", () => {
        if (saveData === connection.saveData) return;
        saveData = connection.saveData;
        preferencesChanged();
    });

    const observer = new IntersectionObserver((entries) => {
        inView = entries[entries.length - 1].isIntersecting;
        syncPlayback();
    });
    observer.observe(film);
    updateToggle();
    toggle.hidden = false;
    controls.hidden = false;
})();
