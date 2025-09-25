console.log('Hello!');
const startDate = new Date("2023-10-03T01:00:00"); 

function updateCounter() {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();
  let hours = now.getHours() - startDate.getHours();
  let minutes = now.getMinutes() - startDate.getMinutes();
  let seconds = now.getSeconds() - startDate.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) { 
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate(); 
    months--; 
  }
  if (months < 0) { months += 12; years--; }

  document.getElementById("contador").textContent =
    `${years} anos, ${months} meses, ${days} dias, ${hours.toString().padStart(2,'0')} horas, ${minutes.toString().padStart(2,'0')} minutos, ${seconds.toString().padStart(2,'0')} segundos`;
}

document.addEventListener("DOMContentLoaded", () => {
  const unlockBtn = document.getElementById("unlock-btn");
  const lockScreen = document.getElementById("lock-screen");
  const iframe = document.getElementById("spotify-player");

  let spotifyPlayer;

  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController(iframe, {}, (controller) => {
      spotifyPlayer = controller;
    });
  };

  unlockBtn.addEventListener("click", () => {
    lockScreen.classList.add("fade-out");

    if (spotifyPlayer) {
      spotifyPlayer.play().catch(err => console.log("Erro ao dar play:", err));
    }

    setTimeout(() => {
      lockScreen.style.display = "none";
    }, 1000);

    setInterval(updateCounter, 1000);
    updateCounter();
  });
});

