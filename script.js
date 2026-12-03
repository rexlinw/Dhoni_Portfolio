// Cinematic intro gate — fail open so the page remains usable.
const intro = document.getElementById('introScreen');
const enterButton = document.getElementById('enterButton');
const introSkip = document.getElementById('introSkip');
let introClosed = false;
function closeIntro() {
  if (!intro || introClosed) return;
  introClosed = true;
  document.body.classList.remove('loading');
  document.body.style.overflow = '';
  intro.classList.add('exit');
  window.setTimeout(() => { if (intro.isConnected) intro.remove(); }, 1350);
}
if (enterButton) enterButton.addEventListener('click', closeIntro);
if (introSkip) introSkip.addEventListener('click', closeIntro);
// Automatic escape hatch in case an interaction is missed or scripts partially fail.
window.setTimeout(closeIntro, 4800);

// Mobile navigation
const menuButton = document.getElementById('mobileMenu');
const nav = document.getElementById('mainNav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Fine pointer custom cursor; hidden on touch devices through CSS.
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
if (dot && ring && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`;
  });
  document.querySelectorAll('a,button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

// Reveal elements as they enter the viewport.
const revealEls = document.querySelectorAll('.section-meta,.manifesto-grid,.manifesto-photo,.section-heading,.timeline-list,.timeline-detail,.csk-content,.stat-card,.gallery-item');
revealEls.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// Interactive career timeline.
const moments = {
  2004: {kicker:'THE BEGINNING',title:'A NEW NAME<br>ON THE SCORECARD.',body:'Dhoni makes his international debut against Bangladesh, beginning a journey that would redefine the role of an Indian wicketkeeper-batter.',photo:'assets/dhoni-mandar.jpg',alt:'MS Dhoni at Adelaide Oval'},
  2007: {kicker:'THE FIRST WORLD TITLE',title:'A NEW GENERATION<br>OF BELIEF.',body:'At the inaugural ICC Men’s T20 World Cup, Dhoni leads a young Indian side to the title in South Africa — and announces himself as a leader for the big stage.',photo:'assets/dhoni-jaydeep.jpg',alt:'MS Dhoni during training'},
  2011: {kicker:'THE NIGHT IN MUMBAI',title:'THE SIX THAT<br>STAYED FOREVER.',body:'India wins the 2011 ICC Cricket World Cup. Dhoni finishes the final with a six that becomes one of the most remembered images in Indian sport.',photo:'assets/dhoni-ministry.jpg',alt:'MS Dhoni in 2011'},
  2013: {kicker:'THE FINAL PIECE',title:'A UNIQUE PLACE<br>IN HISTORY.',body:'India lifts the ICC Champions Trophy. Dhoni becomes the first captain to win all three major ICC limited-overs trophies available at the time.',photo:'assets/dhoni-mandar.jpg',alt:'MS Dhoni at Adelaide Oval'},
  2020: {kicker:'THE INTERNATIONAL FAREWELL',title:'THE END OF AN ERA.<br>NOT THE LEGACY.',body:'Dhoni announces his retirement from international cricket. The influence of his calm leadership and fearless approach continues to inspire.',photo:'assets/dhoni-2016.jpg',alt:'MS Dhoni in the late 2010s'}
};
document.querySelectorAll('.timeline-stop').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.timeline-stop').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
    button.classList.add('active'); button.setAttribute('aria-selected','true');
    const year = button.dataset.year, data = moments[year];
    const img = document.getElementById('timelinePhoto');
    img.style.opacity = '0';
    setTimeout(() => { img.src = data.photo; img.alt = data.alt; img.onload = () => img.style.opacity = '1'; }, 180);
    document.getElementById('detailYear').textContent = year;
    document.getElementById('detailKicker').textContent = data.kicker;
    document.getElementById('detailTitle').innerHTML = data.title;
    document.getElementById('detailBody').textContent = data.body;
  });
});

// Count-up statistics once visible.
const counters = document.querySelectorAll('.count');
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target, target = Number(el.dataset.count), duration = 1200, start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick); countObserver.unobserve(el);
  });
}, {threshold:.5});
counters.forEach(el => countObserver.observe(el));

// Full-screen gallery with keyboard and arrow navigation.
const galleryItems = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
let currentImage = 0;
function showImage(index) {
  currentImage = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentImage];
  lightboxImg.src = item.dataset.full;
  lightboxImg.alt = item.querySelector('img').alt;
  lightboxCaption.textContent = item.dataset.caption;
}
function openGallery(index) {
  showImage(index); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeGallery() {
  lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
galleryItems.forEach((item, index) => item.addEventListener('click', () => openGallery(index)));
document.getElementById('lightboxClose').addEventListener('click', closeGallery);
document.getElementById('lightboxPrev').addEventListener('click', () => showImage(currentImage - 1));
document.getElementById('lightboxNext').addEventListener('click', () => showImage(currentImage + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeGallery(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowRight') showImage(currentImage + 1);
  if (e.key === 'ArrowLeft') showImage(currentImage - 1);
});

// Smooth in-page navigation with a little offset for the sticky header.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
});
