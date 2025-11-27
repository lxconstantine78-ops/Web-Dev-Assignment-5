// Gallery data
const galleryData = [
  { src: 'img/portrait sketch.jpeg', category: 'sketches', caption: 'Portrait Sketch Study' },
  { src: 'img/Fantasy.jpeg', category: 'digital', caption: 'Digital Fantasy Landscape' },
  { src: 'img/Emotions.jpeg', category: 'paintings', caption: 'Abstract Emotions' },
  { src: 'img/ptportrait.jpeg', category: 'portraits', caption: 'Character Portrait' },
  { src: 'img/anatomy.jpeg', category: 'sketches', caption: 'Anatomy Practice' },
  { src: 'img/prowler.jpg', category: 'digital', caption: 'Cyberpunk Character' },
  { src: 'img/sunset.jpeg', category: 'paintings', caption: 'Sunset Serenity' },
  { src: 'img/expressive.jpeg', category: 'portraits', caption: 'Expressive Portrait' },
  { src: 'img/concept.jpeg', category: 'digital', caption: 'Concept Art Design' },
  { src: 'img/urban.jpeg', category: 'sketches', caption: 'Urban Sketching' },
  { src: 'img/nature.jpeg', category: 'paintings', caption: "Nature's Palette" },
  { src: 'img/minimalist.jpeg', category: 'portraits', caption: 'Minimalist Portrait' }
];

function generateGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  galleryData.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = `gallery-item ${item.category}`;

    div.innerHTML = `
      <img loading="lazy" src="${item.src}" alt="${item.caption}">
      <div class="gallery-caption">${item.caption}</div>
    `;

    div.onclick = () => openLightbox(item.src, item.caption);
    grid.appendChild(div);
  });
}

function openLightbox(src, caption) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  lightboxImage.src = src;
  lightboxImage.alt = caption;
  lightbox.classList.add('active');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
}

function filterGallery(category) {
  document
    .querySelectorAll('.category-btn')
    .forEach(btn => btn.classList.remove('active'));

  const activeBtn = [...document.querySelectorAll('.category-btn')].find(btn =>
    btn.textContent.toLowerCase().includes(category.replace('art', '').trim())
  );
  if (activeBtn) activeBtn.classList.add('active');

  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Navigation
const navLinks = document.getElementById('navLinks');
const mobileMenu = document.querySelector('.mobile-menu');

function toggleMenu() {
  navLinks.classList.toggle('active');
}

// UPDATED navigate: hide all sections, show only target
function navigate(sectionId) {
  const sections = document.querySelectorAll('main section');
  sections.forEach(sec => sec.classList.add('hidden'));

  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.remove('hidden');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  navLinks.classList.remove('active');
}

// Hero image slideshow (optional)
let currentSlide = 0;
const slides = ['image1.jpg', 'image2.jpg', 'image3.jpg']; // replace with real images
const heroImage = document.querySelector('.hero-image');

function showSlide(index) {
  if (heroImage && slides.length > 0) {
    heroImage.style.backgroundImage = `url(${slides[index]})`;
  }
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  generateGallery();
  showSlide(currentSlide);
  setInterval(nextSlide, 5000);
});