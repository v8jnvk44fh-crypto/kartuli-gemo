document.addEventListener("DOMContentLoaded", () => {
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const toggleThemeBtn = document.getElementById("toggleThemeBtn");
    const openMenuModalBtn = document.getElementById("openMenuModalBtn");
    const closeDishModalBtn = document.getElementById("closeDishModalBtn");
    const dishModalOverlay = document.getElementById("dishModalOverlay");

    function closeDropdown() {
        if (dropdownMenu && menuToggleBtn) {
            dropdownMenu.classList.remove("open");
            menuToggleBtn.setAttribute("aria-expanded", "false");
        }
    }

    function closeDishModal() {
        if (dishModalOverlay) {
            dishModalOverlay.classList.remove("open");
            dishModalOverlay.setAttribute("aria-hidden", "true");
        }
    }

    if (menuToggleBtn && dropdownMenu) {
        menuToggleBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = dropdownMenu.classList.toggle("open");
            menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
        });

        dropdownMenu.querySelectorAll(".dropdown-link").forEach((link) => {
            link.addEventListener("click", () => {
                closeDropdown();
            });
        });

        document.addEventListener("click", (event) => {
            const clickedInside =
                dropdownMenu.contains(event.target) || menuToggleBtn.contains(event.target);
            if (!clickedInside) {
                closeDropdown();
            }
        });
    }

    if (openMenuModalBtn && dishModalOverlay) {
        openMenuModalBtn.addEventListener("click", (event) => {
            event.preventDefault();
            closeDropdown();
            dishModalOverlay.classList.add("open");
            dishModalOverlay.setAttribute("aria-hidden", "false");
        });
    }

    if (closeDishModalBtn) {
        closeDishModalBtn.addEventListener("click", () => {
            closeDishModal();
        });
    }

    if (dishModalOverlay) {
        dishModalOverlay.addEventListener("click", (event) => {
            if (event.target === dishModalOverlay) {
                closeDishModal();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDishModal();
            closeDropdown();
        }
    });

    if (toggleThemeBtn) {
        toggleThemeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
        });
    }


    // პატარა მოძრავი ნეონური ხინკლუკები
    const bgContainer = document.getElementById("neon-khinkali-bg");
    const neonColors = ["#00f3ff", "#ff00e6", "#3b82f6", "#a855f7"];

    if (bgContainer) {
        function createNeonKhinkali() {
            const wrapper = document.createElement("div");
            wrapper.classList.add("falling-khinkali");

            const size = Math.floor(Math.random() * 18) + 20; // 20px - 38px
            const leftPos = Math.random() * 96;
            const duration = Math.random() * 6 + 6;
            const delay = Math.random() * 8;
            const color = neonColors[Math.floor(Math.random() * neonColors.length)];

            wrapper.style.left = `${leftPos}%`;
            wrapper.style.animationDuration = `${duration}s`;
            wrapper.style.animationDelay = `-${delay}s`;

            wrapper.innerHTML = `
                <svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none"
                     style="filter: drop-shadow(0 0 5px ${color}) drop-shadow(0 0 10px ${color});">
                    <path d="M40 16 C43 13, 57 13, 60 16 L62 26 C80 35, 92 55, 86 73 C80 88, 20 88, 14 73 C8 55, 20 35, 38 26 Z"
                          stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M44 16 L45 25 M50 15 L50 25 M56 16 L55 25"
                          stroke="${color}" stroke-width="3" stroke-linecap="round"/>
                    <path d="M41 32 C30 45, 24 60, 26 74" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M46 33 C40 48, 38 62, 40 76" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M54 33 C60 48, 62 62, 60 76" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M59 32 C70 45, 76 60, 74 74" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
            `;

            bgContainer.appendChild(wrapper);
        }

        for (let i = 0; i < 25; i++) {
            createNeonKhinkali();
        }
    }
}); (function () {
    const homeModal = document.getElementById("homeModal");
    const closeHomeModalBtn = document.getElementById("closeHomeModal");

    if (!homeModal) return;

    // ვპოულობთ მენიუს ბმულს, რომელსაც „მთავარი“ აწერია ან #home-ზე მიდის
    const menuLinks = document.querySelectorAll("a, button");
    menuLinks.forEach((el) => {
        const text = (el.textContent || "").trim();
        const href = el.getAttribute("href") || "";
        if (text === "მთავარი" || href === "#home" || href.endsWith("#home")) {
            el.addEventListener("click", (e) => {
                e.preventDefault();
                homeModal.classList.add("is-open");
                homeModal.setAttribute("aria-hidden", "false");
            });
        }
    });

    function closeHomeModal() {
        homeModal.classList.remove("is-open");
        homeModal.setAttribute("aria-hidden", "true");
    }

    if (closeHomeModalBtn) {
        closeHomeModalBtn.addEventListener("click", closeHomeModal);
    }

    // ფონზე (ფანჯრის გარეთ) დაჭერით დახურვა
    homeModal.addEventListener("click", (e) => {
        if (e.target === homeModal) {
            closeHomeModal();
        }
    });

    // Esc ღილაკით დახურვა
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && homeModal.classList.contains("is-open")) {
            closeHomeModal();
        }
    });
})();