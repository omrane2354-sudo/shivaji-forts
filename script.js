// Fort information

const forts = [
  {
    name: "Shivneri",
    district: "Pune",
    location: "Junnar, Pune",
    icon: "icon-fort",
    info: "Birthplace of Shivaji Maharaj (1630).",
    terrain: "A hill fort near Junnar with historic gateways, stone steps and views of the surrounding hills.",
    link: "https://maharashtratourism.gov.in/fort/shivneri/"
  },
  {
    name: "Raigad",
    district: "Raigad",
    location: "Near Mahad, Raigad",
    icon: "icon-crown",
    info: "Capital of Swarajya and site of the 1674 coronation.",
    terrain: "Explore the historic hilltop complex, including the royal area and Jagadishwar Temple. Access options include trekking and the ropeway when operating.",
    link: "https://maharashtratourism.gov.in/districts/raigad/"
  },
  {
    name: "Rajgad",
    district: "Pune",
    location: "Pune district",
    icon: "icon-mountain",
    info: "Capital of Swarajya before Raigad.",
    terrain: "A Sahyadri hill fort with long fort walls and steep sections. Choose a route suited to your experience and check local conditions.",
    link: "https://maharashtratourism.gov.in/fort/rajgad/"
  },
  {
    name: "Sinhagad",
    district: "Pune",
    location: "Near Pune",
    icon: "icon-peak",
    info: "Tanaji Malusare died retaking it in 1670.",
    terrain: "A historic hill fort with walking trails and scenic viewpoints. Some routes are steeper than others.",
    link: "https://maharashtratourism.gov.in/fort/sinhagad/"
  },
  {
    name: "Pratapgad",
    district: "Satara",
    location: "Near Mahabaleshwar, Satara",
    icon: "icon-flag",
    info: "Site of the 1659 battle with Afzal Khan.",
    terrain: "Explore the hilltop fortifications, gateways and Bhavani Temple. Expect uneven stone surfaces and steps.",
    link: "https://maharashtratourism.gov.in/fort/pratapgad/"
  },
  {
    name: "Sindhudurg",
    district: "Sindhudurg",
    location: "Malvan coast",
    icon: "icon-sea",
    info: "Sea fort off Malvan, begun in 1664.",
    terrain: "A coastal sea fort reached by boat. Check boat availability and sea conditions before planning a visit.",
    link: "https://maharashtratourism.gov.in/fort/sindhudurg/"
  }
];

// Circular fort explorer

const orbit = document.getElementById("orbit");
const ring = document.querySelector(".orbit-ring");
const options = document.getElementById("fort-options");

const motion = matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let selected = 0;
let angle = -Math.PI / 2;
let lastTime = null;
let center = 0;
let radius = 0;

const rotationSpeed = 0.00018;

const buttons = forts.map((fort, index) => {
  const button = document.createElement("button");

  button.className = "fort-option";

  button.innerHTML = `
    <svg class="line-icon" aria-hidden="true">
      <use href="#${fort.icon}"/>
    </svg>
    <span>${fort.name}</span>
  `;

  button.onclick = () => selectFort(index);

  options.appendChild(button);

  return button;
});

function selectFort(index) {
  selected = index;

  const fort = forts[index];

  document.getElementById("fort-name").textContent =
    fort.name;

  document.getElementById("fort-district").textContent =
    fort.district;

  document.getElementById("fort-info").textContent =
    fort.info;

  document.getElementById("selected-icon")
    .setAttribute("href", "#" + fort.icon);

  buttons.forEach((button, i) => {
    button.classList.toggle("active", i === index);
    button.setAttribute("aria-pressed", String(i === index));
  });
}

function resizeOrbit() {
  center = orbit.clientWidth / 2;

  const buttonSize = Math.max(
    buttons[0].offsetWidth,
    buttons[0].offsetHeight
  );

  radius = Math.max(0, center - buttonSize / 2 - 4);

  ring.style.width = radius * 2 + "px";
  ring.style.height = radius * 2 + "px";
  ring.style.left = center - radius + "px";
  ring.style.top = center - radius + "px";

  positionForts();
}

function positionForts() {
  buttons.forEach((button, i) => {
    const a = angle + i * Math.PI * 2 / forts.length;

    button.style.left =
      center + Math.cos(a) * radius + "px";

    button.style.top =
      center + Math.sin(a) * radius + "px";
  });
}

function rotateForts(time) {
  const delta = lastTime === null
    ? 0
    : Math.min(time - lastTime, 50);

  lastTime = time;

  if (!motion.matches) {
    angle += delta * rotationSpeed;
    positionForts();
  }

  requestAnimationFrame(rotateForts);
}

selectFort(0);
resizeOrbit();

addEventListener("resize", resizeOrbit);

requestAnimationFrame(rotateForts);

// Let's Trek details

const dialog = document.getElementById("trek-dialog");

document.getElementById("trek-button").onclick = () => {
  const fort = forts[selected];

  document.getElementById("detail-name").textContent =
    fort.name;

  document.getElementById("detail-location").textContent =
    "📍 " + fort.location;

  document.getElementById("detail-history").textContent =
    fort.info;

  document.getElementById("detail-terrain").textContent =
    fort.terrain;

  document.getElementById("detail-icon")
    .setAttribute("href", "#" + fort.icon);

  document.getElementById("tourism-link").href =
    fort.link;

  dialog.showModal();
};

document.getElementById("close-dialog").onclick = () => {
  dialog.close();
};

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  }
});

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

if (video.error) {
  closeIntro();
}

// Waving grass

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
    { length: Math.floor(width * 2) },
    () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      h: 12 + Math.random() * 30,
      color: colors[
        Math.floor(Math.random() * colors.length)
      ]
    })
  );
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