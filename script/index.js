    
// ==========================================
// 1. CONTROLE DO TEMA CLARO E ESCURO
// ==========================================

(function () {
    const root = document.documentElement;
    const btn = document.getElementById("themeToggle");

    if (!btn) return;

    const meta = document.querySelector('meta[name="theme-color"]');

    function sync() {
        const dark = root.dataset.theme === "dark";

        btn.setAttribute("aria-pressed", dark);
        btn.setAttribute("aria-label", `Ativar modo ${dark ? "claro" : "escuro"}`);

        if (meta) meta.content = dark ? "#161C24" : "#FAFAF7";
    }

    btn.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";

        root.dataset.theme = next;
        localStorage.setItem("tema", next);

        sync();
    });

    sync();
})();

// ==========================================
// 2. ANIMAÇÕES DE ENTRADA DOS ELEMENTOS
// ==========================================

const items = document.querySelectorAll(".reveal");

document.querySelectorAll(".grid .card").forEach((card, i) => {
    card.style.setProperty("--d", `${(i % 3) * 90}ms`);
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

items.forEach(item => observer.observe(item));
