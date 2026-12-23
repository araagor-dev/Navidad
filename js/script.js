/* =========================================================
   CONFIGURACIÓN PERSONALIZABLE (Edita solo esta parte)
========================================================= */

// 1. Fecha de inicio de la relación (Año, Mes [0=Enero...11=Diciembre], Día)
const RELATIONSHIP_START = new Date(2025, 8, 4, 0, 0, 0); // Ejemplo: 15 de enero de 2024

// 2. Fotos para "Un poquito de nuestra historia"
// Guarda tus fotos reales en la carpeta: assets/images/
// Luego cambia "src" por el nombre de tu archivo (ejemplo: "assets/images/foto1.jpg")
const galleryPhotos = [
  {
    src: "assets/images/comienzo.jpeg",
    date: "Nuestro comienzo",
    caption: "El día en que empezó una de las historias más bonitas de mi vida."
  },
  {
    src: "assets/images/grado.jpeg",
    date: "Un momento especial",
    caption: "Cada risa contigo hace que cualquier día normal se vuelva inolvidable."
  },
  {
    src: "assets/images/grado2.jpeg",
    date: "Celebrando juntos",
    caption: "Brindando por todo lo bonito que hemos vivido y lo que nos falta."
  },
  {
    src: "assets/images/navidad.jpeg",
    date: "Nuestra Navidad",
    caption: "Eres y seguirás siendo mi persona favorita bajo las luces de diciembre."
  }
];

// 3. Tarjetas para "Nuestros recuerdos"
const memoryCards = [
  {
    src: "assets/images/sonrisa.jpeg",
    date: "Un día inolvidable",
    title: "Tu sonrisa",
    description: "Ese momento en el que me di cuenta de lo feliz que me haces con solo mirarme.",
    quote: "Si pudiera pedir un deseo, sería verte sonreír así siempre."
  },
  {
    src: "assets/images/juntos2.jpeg",
    date: "Diciembre mágico",
    title: "Luces y abrazos",
    description: "Caminar contigo viendo las luces navideñas es mi plan favorito del año.",
    quote: "El frío nunca importa cuando tengo tus abrazos."
  },
  {
    src: "assets/images/rochela.jpeg",
    date: "Aventuras juntos",
    title: "Nuestros paseos",
    description: "No importa el destino, contigo hasta el camino más corto es perfecto.",
    quote: "Mi lugar favorito siempre será a tu lado."
  }
];

/* =========================================================
   INICIALIZACIÓN DE LA PÁGINA
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initSnow();
  renderGallery();
  renderMemories();
  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);
  setupInteractions();
  setupScrollReveal();
});

/* =========================================================
   1. RENDERIZADO DE GALERÍA Y RECUERDOS
========================================================= */
function renderGallery() {
  const container = document.getElementById("gallery-timeline");
  galleryPhotos.forEach((photo) => {
    const item = document.createElement("article");
    item.className = "timeline-item reveal";
    item.innerHTML = `
      <div class="photo-card">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
        <div class="photo-info">
          <p class="photo-date">${photo.date}</p>
          <p class="photo-caption">${photo.caption}</p>
        </div>
      </div>
    `;
    item.querySelector(".photo-card").addEventListener("click", () => {
      openLightbox(photo.src, photo.date, photo.caption);
    });
    container.appendChild(item);
  });
}

function renderMemories() {
  const grid = document.getElementById("memories-grid");
  memoryCards.forEach((card) => {
    const el = document.createElement("article");
    el.className = "memory-card reveal";
    el.innerHTML = `
      <img src="${card.src}" alt="${card.title}" loading="lazy" />
      <div class="memory-body">
        <span class="memory-date">${card.date}</span>
        <h3 class="memory-title">${card.title}</h3>
        <p class="memory-text">${card.description}</p>
        <p class="memory-quote">“${card.quote}”</p>
      </div>
    `;
    el.querySelector("img").addEventListener("click", () => {
      openLightbox(card.src, `${card.title} · ${card.date}`, card.quote);
    });
    grid.appendChild(el);
  });
}

/* =========================================================
   2. INTERACCIONES (Botón portada, carta, sorpresa, música)
========================================================= */
function setupInteractions() {
  const startBtn = document.getElementById("start-btn");
  const mainContent = document.getElementById("main-content");
  const music = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");

  // Botón principal de la portada
  startBtn.addEventListener("click", () => {
    mainContent.classList.add("visible");
    spawnHearts(18);
    setTimeout(() => {
      mainContent.scrollIntoView({ behavior: "smooth" });
    }, 200);

    // Intenta reproducir música si existe el archivo
    music.play().then(() => {
      musicIcon.textContent = "🔊";
    }).catch(() => {});
  });

  // Control manual de música
  musicBtn.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(() => {});
      musicIcon.textContent = "🔊";
    } else {
      music.pause();
      musicIcon.textContent = "🎵";
    }
  });

  // Sobre / carta interactiva
  const envelope = document.getElementById("envelope");
  const toggleLetterBtn = document.getElementById("toggle-letter-btn");

  const toggleLetter = () => {
    const isOpen = envelope.classList.toggle("open");
    toggleLetterBtn.textContent = isOpen ? "Cerrar carta 💌" : "Abrir carta 💌";
    if (isOpen) spawnHearts(12);
  };

  envelope.addEventListener("click", toggleLetter);
  toggleLetterBtn.addEventListener("click", toggleLetter);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleLetter();
    }
  });

  // Sorpresa final
  const finalBtn = document.getElementById("final-btn");
  const finalMessage = document.getElementById("final-message");

  finalBtn.addEventListener("click", () => {
    finalMessage.classList.add("revealed");
    finalBtn.style.display = "none";
    spawnHearts(28);
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

function openLightbox(src, date, caption) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-date").textContent = date;
  document.getElementById("lightbox-caption").textContent = caption;
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

/* =========================================================
   3. CONTADOR DE TIEMPO JUNTOS
========================================================= */
function updateLoveCounter() {
  const now = new Date();
  const diff = Math.max(0, now - RELATIONSHIP_START);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

/* =========================================================
   4. CORAZONES FLOTANTES
========================================================= */
function spawnHearts(count = 15) {
  const container = document.getElementById("hearts-container");
  const emojis = ["❤️", "💖", "✨", "💕"];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${3 + Math.random() * 2.5}s`;
    heart.style.animationDelay = `${Math.random() * 0.6}s`;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
}

/* =========================================================
   5. ANIMACIONES AL HACER SCROLL
========================================================= */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* =========================================================
   6. NIEVE Y PARTÍCULAS BRILLANTES EN CANVAS
========================================================= */
function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakeCount = width < 768 ? 45 : 80;
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.8 + 0.8,
    speed: Math.random() * 0.9 + 0.35,
    drift: Math.random() * 0.6 - 0.3,
    gold: Math.random() > 0.82
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.gold ? "rgba(246, 224, 139, 0.78)" : "rgba(255, 248, 240, 0.72)";
      ctx.fill();

      f.y += f.speed;
      f.x += f.drift;

      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    }
    requestAnimationFrame(draw);
  }

  draw();
}
