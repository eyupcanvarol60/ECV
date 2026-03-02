/* =====================================================
   NAVBAR — SCROLL'DA KOYULAŞMA
===================================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


/* =====================================================
   SCROLL ANİMASYONU
===================================================== */

const sections = document.querySelectorAll(".section");

function revealSections() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.9) {
            section.classList.add("show");
        }
    });
}

// Scroll ve sayfa yüklenince her ikisini de tetikle
window.addEventListener("scroll", revealSections);
document.addEventListener("DOMContentLoaded", revealSections);
window.addEventListener("load", revealSections);


/* =====================================================
   YAĞMUR EFEKTİ (SKILLS + CV)
===================================================== */

function createRain(containerSelector, dropCount) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    // Mevcut damlaları temizle (çift çalışmayı önle)
    container.innerHTML = "";

    for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement("div");
        drop.classList.add("raindrop");

        drop.style.left              = Math.random() * 100 + "%";
        drop.style.animationDuration = (Math.random() * 1.2 + 0.6) + "s";
        drop.style.animationDelay    = (Math.random() * 3) + "s";
        drop.style.opacity           = (Math.random() * 0.4 + 0.1).toString();

        container.appendChild(drop);
    }
}

// DOMContentLoaded'da yağmuru oluştur
document.addEventListener("DOMContentLoaded", () => {
    createRain("#skills .rain-container", 60);
    createRain("#cv .rain-container", 60);
});


/* =====================================================
   AKTİF NAVİGASYON LİNKİ (Scroll'a göre)
===================================================== */

const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveNav() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop    = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color = "";
        const href = link.getAttribute("href");
        if (href === "#" + currentSection) {
            link.style.color = "var(--accent)";
        }
    });
}

window.addEventListener("scroll", updateActiveNav);
document.addEventListener("DOMContentLoaded", updateActiveNav);


/* =====================================================
   CV FIRE BUTTON ANİMASYON + İNDİRME
===================================================== */

const fireBtn = document.querySelector(".fire-btn");

if (fireBtn) {
    fireBtn.addEventListener("click", function () {
        // Çift tıklamayı önle
        if (fireBtn.disabled) return;
        fireBtn.disabled = true;

        const filePath = fireBtn.getAttribute("data-file");

        // Uçuş animasyonu başlat
        fireBtn.classList.add("animate");

        // İndirmeyi 400ms sonra tetikle
        setTimeout(() => {
            const link = document.createElement("a");
            link.href     = filePath;
            link.download = "";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, 400);

        // 800ms sonra geri dön
        setTimeout(() => {
            fireBtn.classList.remove("animate");
            fireBtn.style.animation = "returnLeft 0.8s forwards";

            // Animasyon bitince temizle ve butonu yeniden aktif et
            setTimeout(() => {
                fireBtn.style.animation = "";
                fireBtn.disabled = false;
            }, 800);
        }, 800);
    });
}


/* =====================================================
   SMOOTH SCROLL — NAVBAR LİNKLERİ
===================================================== */

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        // Sadece sayfa içi linklerde çalış
        if (href && href.startsWith("#")) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (!target) return;

            const navbarHeight = navbar ? navbar.offsetHeight : 70;
            const targetTop    = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

            window.scrollTo({
                top: targetTop,
                behavior: "smooth"
            });
        }
    });
});