// Typewriter style for heading

const text = "APPOINT Mr. Sayan Ghosh";
const el = document.getElementById("heading");

let i = 0;
let typing = true; // true = typing, false = erasing

function loopType() {
  if (typing) {
    el.textContent = text.substring(0, i + 1);
    i++;
    if (i === text.length) {
      typing = false;
      setTimeout(loopType, 2000); // pause 2s after fully typed
      return;
    }
  } else {
    el.textContent = text.substring(0, i - 1);
    i--;
    if (i === 0) {
      typing = true;
      setTimeout(loopType, 500); // small pause before retyping
      return;
    }
  }
  setTimeout(loopType, typing ? 120 : 80);
}

loopType();


// Typewriter style for input placeholders

function typewriterPlaceholder(el, text, typeSpeed = 80, eraseSpeed = 40, pauseAfterType = 2000, pauseAfterErase = 500) {
  let i = 0;
  let typing = true;

  function loop() {
    if (typing) {
      el.placeholder = text.substring(0, i + 1);
      i++;
      if (i === text.length) {
        typing = false;
        setTimeout(loop, pauseAfterType);
        return;
      }
    } else {
      el.placeholder = text.substring(0, i - 1);
      i--;
      if (i === 0) {
        typing = true;
        setTimeout(loop, pauseAfterErase);
        return;
      }
    }
    setTimeout(loop, typing ? typeSpeed : eraseSpeed);
  }

  loop();
}

typewriterPlaceholder(document.getElementById("name-input"), "Your name...");
typewriterPlaceholder(document.getElementById("place-input"), "Enter place name...");


// Submit button: arrow flight + confetti burst

const btn = document.getElementById('sendBtn');
const confettiColors = ['#FF5FA2', '#FFD23F', '#4FC3F7', '#4ECB8C', '#9B7EDE'];

function burstConfetti(originEl) {
  const rect = originEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const pieceCount = 16;

  for (let p = 0; p < pieceCount; p++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 70;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 20; // slight upward bias

    piece.style.left = originX + 'px';
    piece.style.top = originY + 'px';
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.setProperty('--tx', tx + 'px');
    piece.style.setProperty('--ty', ty + 'px');
    piece.style.setProperty('--rot', (Math.random() * 360) + 'deg');

    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

if (btn) {
  btn.addEventListener('click', async () => {
    btn.classList.remove('launch');
    void btn.offsetWidth;
    btn.classList.add('launch');
    burstConfetti(btn);

    // Collect form data
    const data = {
      name: document.getElementById('name-input').value,
      place: document.getElementById('place-input').value,
      purpose: document.querySelector('select.inputs').value,
      date: document.getElementById('date_fix').value,
      time: document.getElementById('time_fix').value
    };

    // Basic validation
    if (!data.name || !data.place || !data.purpose || !data.date || !data.time) {
      alert('Please fill all fields before sending!');
      return;
    }

    try {
        const res = await fetch('https://appoint-me-pt97.onrender.com/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (!result.success) {
        alert('Something went wrong, try again!');
      }
    } catch (err) {
      console.error(err);
      alert('Could not reach the server.');
    }
  });

  btn.addEventListener('animationend', (e) => {
    if (e.target.tagName === 'svg' || e.target instanceof SVGElement) {
      btn.classList.remove('launch');
    }
  });
}