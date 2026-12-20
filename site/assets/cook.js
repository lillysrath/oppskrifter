// "Lag nå": keeps the screen on and makes the ingredients tickable.
const button = document.querySelector('#cook');
const note = document.querySelector('#cook-note');
const boxes = [];
let cooking = false;
let lock;

// Only the lists under "Ingredienser", not bullets in later sections such as tips.
for (const li of document.querySelectorAll('#ingredienser ~ ul:not(h2:not(#ingredienser) ~ ul) > li')) {
  const label = document.createElement('label');
  const box = Object.assign(document.createElement('input'), { type: 'checkbox', disabled: true });
  const text = document.createElement('span');
  text.append(...li.childNodes);
  label.append(box, text);
  li.append(label);
  boxes.push(box);
}

async function keepScreenOn() {
  try {
    const granted = await navigator.wakeLock.request('screen');
    if (!cooking) return granted.release(); // stopped while waiting
    lock = granted;
    note.textContent = 'Skjermen holdes på.';
  } catch {
    if (cooking) note.textContent = 'Skjermen kan slå seg av. Nettleseren lar oss ikke holde den på.';
  }
}

button.hidden = false;
button.addEventListener('click', () => {
  cooking = !cooking;
  document.body.classList.toggle('cooking', cooking);
  button.textContent = cooking ? 'Ferdig' : 'Lag nå';
  for (const box of boxes) {
    box.disabled = !cooking;
    box.checked = false;
  }
  note.textContent = '';
  if (cooking) keepScreenOn();
  else lock?.release();
});

// The browser drops the lock when the page is hidden, so ask again when it comes back.
document.addEventListener('visibilitychange', () => {
  if (cooking && document.visibilityState === 'visible') keepScreenOn();
});
