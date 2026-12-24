// Fort database

const forts = [
  {
    id: "shivneri",
    name: "Shivneri",
    district: "Pune",
    location: "Junnar, Pune",
    icon: "🏰",
    history:
      "Shivneri is the birthplace of Chhatrapati Shivaji Maharaj, born in 1630.",
    terrain:
      "A historic hill fort with stone steps, gateways and views of the hills around Junnar.",
    link:
      "https://maharashtratourism.gov.in/fort/shivneri/"
  },
  {
    id: "raigad",
    name: "Raigad",
    district: "Raigad",
    location: "Near Mahad, Raigad",
    icon: "👑",
    history:
      "Raigad served as the capital of Swarajya. Shivaji Maharaj was crowned here in 1674.",
    terrain:
      "Explore the royal complex, gateways and Jagadishwar Temple. A ropeway may be available; check its current operation before visiting.",
    link:
      "https://maharashtratourism.gov.in/districts/raigad/"
  },
  {
    id: "rajgad",
    name: "Rajgad",
    district: "Pune",
    location: "Pune district",
    icon: "⛰️",
    history:
      "Rajgad was an important capital of Swarajya before the capital moved to Raigad.",
    terrain:
      "A large Sahyadri hill fort with long ramparts and steep sections. Some routes are challenging and require careful planning.",
    link:
      "https://maharashtratourism.gov.in/fort/rajgad/"
  },
  {
    id: "sinhagad",
    name: "Sinhagad",
    district: "Pune",
    location: "Near Pune",
    icon: "🏔️",
    history:
      "Sinhagad is remembered for the 1670 battle led by Tanaji Malusare, who lost his life during the recapture.",
    terrain:
      "A hill fort with walking trails, historic gateways and panoramic views. Trail steepness varies by route.",
    link:
      "https://maharashtratourism.gov.in/fort/sinhagad/"
  },
  {
    id: "pratapgad",
    name: "Pratapgad",
    district: "Satara",
    location: "Near Mahabaleshwar, Satara",
    icon: "🚩",
    history:
      "Pratapgad is associated with the 1659 battle between Shivaji Maharaj and Afzal Khan.",
    terrain:
      "A hilltop fort with stone steps, fort walls, gateways and Bhavani Temple.",
    link:
      "https://maharashtratourism.gov.in/fort/pratapgad/"
  },
  {
    id: "sindhudurg",
    name: "Sindhudurg",
    district: "Sindhudurg",
    location: "Malvan coast",
    icon: "🌊",
    history:
      "Sindhudurg is a 17th-century sea fort built during the reign of Shivaji Maharaj to strengthen coastal defence.",
    terrain:
      "This sea fort is reached by boat. Check local boat services and sea conditions before planning a visit.",
    link:
      "https://maharashtratourism.gov.in/fort/sindhudurg/"
  }
];

/* MAIN PAGE */

if (document.getElementById("orbit")) {
  const orbit = document.getElementById("orbit");
  const ring = document.querySelector(".orbit-ring");
  const options = document.getElementById("fort-options");

  const motion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let angle = -Math.PI / 2;
  let lastTime = null;
  let center = 0;
  let radius = 0;

  const rotationSpeed = 0.00018;

  const buttons = forts.map((fort, index) => {
    const button = document.createElement("button");

    button.className = "fort-option";

    button.innerHTML = `
      <span class="option-icon" aria-hidden="true">
        ${fort.icon}
      </span>
      <span>${fort.name}</span>
    `;

    button.onclick = () => selectFort(index);

    options.appendChild(button);

    return button;
  });

  function selectFort(index) {
    const fort = forts[index];

    document.getElementById("fort-name").textContent =
      fort.name;

    document.getElementById("fort-district").textContent =
      fort.district;

    document.getElementById("trek-button").href =
      "trek.html?fort=" + fort.id;

    buttons.forEach((button, i) => {
      button.classList.toggle("active", i === index);

      button.setAttribute(
        "aria-pressed",
        String(i === index)
      );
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
      const a =
        angle + i * Math.PI * 2 / forts.length;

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
}

/* TREK PAGE */

if (document.querySelector(".trek-page")) {

  const params = new URLSearchParams(location.search);
  const id = params.get("fort");

  const fort = forts.find(item => item.id === id)
    || forts[0];

  document.title = fort.name + " | Fort Trek Guide";

  document.getElementById("guide-name").textContent =
    fort.name;

  document.getElementById("guide-location").textContent =
    "📍 " + fort.location;

  document.getElementById("guide-history").textContent =
    fort.history;

  document.getElementById("guide-terrain").textContent =
    fort.terrain;

  document.getElementById("tourism-link").href =
    fort.link;

  // Respect reduced-motion preferences for SVG animation.
  const scene = document.querySelector(".mountain-scene");
  const motion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function updateSceneMotion() {
    if (motion.matches) {
      scene.pauseAnimations();
    } else {
      scene.unpauseAnimations();
    }
  }

  updateSceneMotion();
  motion.addEventListener("change", updateSceneMotion);
}

/* VIDEO INTRO */

const intro = document.getElementById("intro");

if (intro) {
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
}

/* WAVING GRASS */

const canvas = document.getElementById("grass-bg");

if (canvas) {
  const ctx = canvas.getContext("2d");

  const motion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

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
        color: colors[Math.floor(Math.random() * 4)]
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
}