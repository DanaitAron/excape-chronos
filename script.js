const slides = document.querySelectorAll('.slide');
let current = 0;

// Buttons
document.querySelectorAll('.next').forEach(btn => {
  btn.addEventListener('click', nextSlide);
});
document.querySelectorAll('.back').forEach(btn => {
  btn.addEventListener('click', prevSlide);
});

function nextSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

function prevSlide() {
  slides[current].classList.remove('active');
  current = (current - 1 + slides.length) % slides.length;
  slides[current].classList.add('active');
}

function restartGame() {
  slides[current].classList.remove('active');
  current = 0;
  slides[current].classList.add('active');
}

// Snowfall effect
function snow() {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = '❄';
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (10 + Math.random() * 15) + 'px';
  flake.style.animationDuration = (5 + Math.random() * 5) + 's';
  document.body.appendChild(flake);
  setTimeout(() => flake.remove(), 10000);
}
setInterval(snow, 200);
snow();

// Restart game button
document.querySelectorAll('.restart').forEach(btn => {
  btn.addEventListener('click', restartGame);
});
