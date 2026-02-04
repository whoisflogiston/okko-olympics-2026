const countdownEl = document.getElementById('countdown');
const confirmBtn = document.getElementById('confirmBtn');
const promoBlock = document.getElementById('promoBlock');
const sportCards = Array.from(document.querySelectorAll('.sport-card'));

const targetDate = new Date(Date.UTC(2026, 1, 6, 19, 0, 0));

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = Date.now();
  let diff = targetDate.getTime() - now;

  if (diff < 0) diff = 0;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  countdownEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

function updateButtonState() {
  const selectedCount = sportCards.filter((card) => card.classList.contains('selected')).length;
  confirmBtn.disabled = selectedCount === 0;
}

sportCards.forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('selected');
    updateButtonState();
  });
});

confirmBtn.addEventListener('click', () => {
  if (confirmBtn.disabled) return;
  promoBlock.classList.add('show');
  promoBlock.setAttribute('aria-hidden', 'false');
  promoBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sportCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 40}ms`;
  revealObserver.observe(card);
});
