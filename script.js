
// ==========================================
// REDPIXEL - MOTION ENGINE
// ==========================================

// LOADER
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.classList.add("hidden");
    }, 1900);
});


// ==========================================
// CUSTOM CURSOR
// ==========================================

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;
let outlineX = mouseX;
let outlineY = mouseY;

if (
    cursorDot &&
    cursorOutline &&
    matchMedia("(pointer: fine)").matches
) {
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.13;
        outlineY += (mouseY - outlineY) * 0.13;

        cursorOutline.style.left = outlineX + "px";
        cursorOutline.style.top = outlineY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll(
        "a, button, .service-card, .project-card"
    ).forEach(element => {
        element.addEventListener("mouseenter", () => {
            cursorOutline.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            cursorOutline.classList.remove("hover");
        });
    });
}


// ==========================================
// MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}


// ==========================================
// SCROLL PROGRESS
// ==========================================

const scrollProgress = document.getElementById("scrollProgress");

function updateScroll() {
    if (!scrollProgress) return;

    const scrollable =
        document.documentElement.scrollHeight - innerHeight;

    const percentage = scrollable > 0
        ? (scrollY / scrollable) * 100
        : 0;

    scrollProgress.style.width = percentage + "%";
}

window.addEventListener("scroll", updateScroll, {
    passive: true
});


// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const delay = Math.min(index * 70, 350);

                    setTimeout(() => {
                        entry.target.classList.add("visible");
                    }, delay);

                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navItems.forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );
                    });
                }
            });
        },
        {
            threshold: 0.3
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}


// ==========================================
// MAGNETIC BUTTONS
// ==========================================

if (matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach(button => {

        button.addEventListener("mousemove", (e) => {
            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.13}px, ${y * 0.13}px)`;
        });

        button.addEventListener("mouseleave", () => {
            button.style.transform = "";
        });

    });
}


// ==========================================
// 3D CARD TILT
// ==========================================

if (matchMedia("(pointer: fine)").matches) {

    document.querySelectorAll(
        ".service-card, .project-card"
    ).forEach(card => {

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = (x - centerX) / 35;
            const rotateX = (centerY - y) / 35;

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });

    });
}


// ==========================================
// PARTICLE NETWORK CANVAS
// ==========================================

const canvas = document.getElementById("particles");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let width;
    let height;
    let particles = [];

    const isMobile = matchMedia(
        "(max-width: 760px)"
    ).matches;

    const particleCount = isMobile ? 35 : 85;
    const connectionDistance = isMobile ? 90 : 135;

    function resizeCanvas() {
        const dpr = Math.min(
            devicePixelRatio || 1,
            2
        );

        width = innerWidth;
        height = innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Particle {

        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;

            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;

            this.radius = Math.random() * 1.8 + 0.5;

            this.color = Math.random() > 0.5
                ? "0,245,212"
                : "120,76,255";
        }

        move() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) {
                this.vx *= -1;
            }

            if (this.y < 0 || this.y > height) {
                this.vy *= -1;
            }
        }

        draw() {
            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(${this.color},.8)`;
            ctx.shadowBlur = 12;
            ctx.shadowColor = `rgba(${this.color},.6)`;

            ctx.fill();

            ctx.shadowBlur = 0;
        }
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(
                    dx * dx + dy * dy
                );

                if (distance < connectionDistance) {

                    const opacity =
                        1 - distance / connectionDistance;

                    ctx.beginPath();

                    ctx.moveTo(
                        particles[i].x,
                        particles[i].y
                    );

                    ctx.lineTo(
                        particles[j].x,
                        particles[j].y
                    );

                    ctx.strokeStyle =
                        `rgba(0,245,212,${opacity * 0.15})`;

                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.move();
            particle.draw();
        });

        connectParticles();

        requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener("resize", () => {
        resizeCanvas();
        createParticles();
    });
}


// ==========================================
// GLITCH EFFECT
// ==========================================

const glitchElements = document.querySelectorAll(".glitch");

glitchElements.forEach(element => {

    element.style.setProperty(
        "--glitch-text",
        `"${element.dataset.text || element.textContent}"`
    );

});


// ==========================================
// HERO PARALLAX
// ==========================================

const heroVisual = document.querySelector(".hero-visual");

if (
    heroVisual &&
    matchMedia("(pointer: fine)").matches
) {

    document.addEventListener("mousemove", (e) => {

        const x = (e.clientX / innerWidth - 0.5) * 2;
        const y = (e.clientY / innerHeight - 0.5) * 2;

        heroVisual.style.translate =
            `${x * 12}px ${y * 12}px`;

    });

}


// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(
    "%c REDPIXEL SYSTEM ONLINE ",
    "background:#00f5d4;color:#080b12;font-size:18px;font-weight:bold;padding:10px;"
);

