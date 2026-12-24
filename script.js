const forts = [
  { name: "Shivneri", district: "Pune", info: "Birthplace of Shivaji Maharaj (1630)." },
  { name: "Raigad", district: "Raigad", info: "Capital of Swarajya and site of the 1674 coronation." },
  { name: "Rajgad", district: "Pune", info: "Capital of Swarajya before Raigad." },
  { name: "Sinhagad", district: "Pune", info: "Tanaji Malusare died retaking it in 1670." },
  { name: "Pratapgad", district: "Satara", info: "Site of the 1659 battle with Afzal Khan." },
  { name: "Sindhudurg", district: "Sindhudurg", info: "Sea fort off Malvan, begun in 1664." }
];

document.getElementById("forts").innerHTML = forts.map(f => `
  <div class="card">
    <h2>${f.name}</h2>
    <p><b>District:</b> ${f.district}</p>
    <p>${f.info}</p>
  </div>`).join("");
  const grassCanvas = document.getElementById("grass-bg");
const ctx = grassCanvas.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let blades = [];
let width, height;

function resizeGrass() {
  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(devicePixelRatio || 1, 2);
  grassCanvas.width = width * dpr;
  grassCanvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  blades = [];

  for (let i = 0; i < width * 5; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    blades.push({
      x, y,
      h: 12 + Math.random() * 30,
      w: 2 + Math.random() * 3,
      color: ["#568f35", "#74aa42", "#8dbd52", "#467d2e"][
        Math.floor(Math.random() * 4)
      ]
    });
  }
  blades.sort((a, b) => a.y - b.y);
}

function drawGrass(time) {
  ctx.clearRect(0, 0, width, height);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#e1efc6");
  sky.addColorStop(1, "#8bbb58");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const t = reducedMotion.matches ? 0 : time * 0.002;

  for (const b of blades) {
    const sway = Math.sin(t + b.x * 0.018 + b.y * 0.01)
      * b.h * 0.28;

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.moveTo(b.x - b.w / 2, b.y);
    ctx.quadraticCurveTo(
      b.x + sway * 0.3, b.y - b.h * 0.6,
      b.x + sway, b.y - b.h
    );
    ctx.quadraticCurveTo(
      b.x + b.w, b.y - b.h * 0.4,
      b.x + b.w / 2, b.y
    );
    ctx.fill();
  }

  requestAnimationFrame(drawGrass);
}

resizeGrass();
window.addEventListener("resize", resizeGrass);
requestAnimationFrame(drawGrass);