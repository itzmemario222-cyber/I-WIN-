
const quotes = [
  "Life is hard. After all, it kills you. - Katharine Hepburn",
  "Too many people prefer gentle lies to hard truths. - Shane Parrish",
  "Pain is temporary, but the lessons it teaches are lasting. - Unknown",
  "Discipline is the bridge between goals and accomplishment. - Jim Rohn",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill"
];

const stories = [
  "Arjuna resisted even the most beautiful temptations to master his skill.",
  "Bruce Lee avoided distractions to achieve mastery in martial arts.",
  "Alexander the Great focused solely on conquests, resisting indulgences.",
  "Elon Musk prioritizes goals over comfort, building multiple companies with relentless dedication."
];

function showNotification() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  const story = stories[Math.floor(Math.random() * stories.length)];
  const message = `${quote}\n\n${story}`;

  if (Notification.permission === "granted") {
    const notification = new Notification("🔥 No-Lose Alert 🔥", {
      body: message,
      icon: "icon.png"
    });
    notification.onclick = () => {
      window.focus();
      alert(message + '\n\nTap OK to refuse to lose!');
    };
  }
}

if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

setInterval(showNotification, 60 * 60 * 1000); // hourly

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    const story = stories[Math.floor(Math.random() * stories.length)];
    alert(`${quote}\n\n${story}\n\nRefuse to lose!`);
  }
});

let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'block';
});
installBtn.addEventListener('click', async () => {
  installBtn.style.display = 'none';
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
});


if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log('Service Worker registered for offline use'));
}