// Fort cards

const forts = [
  {
    name: "Shivneri",
    district: "Pune",
    info: "Birthplace of Shivaji Maharaj (1630)."
  },
  {
    name: "Raigad",
    district: "Raigad",
    info: "Capital of Swarajya and site of the 1674 coronation."
  },
  {
    name: "Rajgad",
    district: "Pune",
    info: "Capital of Swarajya before Raigad."
  },
  {
    name: "Sinhagad",
    district: "Pune",
    info: "Tanaji Malusare died retaking it in 1670."
  },
  {
    name: "Pratapgad",
    district: "Satara",
    info: "Site of the 1659 battle with Afzal Khan."
  },
  {
    name: "Sindhudurg",
    district: "Sindhudurg",
    info: "Sea fort off Malvan, begun in 1664."
  }
];

document.getElementById("forts").innerHTML =
  forts.map(f => `
    <div class="card">
      <h2>${f.name}</h2>
      <p><b>District:</b> ${f.district}</p>
      <p>${f.info}</p>
    </div>
  `).join("");

// Video intro

const intro = document.getElementById("intro");
const video = document.getElementById("v");
const sound = document.getElementById("sound");

function closeIntro() {
  video.pause();
  intro.remove();
}

sound.onclick = async () => {
  video.muted = false;
  video.currentTime = 0;

  try {
    await video.play();
    sound.style.display = "none";
  } catch {
    sound.setAttribute("aria-label", "Try playing sound");
  }
};

document.getElementById("skip").onclick = closeIntro;

video.onended = closeIntro;
video.onerror = closeIntro;

// Waving grass

const canvas = document.getElementById("grass-bg");
const ctx = canvas.getContext("2d");

const motion = matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let blades = [];
let width;
let height;
let sky;

function resizeGrass() {
  width = innerWidth;
  height = innerHeight;

  const dpr = Math.min(devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#e1efc6");
  sky.addColorStop(1, "#8bbb58");

  const colors = [
    "#568f35",
    "#74aa42",
    "#8dbd52",
    "#467d2e"
  ];

  blades = Array.from(
    { length: Math.floor(width * 3) },
    () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      h: 12 + Math.random() * 30,
      color: colors[Math.floor(Math.random() * 4)]
    })
  ).sort((a, b) => a.y - b.y);
}

function drawGrass(time) {
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const t = motion.matches ? 0 : time * 0.002;

  for (const b of blades) {
    const sway =
      Math.sin(t + b.x * 0.018 + b.y * 0.01)
      * b.h * 0.3;

    ctx.fillStyle = b.color;

    ctx.beginPath();
    ctx.moveTo(b.x - 2, b.y);

    ctx.quadraticCurveTo(
      b.x + sway * 0.3,
      b.y - b.h * 0.6,
      b.x + sway,
      b.y - b.h
    );

    ctx.quadraticCurveTo(
      b.x + 3,
      b.y - b.h * 0.4,
      b.x + 2,
      b.y
    );

    ctx.fill();
  }

  requestAnimationFrame(drawGrass);
}

resizeGrass();

addEventListener("resize", resizeGrass);

requestAnimationFrame(drawGrass);