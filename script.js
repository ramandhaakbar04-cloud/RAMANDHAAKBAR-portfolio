// ==========================================================
// TYPEWRITER
// ==========================================================
const roles = ["Information Systems Student", "Software Developer", "Data Enthusiast", "UI/UX Explorer"];
const typewriterEl = document.querySelector(".typewriter-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    if (!typewriterEl) return;
    const current = roles[roleIndex];

    if (!deleting) {
        charIndex++;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1600);
            return;
        }
    } else {
        charIndex--;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

// ==========================================================
// MOBILE MENU
// ==========================================================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ==========================================================
// SCROLL SPY (highlight active nav link)
// ==========================================================
const sections = document.querySelectorAll(".section");
const navItems = document.querySelectorAll(".nav-link");

const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach(link => {
                link.classList.toggle("active", link.dataset.section === id);
            });
        }
    });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

sections.forEach(section => spyObserver.observe(section));

// ==========================================================
// REVEAL ON SCROLL
// ==========================================================
const revealTargets = document.querySelectorAll(
    ".timeline-row, .skill-group, .project-card, .hero-text, .hero-visual, .contact-actions"
);
revealTargets.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// ==========================================================
// SCROLL PROGRESS BAR
// ==========================================================
const scrollBar = document.getElementById("scrollBar");

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollBar) scrollBar.style.width = percent + "%";
}
window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();

// ==========================================================
// GANTI GAMBAR PROJECT / FOTO PROFIL
// ==========================================================
// Cara termudah mengganti gambar:
// 1. Simpan gambar kamu di folder "images/"
// 2. Buka index.html
// 3. Cari komentar "GANTI FOTO PROFIL DI SINI" atau "GANTI GAMBAR PROJECT DI SINI"
// 4. Ganti atribut src="..." pada tag <img> dengan path gambar kamu
//    contoh: <img src="images/nama-file-kamu.jpg" alt="...">
//
// Klik pada gambar project juga akan menampilkan info singkat ini di console
// sebagai pengingat saat sedang development.
document.querySelectorAll(".project-image-wrap").forEach(wrap => {
    wrap.addEventListener("click", () => {
        console.info("Ganti gambar ini dengan mengedit atribut src pada tag <img> di index.html (folder images/).");
    });
});
