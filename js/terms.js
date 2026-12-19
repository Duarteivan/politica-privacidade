
document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.querySelector(
        "#termsSidebar, #privacySidebar, .terms-sidebar, .sidebar"
    );

    const toggle = document.querySelector(
        "#sidebarToggle, #termsSidebarToggle, [data-sidebar-toggle]"
    );

    const closeButton = document.querySelector(
        "#sidebarClose, #termsSidebarClose, [data-sidebar-close]"
    );

    const overlay = document.querySelector(
        "#sidebarOverlay, #termsSidebarOverlay, [data-sidebar-overlay]"
    );

    if (!sidebar || !toggle || !overlay) {
        console.error("NYX: não foi possível encontrar os elementos da barra lateral.");
        return;
    }

    function openSidebar() {
        sidebar.classList.add("is-open");
        overlay.classList.add("is-visible");
        overlay.hidden = false;

        sidebar.setAttribute("aria-hidden", "false");
        toggle.setAttribute("aria-expanded", "true");

        document.body.classList.add("sidebar-open");
    }

    function closeSidebar() {
        sidebar.classList.remove("is-open");
        overlay.classList.remove("is-visible");

        sidebar.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");

        document.body.classList.remove("sidebar-open");

        setTimeout(() => {
            if (!sidebar.classList.contains("is-open")) {
                overlay.hidden = true;
            }
        }, 300);
    }

    toggle.addEventListener("click", () => {
        sidebar.classList.contains("is-open")
            ? closeSidebar()
            : openSidebar();
    });

    closeButton?.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });
});