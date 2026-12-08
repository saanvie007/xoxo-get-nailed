/* ==========================================================================
   XOXO GET NAILED — JAVASCRIPT (MODULES 6 & 7)
   Features:
   1. Editorial splash preloader fade-out (setTimeout)
   2. Scroll-reveal animations (scroll event listener)
   3. Mobile navigation menu toggle (all pages)
   4. Lookbook editorial switcher with auto-play & cross-fade (index.html)
   5. Nail aesthetic gallery filter with event delegation (services.html)
   6. Studio FAQ accordion toggle (about.html)
   7. Booking request validation & live summary builder (contact.html)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("js-ready");

    // 1. Editorial Splash Preloader Fade-Out
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(function () {
            preloader.classList.add("preloader-done");
        }, 650);
    }

    // 2. Scroll Progress, Sticky Glass Header & Multi-Direction Scroll-Reveal
    const scrollProgress = document.getElementById("scroll-progress");
    const siteHeader = document.querySelector(".site-header");
    const fullbleedHero = document.querySelector(".fullbleed-hero");
    const revealItems = document.querySelectorAll(".reveal-item, .reveal-left, .reveal-right, .reveal-zoom, .section-title, .section-title-lg, .manifesto-heading, .mega-wordmark, .editorial-dropcap");

    function handleScroll() {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgress && maxScroll > 0) {
            const percent = (scrollTop / maxScroll) * 100;
            scrollProgress.style.width = `${percent}%`;
        }

        if (siteHeader) {
            if (scrollTop > 40) {
                siteHeader.classList.add("header-scrolled");
            } else {
                siteHeader.classList.remove("header-scrolled");
            }
        }

        if (fullbleedHero && scrollTop < 700) {
            const offset = 28 + (scrollTop * 0.04);
            fullbleedHero.style.backgroundPosition = `62% ${offset}%`;
        }

        const triggerPoint = window.innerHeight * 0.88;
        const atBottom = (window.innerHeight + scrollTop) >= (document.documentElement.scrollHeight - 40);

        for (let i = 0; i < revealItems.length; i++) {
            const rect = revealItems[i].getBoundingClientRect();
            if (rect.top < triggerPoint || atBottom) {
                revealItems[i].classList.add("is-visible");
            }
        }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    // 2b. Rotating Hero Editorial Text Animation
    const rotatingText = document.getElementById("hero-rotating-text");
    if (rotatingText) {
        const phrases = [
            "Sculpted Acrylic Extensions",
            "Mirror Gold Chrome Art",
            "Midnight Velvet Cat-Eye",
            "Pinterest Minimal Sets @ ₹699",
            "In Loving Hands We Trust"
        ];
        let phraseIndex = 0;

        setInterval(function () {
            rotatingText.classList.add("text-switching");
            setTimeout(function () {
                phraseIndex = (phraseIndex + 1) % phrases.length;
                rotatingText.textContent = phrases[phraseIndex];
                rotatingText.classList.remove("text-switching");
            }, 260);
        }, 2800);
    }

    // 3. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("nav-open");
            if (mainNav.classList.contains("nav-open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 4. Interactive Lookbook Switcher with Auto-Play on index.html
    const lookbookImg = document.getElementById("lookbook-img");
    const lookbookCategory = document.getElementById("lookbook-category");
    const lookbookTitle = document.getElementById("lookbook-title");
    const lookbookDesc = document.getElementById("lookbook-desc");
    const lookbookPrice = document.getElementById("lookbook-price");
    const lookbookCounter = document.getElementById("lookbook-counter");
    const prevBtn = document.getElementById("lookbook-prev");
    const nextBtn = document.getElementById("lookbook-next");
    const autoBtn = document.getElementById("lookbook-auto");

    if (lookbookImg && prevBtn && nextBtn) {
        const looks = [
            {
                category: "Acrylics + Chrome",
                title: "Gold Chrome & Star French",
                desc: "Sculpted 3D metallic gold borders paired with delicate star French tips on glossy almond extensions.",
                price: "Offer Price: ₹1,599 (Reg. ₹2,499)",
                image: "images/look-gold-chrome.jpg",
                alt: "Gold Chrome and Star French nail art by XOXO Get Nailed"
            },
            {
                category: "Acrylics + Cat-Eye",
                title: "Midnight Galaxy Cat-Eye",
                desc: "Deep metallic silver-noir magnetic pigments that catch the light for sleek, multidimensional nails.",
                price: "Offer Price: ₹1,699 (Reg. ₹2,599)",
                image: "images/look-galaxy-cateye.jpg",
                alt: "Midnight Galaxy Cat-Eye nail art by XOXO Get Nailed"
            },
            {
                category: "Minimal & Pinterest",
                title: "Polka-Dot Bow French",
                desc: "Sheer blush base with crisp polka-dot French tips and delicate hand-drawn bows for everyday wear.",
                price: "Starting @ ₹699/-",
                image: "images/look-polka-bow.jpg",
                alt: "Polka-Dot Bow French nail art by XOXO Get Nailed"
            },
            {
                category: "Acrylics · V-French",
                title: "Noir V-Tip Square French",
                desc: "Architectural black V-tips layered over soft nude square extensions for an unapologetic editorial edge.",
                price: "Custom Set — DM for Quote",
                image: "images/look-noir-french.jpg",
                alt: "Noir V-Tip Square French nails by XOXO Get Nailed"
            },
            {
                category: "Statement · Birthday Offer",
                title: "Crimson Swirl Accent Set",
                desc: "Glossy cherry red extensions accented with bright yellow hand-painted swirls—celebrate in colour.",
                price: "Birthday Offer: ₹899/-",
                image: "images/look-crimson-swirl.jpg",
                alt: "Crimson Swirl statement nails by XOXO Get Nailed"
            }
        ];

        let currentIndex = 0;
        let isAutoPlaying = true;

        function renderLook(index) {
            const item = looks[index];
            lookbookImg.classList.add("look-fade");
            lookbookTitle.classList.add("look-text-fade");
            lookbookDesc.classList.add("look-text-fade");
            setTimeout(function () {
                lookbookImg.setAttribute("src", item.image);
                lookbookImg.setAttribute("alt", item.alt);
                lookbookCategory.textContent = item.category;
                lookbookTitle.textContent = item.title;
                lookbookDesc.textContent = item.desc;
                lookbookPrice.textContent = item.price;
                lookbookCounter.textContent = `0${index + 1} / 0${looks.length}`;
                lookbookImg.classList.remove("look-fade");
                lookbookTitle.classList.remove("look-text-fade");
                lookbookDesc.classList.remove("look-text-fade");
            }, 180);
        }

        function showNextLook() {
            currentIndex = (currentIndex + 1) % looks.length;
            renderLook(currentIndex);
        }

        function showPrevLook() {
            currentIndex = (currentIndex - 1 + looks.length) % looks.length;
            renderLook(currentIndex);
        }

        nextBtn.addEventListener("click", showNextLook);
        prevBtn.addEventListener("click", showPrevLook);

        if (autoBtn) {
            autoBtn.addEventListener("click", function () {
                isAutoPlaying = !isAutoPlaying;
                if (isAutoPlaying) {
                    autoBtn.textContent = "Pause Auto";
                } else {
                    autoBtn.textContent = "Resume Auto";
                }
            });
        }

        setInterval(function () {
            if (isAutoPlaying) {
                showNextLook();
            }
        }, 4500);

        document.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight") {
                showNextLook();
            } else if (e.key === "ArrowLeft") {
                showPrevLook();
            }
        });
    }

    // 5. Service & Gallery Filter on services.html (Event Delegation)
    const filterBar = document.getElementById("filter-bar");
    const galleryGrid = document.getElementById("gallery-grid");
    const galleryCount = document.getElementById("gallery-count");

    if (filterBar && galleryGrid && galleryCount) {
        const filterButtons = filterBar.querySelectorAll(".filter-btn");
        const galleryCards = galleryGrid.querySelectorAll(".gallery-card");

        filterBar.addEventListener("click", function (e) {
            if (!e.target.classList.contains("filter-btn")) {
                return;
            }

            const selectedFilter = e.target.getAttribute("data-filter");

            for (let i = 0; i < filterButtons.length; i++) {
                filterButtons[i].classList.remove("active");
            }
            e.target.classList.add("active");

            let visibleCount = 0;
            for (let j = 0; j < galleryCards.length; j++) {
                const card = galleryCards[j];
                const categories = card.getAttribute("data-category");

                if (selectedFilter === "all" || categories.indexOf(selectedFilter) !== -1) {
                    card.classList.remove("hidden-card");
                    visibleCount++;
                } else {
                    card.classList.add("hidden-card");
                }
            }

            galleryCount.textContent = `Showing ${visibleCount} looks`;
        });
    }

    // 6. Interactive FAQ Accordion on about.html (Event Delegation)
    const faqList = document.getElementById("faq-list");

    if (faqList) {
        faqList.addEventListener("click", function (e) {
            if (e.target.classList.contains("faq-question")) {
                const parentItem = e.target.parentElement;
                parentItem.classList.toggle("faq-open");
            }
        });
    }

    // 7. Booking Request Validation & Live Preview on contact.html
    const previewBtn = document.getElementById("preview-btn");
    const bookingSummary = document.getElementById("booking-summary");
    const formFeedback = document.getElementById("form-feedback");

    if (previewBtn && bookingSummary && formFeedback) {
        previewBtn.addEventListener("click", function () {
            const nameInput = document.getElementById("client-name");
            const phoneInput = document.getElementById("client-phone");
            const emailInput = document.getElementById("client-email");
            const slotInput = document.getElementById("preferred-slot");
            const shadeInput = document.getElementById("shade-color");
            const confirmCheck = document.getElementById("confirm-check");
            const selectedService = document.querySelector("input[name='serviceType']:checked");

            const clientName = nameInput.value.trim();
            const clientPhone = phoneInput.value.trim();
            const clientEmail = emailInput.value.trim();
            const preferredSlot = slotInput.value.trim();

            if (clientName.length < 2) {
                formFeedback.textContent = "Please enter your full name (at least 2 characters).";
                return;
            }
            if (clientPhone.length < 10 || clientPhone.length > 12) {
                formFeedback.textContent = "Please enter a valid 10-digit phone number.";
                return;
            }
            if (clientEmail.indexOf("@") === -1 || clientEmail.indexOf(".") === -1) {
                formFeedback.textContent = "Please enter a valid email address.";
                return;
            }
            if (!selectedService) {
                formFeedback.textContent = "Please select a service category.";
                return;
            }
            if (preferredSlot.length < 5) {
                formFeedback.textContent = "Please enter your preferred date, time, and nail idea.";
                return;
            }
            if (!confirmCheck.checked) {
                formFeedback.textContent = "Please tick the confirmation checkbox before previewing.";
                return;
            }

            formFeedback.textContent = "Booking summary generated in Your Booking Preview. Screenshot and DM @xoxogetnailed!";

            const oldItems = bookingSummary.querySelectorAll(".summary-item, .summary-placeholder");
            for (let k = 0; k < oldItems.length; k++) {
                oldItems[k].remove();
            }

            const lines = [
                `Client Name: ${clientName}`,
                `Phone: ${clientPhone}`,
                `Email: ${clientEmail}`,
                `Selected Service: ${selectedService.value}`,
                `Preferred Slot & Idea: ${preferredSlot}`,
                `Shade Swatch Hex: ${shadeInput.value.toUpperCase()}`
            ];

            for (let m = 0; m < lines.length; m++) {
                const p = document.createElement("p");
                p.classList.add("summary-item");
                p.textContent = lines[m];
                bookingSummary.appendChild(p);
            }
        });
    }
});
