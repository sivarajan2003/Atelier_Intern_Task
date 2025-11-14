// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const mainNav = document.getElementById('mainNav');
menuBtn && menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
  mainNav.style.display = expanded ? 'none' : 'block';
});

// Auto year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Simple hero slider
(function(){
  const slider = document.getElementById('heroSlider');
  if (!slider) return;
  const slides = slider.querySelectorAll('.slide');
  let idx = 0;
  function show(i){
    slider.style.transform = `translateX(-${100 * i}%)`;
    idx = i;
  }
  // create wrapper to allow transform (we used flex, so move children)
  slider.style.transition = 'transform 0.5s ease';
  // controls
  const next = document.getElementById('heroNext');
  const prev = document.getElementById('heroPrev');
  next && next.addEventListener('click', ()=> show((idx+1) % slides.length));
  prev && prev.addEventListener('click', ()=> show((idx-1 + slides.length) % slides.length));

  // auto-play
  let autoplay = setInterval(()=> show((idx+1)%slides.length), 5000);

  // pause on hover
  slider.addEventListener('mouseenter', ()=> clearInterval(autoplay));
  slider.addEventListener('mouseleave', ()=> autoplay = setInterval(()=> show((idx+1)%slides.length), 5000));
})();

// enable horizontal scrolling with mouse wheel for product strips
document.querySelectorAll('.product-strip').forEach(strip=>{
  strip.addEventListener('wheel', (e)=>{
    if (e.deltaY == 0) return;
    e.preventDefault();
    strip.scrollLeft += e.deltaY;
  }, {passive:false});
});

// Add-to-cart mock interaction
document.querySelectorAll('.add').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const card = e.target.closest('.product-card, .grid-card');
    const title = card ? (card.querySelector('h4') || card.querySelector('h3')) : null;
    alert((title ? title.textContent : 'Item') + ' added to cart (demo)');
  });
});
