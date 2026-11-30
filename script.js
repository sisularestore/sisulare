
// =================================
// SISULARE - WEBSITE INTERACTION
// =================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu after clicking navigation
    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        if (
            !menuToggle.contains(event.target) &&
            !navMenu.contains(event.target)
        ) {
            menuToggle.classList.remove("active");
            navMenu.classList.remove("active");
        }
    });
}


// NAVBAR SHADOW ON SCROLL

const navbar = document.getElementById("navbar");

if (navbar) {
    window.addEventListener("scroll", () => {
        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );
    }, { passive: true });
}


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".about-grid, .about-values, .collection-heading, .category-heading, .product-card, .contact"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


// PRODUCT IMAGE FALLBACK

document.querySelectorAll(".product-image img").forEach((img) => {

    img.addEventListener("error", () => {
        img.style.opacity = "0.3";
        img.alt = "Product image unavailable";
    });

});

/* SISULARE WHATSAPP ORDER */

const whatsappNumber = "6285883867338";

document.querySelectorAll(".order-button").forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".product-card");
        const productName = card.querySelector("h4").textContent;
        const productColor = card.querySelector(".product-info p").textContent;
        const productPrice = card.querySelector(".product-info strong").textContent;
        const size = card.querySelector(".size-select").value;

        if (!size) {
            alert("Silakan pilih ukuran terlebih dahulu.");
            return;
        }

        const message =
            `Halo SISULARE, saya ingin memesan:\n\n` +
            `Produk: ${productName}\n` +
            `Warna: ${productColor}\n` +
            `Ukuran: ${size}\n` +
            `Harga: ${productPrice}\n\n` +
            `Mohon informasi ketersediaan produknya. Terima kasih.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

});
// SUPER SMOOTH SCROLL SISULARE
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        const start = window.scrollY;
        const end = target.getBoundingClientRect().top + start - 110;
        const distance = end - start;

        const duration = Math.min(
            2200,
            Math.max(1600, Math.abs(distance) * 1.5)
        );

        let startTime = null;
/** @param {number} timestamp */
function animateScroll(timestamp) {
    
      if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easing = 0.5 - Math.cos(Math.PI * progress) / 2;

            window.scrollTo(
                0,
                start + distance * easing
            );

            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        }

        requestAnimationFrame(animateScroll);
    });
});