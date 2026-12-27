document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#toggle-theme");
    if (!toggle) return;
    const saved = localStorage.getItem("theme") || "light";
    document.body.dataset.theme = saved;
    toggle.setAttribute("aria-pressed", saved === "dark"); // sagt dem Screenreader beim Laden, ob der Dark Mode an ist
    toggle.addEventListener("click", () => {
        const next = document.body.dataset.theme === "light" ? "dark" : "light";
        document.body.dataset.theme = next;
        toggle.setAttribute("aria-pressed", next === "dark"); // und nach jedem Klick
        localStorage.setItem("theme", next);
    });
});