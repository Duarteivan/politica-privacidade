
document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("privacySidebar");
    const toggle = document.getElementById("sidebarToggle");
    const closeButton = document.getElementById("sidebarClose");
    const overlay = document.getElementById("sidebarOverlay");

    if (!sidebar || !toggle || !overlay || !closeButton) {
        console.error("NYX: elementos da barra lateral não encontrados.");
        return;
    }

    function openSidebar() {
        sidebar.classList.add("is-open");
        overlay.classList.add("is-visible");
        overlay.hidden = false;

        sidebar.setAttribute("aria-hidden", "false");
        toggle.setAttribute("aria-expanded", "true");

        document.body.classList.add("privacy-sidebar-open");
    }

    function closeSidebar() {
        sidebar.classList.remove("is-open");
        overlay.classList.remove("is-visible");

        sidebar.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");

        document.body.classList.remove("privacy-sidebar-open");

        setTimeout(() => {
            if (!sidebar.classList.contains("is-open")) {
                overlay.hidden = true;
            }
        }, 300);
    }

    toggle.addEventListener("click", () => {
        if (sidebar.classList.contains("is-open")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    closeButton.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", () => {
            closeSidebar();
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });
});