console.log(
    "%c Welcome to the digital future.",
    "color:#784cff;font-size:13px;"
);


// ==========================================
// PROJECT DETAILS MODAL
// ==========================================

(() => {

    const modal = document.getElementById("projectModal");

    if (!modal) return;

    const panel = modal.querySelector(".project-modal-panel");

    const closeButtons = modal.querySelectorAll(
        "[data-modal-close]"
    );

    const cards = document.querySelectorAll(".project-card");

    const closeButton = modal.querySelector(
        ".project-modal-close"
    );

    const title = document.getElementById("modalTitle");
    const description = document.getElementById("modalDescription");
    const category = document.getElementById("modalCategory");
    const index = document.getElementById("modalIndex");
    const mark = document.getElementById("modalMark");
    const persianTitle = document.getElementById("modalPersianTitle");
    const visit = document.getElementById("modalVisit");

    if (
        !panel ||
        !closeButton ||
        !title ||
        !description ||
        !category ||
        !index ||
        !mark ||
        !persianTitle ||
        !visit
    ) return;

    let lastFocusedElement = null;

    // OPEN PROJECT
    function openProject(card, number) {

        lastFocusedElement = card;

        const projectTitle = card.querySelector(
            ".project-info h3"
        );

        const projectDescription = card.querySelector(
            ".project-info p"
        );

        const projectCategory = card.querySelector(
            ".project-category"
        );

        const logo = card.querySelector(
            ".project-logo strong"
        );

        const logoSymbol = card.querySelector(
            ".project-logo > span, .project-logo .noor-symbol"
        );

        const projectUrl = card.getAttribute("href");

        const accent = getComputedStyle(card)
            .getPropertyValue("--project-color")
            .trim();

        const rawTitle = projectTitle
            ? projectTitle.textContent.trim()
            : "PROJECT";

        const englishName = logo
            ? logo.textContent.trim().replace(/\.$/, "")
            : rawTitle;

        const persianNameElement = projectTitle
            ? projectTitle.querySelector("span")
            : null;

        title.textContent = englishName || "PROJECT";

        description.textContent = projectDescription
            ? projectDescription.textContent.trim()
            : "";

        category.textContent = projectCategory
            ? projectCategory.textContent.trim()
            : "DIGITAL PROJECT";

        index.textContent =
            `PROJECT / ${String(number).padStart(2, "0")}`;

        mark.textContent = logoSymbol
            ? logoSymbol.textContent.trim()
            : (englishName.charAt(0) || "R");

        persianTitle.textContent = persianNameElement
            ? persianNameElement.textContent.trim()
            : rawTitle;

        visit.href = projectUrl || "#";

        panel.style.setProperty(
            "--modal-accent",
            accent || "var(--cyan)"
        );

        modal.classList.add("is-open");

        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        window.setTimeout(() => {
            closeButton.focus();
        }, 80);
    }


    // CLOSE PROJECT
    function closeProject() {

        if (!modal.classList.contains("is-open")) {
            return;
        }

        modal.classList.remove("is-open");

        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }


    // PROJECT CARD EVENTS
    cards.forEach((card, i) => {

        card.addEventListener("click", (event) => {

            event.preventDefault();

            openProject(card, i + 1);

        });

        card.setAttribute("aria-haspopup", "dialog");

        card.setAttribute(
            "aria-label",
            `نمایش جزئیات ${
                card.querySelector(".project-info h3")
                    ?.textContent.trim() || "پروژه"
            }`
        );

    });


    // CLOSE BUTTONS
    closeButtons.forEach(button => {

        button.addEventListener("click", closeProject);

    });


    // KEYBOARD CONTROLS
    document.addEventListener("keydown", (event) => {

        if (!modal.classList.contains("is-open")) {
            return;
        }

        // ESCAPE
        if (event.key === "Escape") {
            closeProject();
        }

        // TAB FOCUS CONTROL
        if (event.key === "Tab") {

            const focusable = modal.querySelectorAll(
                'a[href], button:not([disabled])'
            );

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (!first || !last) return;

            if (
                event.shiftKey &&
                document.activeElement === first
            ) {
                event.preventDefault();
                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {
                event.preventDefault();
                first.focus();
            }
        }

    });

})();

/* =================================
   REDPIXEL SERVICE INTERACTION
================================= */

(() => {

    const services = [
        {
            title: "طراحی رابط کاربری",
            icon: "◈",
            number: "01",
            tag: "UI / UX DESIGN",
            description:
                "طراحی رابط کاربری فقط زیبایی ظاهری نیست؛ بلکه ساخت تجربه‌ای ساده، جذاب و کاربردی برای کاربران است. در این بخش، ساختار صفحات، رنگ‌ها، تایپوگرافی و نحوه تعامل کاربر با وب‌سایت طراحی می‌شود. هدف ما خلق تجربه‌ای است که هم زیبا باشد و هم استفاده از آن لذت‌بخش."
        },
        {
            title: "توسعه وب‌سایت",
            icon: "⌘",
            number: "02",
            tag: "WEB DEVELOPMENT",
            description:
                "ایده‌ها زمانی ارزشمند می‌شوند که به یک محصول واقعی تبدیل شوند. از طراحی صفحات واکنش‌گرا تا پیاده‌سازی امکانات تعاملی، تلاش می‌کنیم وب‌سایت‌هایی سریع، مدرن و سازگار با موبایل و کامپیوتر بسازیم. هر پروژه با توجه به نیاز و هویت اختصاصی خودش توسعه داده می‌شود."
        },
        {
            title: "موشن دیزاین",
            icon: "✳",
            number: "03",
            tag: "MOTION DESIGN",
            description:
                "حرکت می‌تواند یک تجربه معمولی را به تجربه‌ای فراموش‌نشدنی تبدیل کند. با استفاده از انیمیشن‌ها، ترنزیشن‌های نرم، افکت‌های تعاملی و جزئیات حرکتی، به صفحات جان می‌بخشیم تا کاربر هنگام استفاده از وب‌سایت حس پویایی و جذابیت بیشتری داشته باشد."
        },
        {
            title: "هویت بصری",
            icon: "⬡",
            number: "04",
            tag: "VISUAL IDENTITY",
            description:
                "هر برند به یک شخصیت بصری منحصربه‌فرد نیاز دارد. از انتخاب رنگ و طراحی لوگو تا ساخت زبان بصری یکپارچه، تمام جزئیات با هدف ایجاد هویتی متمایز طراحی می‌شوند؛ هویتی که باعث می‌شود برند در ذهن مخاطب باقی بماند."
        }
    ];

    // CREATE MODAL
    const modal = document.createElement("div");

    modal.className = "service-modal";

    modal.innerHTML = `
        <div class="service-modal-overlay"></div>

        <div class="service-modal-content"
             role="dialog"
             aria-modal="true"
             aria-labelledby="serviceModalTitle">

            <button class="service-modal-close"
                    aria-label="بستن پنجره">
                ×
            </button>

            <div class="service-modal-number"
                 id="serviceModalNumber">
                SERVICE / 01
            </div>

            <div class="service-modal-icon"
                 id="serviceModalIcon">
                ◈
            </div>

            <h2 id="serviceModalTitle">
                عنوان خدمت
            </h2>

            <p class="service-modal-description"
               id="serviceModalDescription">
                توضیحات خدمت
            </p>

            <div class="service-modal-footer">
                <span class="service-modal-tag"
                      id="serviceModalTag">
                    SERVICE DESIGN
                </span>

                <span class="service-modal-hint">
                    جزئیات بیشتر درباره خدمات
                </span>
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const closeButton = modal.querySelector(
        ".service-modal-close"
    );

    const overlay = modal.querySelector(
        ".service-modal-overlay"
    );

    const modalNumber = document.getElementById(
        "serviceModalNumber"
    );

    const modalIcon = document.getElementById(
        "serviceModalIcon"
    );

    const modalTitle = document.getElementById(
        "serviceModalTitle"
    );

    const modalDescription = document.getElementById(
        "serviceModalDescription"
    );

    const modalTag = document.getElementById(
        "serviceModalTag"
    );

    let previousCard = null;

    // OPEN MODAL
    function openService(service, card) {

        previousCard = card;

        modalNumber.textContent =
            `SERVICE / ${service.number}`;

        modalIcon.textContent = service.icon;

        modalTitle.textContent = service.title;

        modalDescription.textContent =
            service.description;

        modalTag.textContent = service.tag;

        modal.classList.add("active");

        document.body.classList.add(
            "service-modal-open"
        );

        closeButton.focus();
    }

    // CLOSE MODAL
    function closeService() {

        modal.classList.remove("active");

        document.body.classList.remove(
            "service-modal-open"
        );

        if (previousCard) {
            previousCard.focus();
        }
    }

    // CONNECT CARDS
    const serviceCards = document.querySelectorAll(
        ".service-card"
    );

    serviceCards.forEach((card, index) => {

        if (!services[index]) return;

        card.style.cursor = "pointer";

        card.setAttribute("tabindex", "0");

        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            `مشاهده توضیحات ${services[index].title}`
        );

        card.addEventListener("click", () => {
            openService(services[index], card);
        });

        card.addEventListener("keydown", (event) => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                openService(services[index], card);
            }

        });

    });

    // CLOSE EVENTS
    closeButton.addEventListener(
        "click",
        closeService
    );

    overlay.addEventListener(
        "click",
        closeService
    );

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {
            closeService();
        }

    });

})();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("RedPixel PWA Ready"))
      .catch((error) => console.error("PWA Error:", error));
  });
}
