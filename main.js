/* ==========================================================================
   ENTUS — main.js
   Vanilla JS only: mobile menu, header shadow, scroll-reveal, dynamic year.
   ========================================================================== */
(() => {
    "use strict";

    /* ---------- mobile menu ---------- */
    const menuBtn = document.getElementById("menu-icon");
    const nav = document.getElementById("navlinks");
    const overlay = document.getElementById("menu-overlay");
    const desktopMq = window.matchMedia("(min-width: 861px)");

    const setMenu = (open) => {
        if (!menuBtn || !nav) return;
        nav.classList.toggle("menu-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        nav.setAttribute("aria-hidden", String(!open));

        if (overlay) {
            if (open) {
                overlay.hidden = false;
                // next frame so the fade-in transition can run
                requestAnimationFrame(() => overlay.classList.add("open"));
            } else {
                overlay.classList.remove("open");
                overlay.hidden = true;
            }
        }
    };

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () =>
            setMenu(!nav.classList.contains("menu-open"))
        );

        nav.querySelectorAll(".nav-link").forEach((link) =>
            link.addEventListener("click", () => setMenu(false))
        );

        if (overlay) overlay.addEventListener("click", () => setMenu(false));

        // reset state if the viewport grows into the desktop layout
        const onMqChange = (e) => { if (e.matches) setMenu(false); };
        if (desktopMq.addEventListener) desktopMq.addEventListener("change", onMqChange);
        else if (desktopMq.addListener) desktopMq.addListener(onMqChange); // older Safari
    }

    /* ---------- header shadow on scroll ---------- */
    const header = document.querySelector("header");
    const onScroll = () => {
        if (header) header.classList.toggle("shadow", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- scroll reveal ---------- */
    const revealables = document.querySelectorAll(".scroll-reveal");

    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );
        revealables.forEach((el) => io.observe(el));
    } else {
        // very old browsers: show everything, no animation
        revealables.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---------- dynamic copyright year ---------- */
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
})();
