// Fort information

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

// Continuous circular rotation

const orbit = document.getElementById("orbit");
const options = document.getElementById("fort-options");

const motion = matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let angle = -Math.PI / 2;
let lastTime = null;

// Higher value means faster rotation
const rotationSpeed = 0.00018;

const buttons = forts.map((fort, index) => {
  const button = document.createElement("button");

  button.className = "fort-option";
  button.textContent = fort.name;

  button.onclick = () => {
    selectFort(index);
  };

  options.appendChild(button);

  return button;
});

function selectFort(index) {
  const fort = forts[index];

  document.getElementById("fort-name").textContent =
    fort.name;

  document.getElementById("fort-district").textContent =
    "District: " + fort.district;

  document.getElementById("fort-info").textContent =
    fort.info;

  buttons.forEach((button, i) => {
    button.classList.toggle("active", i === index);
    button.setAttribute(
      "aria-pressed",
      String(i === index)
    );
  });
}

function positionForts() {
  const width = orbit.clientWidth;
  const height = orbit.clientHeight;

  const buttonWidth = buttons[0].offsetWidth;

  const buttonHeight = Math.max(
    ...buttons.map(button => button.offsetHeight)
  );

  const radiusX = (width - buttonWidth) / 2 - 5;
  const radiusY = (height - buttonHeight) / 2 - 8;

  buttons.forEach((button, i) => {
    const a =
      angle + i * Math.PI * 2 / forts.length;

    const x =
      width / 2 + Math.cos(a) * radiusX;

    const y =
      height / 2 + Math.sin(a) * radiusY;

    button.style.left = x + "px";
    button.style.top = y + "px";
  });
}

function rotateForts(time) {
  const delta = lastTime === null
    ? 0
    : Math.min(time - lastTime, 50);

  lastTime = time;

  if (!motion.matches) {
    angle += delta * rotationSpeed;
  }

  positionForts();

  requestAnimationFrame(rotateForts);
}

selectFort(0);
requestAnimationFrame(rotateForts);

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
    sound.setAttribute(
      "aria-label",
      "Try playing sound"
    );
  }
};

document.getElementById("skip").onclick = closeIntro;

video.onended = closeIntro;
video.onerror = closeIntro;

if (video.error) {
  closeIntro();
}

// Waving grass background

const canvas = document.getElementById("grass-bg");
const ctx = canvas.getContext("2d");

let blades = [];
let width = 0;
let height = 0;
let sky;

function resizeGrass() {
  width = innerWidth;
  height = innerHeight;

  const dpr = Math.min(devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  sky = ctx.createLinearGradient(
    0, 0, 0, height
  );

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
      color: colors[
        Math.floor(Math.random() * colors.length)
      ]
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