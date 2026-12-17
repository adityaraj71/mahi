const box = document.getElementById("photoBox");
const imgs = Array.from(box.querySelectorAll("img"));
const reveal = document.getElementById("reveal");
const finalScreen = document.getElementById("final");
const nextBtn = document.getElementById("nextScene");

let idx = 0;

box.addEventListener("click", () => {
  imgs[idx].classList.remove("active");
  idx = (idx + 1) % imgs.length;
  imgs[idx].classList.add("active");

  // When slideshow completes one FULL loop → show reveal
  if (idx === 0) {
    reveal.style.display = "flex";
  }

  // Play music
  const audio = document.getElementById("bgMusic");
  if (audio.paused) audio.play().catch(()=>{});
});

// Continue button → final scene
nextBtn.addEventListener("click", () => {
  reveal.style.display = "none";
  finalScreen.style.display = "flex";
});
/* ------------------ BALLOONS GENERATOR ------------------ */
const balloonLayer = document.getElementById("balloonLayer");

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  const size = Math.random() * 40 + 40;
  balloon.style.width = size + "px";
  balloon.style.height = size * 1.3 + "px";

  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.background = `hsl(${Math.random()*360}, 80%, 70%)`;

  balloon.style.animationDuration = (Math.random() * 6 + 5) + "s";

  balloonLayer.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 12000);
}

setInterval(createBalloon, 500); // Keep creating balloons

