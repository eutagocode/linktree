document.addEventListener("DOMContentLoaded", () => {
    const background = document.querySelector(".kurva-background");

    const waves = document.querySelectorAll(
        ".wave-top, .wave-top-back, .wave-bottom, .wave-bottom-back",
    );

    // Verifica a preferência de movimento do usuário
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
        return;
    }

    // Pausa as animações quando o fundo
    // não estiver visível na tela.

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        background.classList.add("is-visible");
                    } else {
                        background.classList.remove("is-visible");
                    }
                });
            },
            {
                threshold: 0.01,
            },
        );

        observer.observe(background);
    } else {
        background.classList.add("is-visible");
    }
});
