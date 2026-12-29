
/* =========================================
   THE DAILY GRIND — INTERACTIVE EXPERIENCE
   ========================================= */


/* 01. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    menuToggle.textContent = "☰";

    document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

        document.body.classList.toggle("menu-open", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

}


/* 02. STICKY HEADER EFFECT */

const header = document.querySelector("header");

function updateHeader() {

    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 30);

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* 03. ACCESSIBILITY: REDUCED MOTION */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* 04. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("active");
    });

}


/* 05. ACTIVE NAVIGATION HIGHLIGHT */

const pageSections = document.querySelectorAll(
    "#story, #menu, #gallery, #contact"
);

const pageNavLinks = document.querySelectorAll(
    ".nav-links a"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                pageNavLinks.forEach(function (link) {

                    const isActive =
                        link.getAttribute("href") === "#" + currentId;

                    link.classList.toggle("active", isActive);

                });

            });

        },
        {
            rootMargin: "-30% 0px -55% 0px"
        }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });

}


/* 06. INTERACTIVE GALLERY LIGHTBOX */

const galleryImages = document.querySelectorAll(
    ".gallery-item img"
);

if (galleryImages.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.className = "image-lightbox";

    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image viewer");
    lightbox.setAttribute("aria-hidden", "true");

    lightbox.innerHTML = `
        <button class="lightbox-close"
            type="button"
            aria-label="Close image viewer">
            &times;
        </button>

        <img src="" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const lightboxClose = lightbox.querySelector(".lightbox-close");

    let previousFocus = null;

    function openLightbox(image) {

        previousFocus = document.activeElement;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        lightboxClose.focus();

    }

    function closeLightbox() {

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

        lightboxImage.src = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    }

    galleryImages.forEach(function (image) {

        image.addEventListener("click", function () {
            openLightbox(image);
        });

    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            lightbox.classList.contains("open")) {

            closeLightbox();

        }

    });

}


/* 07. BACK TO TOP BUTTON */

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.textContent = "↑";

backToTop.setAttribute("aria-label", "Back to top");
backToTop.type = "button";

document.body.appendChild(backToTop);


function updateBackToTop() {

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 500
    );

}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

updateBackToTop();


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });

});


/* 08. AUTOMATIC COPYRIGHT YEAR */

const copyrightText = document.querySelector(
    ".footer-bottom p:first-child"
);

if (copyrightText) {

    copyrightText.textContent =
        `© ${new Date().getFullYear()} The Daily Grind Cafe + Kitchen. All rights reserved.`;

}


/* 09. IMAGE LOADING OPTIMIZATION */

document.querySelectorAll(
    ".story-image img, .gallery-item img"
).forEach(function (image) {

    image.loading = "lazy";
    image.decoding = "async";

});


/* 10. PREMIUM MENU CATEGORY NAVIGATION */

const menuTabs = document.querySelectorAll("[data-menu-tab]");
const menuPanels = document.querySelectorAll("[data-menu-panel]");

function activateMenuCategory(category, moveFocus = false) {

    menuTabs.forEach(function (tab) {

        const isActive = tab.dataset.menuTab === category;

        tab.classList.toggle("active", isActive);

        tab.setAttribute("aria-selected", String(isActive));

        tab.tabIndex = isActive ? 0 : -1;

        if (isActive && moveFocus) {
            tab.focus();
        }

    });

    menuPanels.forEach(function (panel) {

        const isActive = panel.dataset.menuPanel === category;

        panel.classList.toggle("active", isActive);

        panel.hidden = !isActive;

    });

}


/* Menu tab clicks */

menuTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        activateMenuCategory(tab.dataset.menuTab);

    });


    /* Keyboard navigation */

    tab.addEventListener("keydown", function (event) {

        const tabs = Array.from(menuTabs);

        const currentIndex = tabs.indexOf(tab);

        let nextIndex = currentIndex;

        if (event.key === "ArrowRight") {

            nextIndex = (currentIndex + 1) % tabs.length;

        } else if (event.key === "ArrowLeft") {

            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;

        } else if (event.key === "Home") {

            nextIndex = 0;

        } else if (event.key === "End") {

            nextIndex = tabs.length - 1;

        } else {

            return;

        }

        event.preventDefault();

        activateMenuCategory(
            tabs[nextIndex].dataset.menuTab,
            true
        );

    });

});


/* Set the initial menu category */

if (menuTabs.length > 0 && menuPanels.length > 0) {

    activateMenuCategory("breakfast");

}


/* =========================================
   END OF INTERACTIVE EXPERIENCE
   ========================================= */
