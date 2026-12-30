// Crochet&Mi: tabs, gallery, popup and featured creation.
// Your products are in products.js.

const byId = (id) => document.getElementById(id);
const photoUrl = (file) => `photos/${encodeURIComponent(file)}`;
const priceText = (product) => (product.price ? `Rs. ${product.price}` : 'Ask for price');

// --- TABS ---
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.nav-tab').forEach(btn =>
    btn.classList.toggle('active', btn.getAttribute('onclick').includes(tabId)));
  byId(tabId).style.display = '';
  byId('pageTitle').textContent = tabId === 'gallery-section' ? 'Crochet Gallery' : 'Welcome!';
}

// --- GALLERY ---
function showGallery() {
  byId('galleryGrid').innerHTML = '';
  PRODUCTS.forEach(product => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.innerHTML = `
      <div class="gallery-image" style="position: relative;">
        <span class="item-tag"></span>
        ${product.soldOut ? '<span style="position: absolute; top: 10px; right: 10px; background: #FFB6C1; color: white; padding: 5px 10px; border-radius: 15px; font-size: 0.8em; font-weight: bold; z-index: 10;">Out of Stock</span>' : ''}
        <img src="${photoUrl(product.photos[0])}" alt="" loading="lazy" decoding="async">
      </div>
      <h3></h3>
      <span class="price"></span>
    `;
    item.querySelector('.item-tag').textContent = product.category || 'Handmade';
    item.querySelector('h3').textContent = product.name;
    item.querySelector('.price').textContent = priceText(product);
    item.onclick = () => openProductModal(product);
    item.onkeydown = (e) => { if (e.key === 'Enter') openProductModal(product); };
    byId('galleryGrid').appendChild(item);
  });
}

// --- POPUP ---
let currentSlide = 0;

function openProductModal(product) {
  currentSlide = 0;
  byId('modalProductTitle').textContent = product.name;
  byId('modalProductPrice').textContent = priceText(product);
  byId('modalProductDescription').textContent = product.description;

  byId('modalSlides').innerHTML = '';
  product.photos.forEach((file, index) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (index === 0 ? ' active' : '');
    const img = document.createElement('img');
    img.src = photoUrl(file);
    img.alt = `${product.name}, photo ${index + 1}`;
    slide.appendChild(img);
    byId('modalSlides').appendChild(slide);
  });
  const arrows = product.photos.length > 1 ? 'flex' : 'none';
  byId('prevBtn').style.display = arrows;
  byId('nextBtn').style.display = arrows;

  if (product.soldOut) {
    byId('orderButtonContainer').innerHTML = `
      <div style="text-align: center; margin-top: 20px;">
        <span style="color: #ff6b6b; font-weight: bold; font-size: 1.1em; display: block; margin-bottom: 10px;">🚫 Out of Stock</span>
        <span style="color: #666; font-size: 0.9em;">This item is currently unavailable</span>
      </div>`;
  } else {
    byId('orderButtonContainer').innerHTML = `
      <a id="orderBtn" href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener" class="button primary" style="width: 100%; margin-top: 20px;">Order on Instagram ✨</a>
      <p class="handwritten" style="margin-top: 8px;">This copies your order message. Just paste it in my DM!</p>`;
    byId('orderBtn').onclick = () => copyMessage(product);
  }

  byId('productModal').style.display = 'block';
  byId('productModal').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function copyMessage(product) {
  const message = product.price
    ? `Hi! I'd like to order: ${product.name} (${priceText(product)}). Is it available?`
    : `Hi! I like your ${product.name}. How much is it?`;
  navigator.clipboard?.writeText(message).catch(() => {});
}

function closeModal() {
  byId('productModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  if (slides.length <= 1) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

// --- FEATURED CREATION ---
const featured = PRODUCTS.filter(product => product.featured);
let currentFeatured = 0;
let slideTimer;

function showFeatured() {
  const product = featured[currentFeatured];
  const img = document.createElement('img');
  img.src = photoUrl(product.photos[0]);
  img.alt = product.name;
  byId('featuredSlides').replaceChildren(img);
  byId('featuredTitle').textContent = `${product.name} `;
  byId('featuredTitle').insertAdjacentHTML('beforeend', '<i class="fas fa-heart"></i>');
  byId('featuredDescription').textContent = product.description;
  document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === currentFeatured));
}

function changeFeaturedSlide(direction) {
  currentFeatured = (currentFeatured + direction + featured.length) % featured.length;
  showFeatured();
  clearInterval(slideTimer);
  slideTimer = setInterval(() => changeFeaturedSlide(1), 5000);
}

function startFeatured() {
  if (featured.length === 0) {
    document.querySelector('.featured-card').style.display = 'none';
    return;
  }
  if (featured.length > 1) {
    byId('featuredDots').innerHTML = featured.map(() => '<span class="dot"></span>').join('');
    slideTimer = setInterval(() => changeFeaturedSlide(1), 5000);
  } else {
    document.querySelectorAll('.slide-arrow').forEach(arrow => arrow.style.display = 'none');
  }
  showFeatured();
}

// --- START ---
byId('closeModal').onclick = closeModal;
byId('prevBtn').onclick = () => changeSlide(-1);
byId('nextBtn').onclick = () => changeSlide(1);
window.onclick = (e) => { if (e.target === byId('productModal')) closeModal(); };
window.onkeydown = (e) => { if (e.key === 'Escape') closeModal(); };
showGallery();
startFeatured();
switchTab('home-section');
