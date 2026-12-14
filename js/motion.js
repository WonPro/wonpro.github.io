(() => {
    "use strict";

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const title = document.querySelector(".titleReplay");
    const film = document.getElementById("heroFilm");
    const band = document.querySelector(".kineticBand");
    const track = band.querySelector(".kineticTrack");
    const cursor = document.querySelector(".motionCursor");

    // Each track travels its own width. Keep enough exact copies for wide screens.
    function fillBand() {
        const count = Math.ceil(band.clientWidth / Math.max(1, track.offsetWidth)) + 1;
        while (band.childElementCount < count) band.append(track.cloneNode(true));
        while (band.childElementCount > count) band.lastElementChild.remove();
    }
    const sizes = new ResizeObserver(fillBand);
    sizes.observe(track);
    sizes.observe(band);
    function syncBand() {
        document.body.classList.toggle("film-paused", film.paused);
    }
    syncBand();
    film.addEventListener("play", syncBand);
    film.addEventListener("pause", syncBand);

    const letters = [];
    title.querySelectorAll(".heroLine").forEach((line) => {
        const text = line.firstChild;
        const parts = Array.from(text.data, (char) => {
            const letter = document.createElement("span");
            letter.className = "heroLetter";
            letter.textContent = char === " " ? "\u00a0" : char;
            letter.setAttribute("aria-hidden", "true");
            letters.push(letter);
            return letter;
        });
        text.replaceWith(...parts);
    });

    function playTitle() {
        if (reduce.matches) return;
        letters.forEach((letter, i) => {
            letter.getAnimations().forEach((a) => a.cancel());
            letter.animate([
                { transform: "translateY(.55em) rotate(" + (i % 2 ? 9 : -9) + "deg)", opacity: 0 },
                { transform: "translateY(-.06em)", opacity: 1, offset: .75 },
                { transform: "none", opacity: 1 }
            ], { duration: 510, delay: i * 23, easing: "cubic-bezier(.27,.67,.25,1)", fill: "backwards" });
        });
    }
    function preferences() {
        title.disabled = reduce.matches;
        if (reduce.matches) {
            letters.forEach((letter) => letter.getAnimations().forEach((a) => a.cancel()));
        }
    }
    preferences();
    reduce.addEventListener("change", preferences);
    title.addEventListener("click", playTitle);
    if (!location.hash || location.hash === "#body") playTitle();

    // A single pointer listener also covers controls created after filtering.
    document.addEventListener("pointermove", (event) => {
        if (reduce.matches || event.pointerType !== "mouse") return;
        cursor.style.opacity = "1";
        cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
        cursor.classList.toggle("is-active", Boolean(event.target.closest("button,a")));
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { cursor.style.opacity = "0"; });

    const reveal = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            reveal.unobserve(target);
            if (reduce.matches || target.getAnimations().length) return;
            target.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }],
                { duration: 480, easing: "ease-out" });
        });
    });
    document.querySelectorAll(".sectionHeading, .profile, .card").forEach((el) => reveal.observe(el));

    const gallery = document.getElementById("portfolioGallery");

    function cancelCardAnimations() {
        // Keep image hover transitions on the child elements intact.
        for (const animation of gallery.getAnimations({ subtree: true })) {
            if (animation.effect.target.matches(".card")) animation.cancel();
        }
    }

    reduce.addEventListener("change", cancelCardAnimations);
    gallery.addEventListener("portfolio:tabchange", () => {
        cancelCardAnimations();
        if (reduce.matches) return;

        const visible = [...gallery.querySelectorAll(".card:not(.hidden)")].filter((card) => {
            const bounds = card.getBoundingClientRect();
            return bounds.top < innerHeight && bounds.bottom > 0;
        });
        visible.forEach((card, index) => {
            // Leave cards below the fold to the normal scroll reveal.
            reveal.unobserve(card);
            card.animate([
                { opacity: 0, transform: "translateY(24px)" },
                { opacity: 1, transform: "none" }
            ], {
                duration: 420,
                delay: index * 55,
                easing: "cubic-bezier(.2,.75,.25,1)",
                fill: "backwards"
            });
        });
    });
})();
