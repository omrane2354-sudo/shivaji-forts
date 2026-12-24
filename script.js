// Fort database
// Approximate coordinates of each fort.

const forts = [
  {
    id: "shivneri",
    name: "Shivneri",
    district: "Pune",
    location: "Junnar, Pune",
    icon: "🏰",
    lat: 19.1990,
    lng: 73.8595
  },
  {
    id: "raigad",
    name: "Raigad",
    district: "Raigad",
    location: "Near Mahad, Raigad",
    icon: "👑",
    lat: 18.23582,
    lng: 73.44656
  },
  {
    id: "rajgad",
    name: "Rajgad",
    district: "Pune",
    location: "Pune district",
    icon: "⛰️",
    lat: 18.24599,
    lng: 73.68219
  },
  {
    id: "sinhagad",
    name: "Sinhagad",
    district: "Pune",
    location: "Near Pune",
    icon: "🏔️",
    lat: 18.36566,
    lng: 73.75527
  },
  {
    id: "pratapgad",
    name: "Pratapgad",
    district: "Satara",
    location: "Near Mahabaleshwar, Satara",
    icon: "🚩",
    lat: 17.93622,
    lng: 73.57761
  },
  {
    id: "sindhudurg",
    name: "Sindhudurg",
    district: "Sindhudurg",
    location: "Malvan coast",
    icon: "🌊",
    lat: 16.04377,
    lng: 73.46142
  }
];

const motion = matchMedia(
  "(prefers-reduced-motion: reduce)"
);

/* =========================
   HOME PAGE
========================= */

const orbit = document.getElementById("orbit");

if (orbit) {
  const ring = document.querySelector(".orbit-ring");
  const options = document.getElementById("fort-options");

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

  function resizeOrbit() {
    center = orbit.clientWidth / 2;

    const buttonSize = Math.max(
      buttons[0].offsetWidth,
      buttons[0].offsetHeight
    );

    radius = Math.max(
      0,
      center - buttonSize / 2 - 4
    );

    ring.style.width = radius * 2 + "px";
    ring.style.height = radius * 2 + "px";

    ring.style.left = center - radius + "px";
    ring.style.top = center - radius + "px";

    positionForts();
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

/* =========================
   TREK PAGE
========================= */

if (document.querySelector(".trek-page")) {

  const id = new URLSearchParams(
    location.search
  ).get("fort");

  const fort = forts.find(
    item => item.id === id
  ) || forts[0];

  document.title =
    fort.name + " | Fort Trek Guide";

  document.getElementById("guide-name").textContent =
    fort.name;

  document.getElementById("guide-location").textContent =
    "📍 " + fort.location;

  document.getElementById("local-map-title").textContent =
    fort.name + " Fort Map";

  const scene = document.querySelector(
    ".mountain-scene"
  );

  function updateSceneMotion() {
    if (motion.matches) {
      scene.pauseAnimations?.();
    } else {
      scene.unpauseAnimations?.();
    }
  }

  updateSceneMotion();

  motion.addEventListener(
    "change",
    updateSceneMotion
  );

  const fortPosition = [
    fort.lat,
    fort.lng
  ];

  let localMap = null;
  let indiaMap = null;
  let userMarker = null;
  let accuracyCircle = null;
  let distanceLine = null;

  const mapStatus =
    document.getElementById("map-status");

  /* =========================
     INDIVIDUAL FORT MAP
  ========================= */

  if (typeof L !== "undefined") {

    const tiles =
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

    const tileOptions = {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">' +
        'OpenStreetMap</a> contributors'
    };

    const fortIcon = L.divIcon({
      className: "fort-marker",
      html: "🏰",
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });

    // Zoomed-in map of this specific fort.

    localMap = L.map("local-fort-map", {
      scrollWheelZoom: false
    }).setView(fortPosition, 16);

    L.tileLayer(
      tiles,
      tileOptions
    ).addTo(localMap);

    L.marker(fortPosition, {
      icon: fortIcon,
      title: fort.name + " Fort",
      alt: fort.name + " Fort"
    })
      .addTo(localMap)
      .bindPopup(
        "<b>" + fort.name + " Fort</b><br>" +
        fort.location
      );

    document.getElementById(
      "recenter-fort"
    ).onclick = () => {

      localMap.setView(
        fortPosition,
        16,
        { animate: !motion.matches }
      );

    };

    /* =========================
       INDIA MAP
    ========================= */

    indiaMap = L.map("fort-map", {
      scrollWheelZoom: false
    });

    L.tileLayer(
      tiles,
      tileOptions
    ).addTo(indiaMap);

    indiaMap.fitBounds(
      [[7, 68], [37, 97]],
      { padding: [15, 15] }
    );

    L.marker(fortPosition, {
      icon: fortIcon,
      title: fort.name + " Fort",
      alt: fort.name + " Fort"
    })
      .addTo(indiaMap)
      .bindPopup(
        "<b>" + fort.name + " Fort</b><br>" +
        fort.location
      );

    mapStatus.textContent =
      fort.name +
      " is marked. Find your location to show both positions.";

    // Keep maps sized correctly on phones.

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => {
        localMap.invalidateSize();
        indiaMap.invalidateSize();
      });

      observer.observe(
        document.getElementById("local-fort-map")
      );

      observer.observe(
        document.getElementById("fort-map")
      );
    }

  } else {

    document.getElementById(
      "local-fort-map"
    ).hidden = true;

    document.getElementById(
      "fort-map"
    ).hidden = true;

    document.getElementById(
      "recenter-fort"
    ).disabled = true;

    mapStatus.textContent =
      "Maps could not load. Check your internet connection.";
  }

  /* =========================
     DISTANCE CALCULATION
  ========================= */

  const gpsButton =
    document.getElementById("gps-button");

  const gpsResult =
    document.getElementById("gps-result");

  function calculateDistance(
    lat1,
    lng1,
    lat2,
    lng2
  ) {

    const earthRadius = 6371;

    const radians = degrees =>
      degrees * Math.PI / 180;

    const dLat = radians(lat2 - lat1);
    const dLng = radians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(radians(lat1)) *
      Math.cos(radians(lat2)) *
      Math.sin(dLng / 2) ** 2;

    const safeA = Math.min(
      1,
      Math.max(0, a)
    );

    return earthRadius * 2 * Math.atan2(
      Math.sqrt(safeA),
      Math.sqrt(1 - safeA)
    );
  }

  /* =========================
     GPS LOCATION
  ========================= */

  gpsButton.onclick = () => {

    gpsResult.classList.remove(
      "distance-ready"
    );

    if (!window.isSecureContext) {
      gpsResult.textContent =
        "Use HTTPS to enable location.";
      return;
    }

    if (!navigator.geolocation) {
      gpsResult.textContent =
        "Location services are unavailable.";
      return;
    }

    gpsButton.disabled = true;

    gpsButton.textContent =
      "Finding location…";

    gpsResult.textContent =
      "Please allow location access.";

    navigator.geolocation.getCurrentPosition(

      position => {

        const userLat =
          position.coords.latitude;

        const userLng =
          position.coords.longitude;

        const accuracy =
          position.coords.accuracy;

        const userPosition = [
          userLat,
          userLng
        ];

        const distance = calculateDistance(
          userLat,
          userLng,
          fort.lat,
          fort.lng
        );

        gpsResult.textContent =
          "≈ " + distance.toFixed(1) +
          " km to " + fort.name;

        gpsResult.classList.add(
          "distance-ready"
        );

        gpsButton.disabled = false;

        gpsButton.textContent =
          "📍 Update Location";

        /* Show your location on India map */

        if (indiaMap) {

          if (userMarker) {
            indiaMap.removeLayer(userMarker);
          }

          if (accuracyCircle) {
            indiaMap.removeLayer(accuracyCircle);
          }

          if (distanceLine) {
            indiaMap.removeLayer(distanceLine);
          }

          const youIcon = L.divIcon({
            className: "you-marker",
            html: "",
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          });

          userMarker = L.marker(
            userPosition,
            {
              icon: youIcon,
              title: "Your location",
              alt: "Your location"
            }
          )
            .addTo(indiaMap)
            .bindPopup("You are here");

          accuracyCircle = L.circle(
            userPosition,
            {
              radius: accuracy,
              color: "#287aff",
              fillColor: "#287aff",
              fillOpacity: 0.1,
              weight: 1
            }
          ).addTo(indiaMap);

          distanceLine = L.polyline(
            [
              userPosition,
              fortPosition
            ],
            {
              color: "#b84a00",
              weight: 3,
              dashArray: "8, 10"
            }
          ).addTo(indiaMap);

          distanceLine.bindTooltip(
            "≈ " + distance.toFixed(1) + " km"
          );

          indiaMap.fitBounds(
            L.latLngBounds([
              userPosition,
              fortPosition
            ]),
            {
              padding: [45, 45],
              maxZoom: 15,
              animate: !motion.matches
            }
          );

          mapStatus.textContent =
            "🔵 You • 🏰 " + fort.name +
            " • ≈ " + distance.toFixed(1) +
            " km straight-line distance.";
        }

      },

      error => {

        if (error.code === 1) {
          gpsResult.textContent =
            "Location permission was denied. Check your browser settings.";
        } else if (error.code === 2) {
          gpsResult.textContent =
            "Location unavailable. Check your device's location settings.";
        } else if (error.code === 3) {
          gpsResult.textContent =
            "Location request timed out. Try again.";
        } else {
          gpsResult.textContent =
            "Could not determine your location.";
        }

        gpsButton.disabled = false;

        gpsButton.textContent =
          "📍 Try Again";
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 30000
      }

    );
  };

}

/* =========================
   VIDEO INTRO
========================= */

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

  document.getElementById("skip").onclick =
    closeIntro;

  video.onended = closeIntro;
  video.onerror = closeIntro;

  if (video.error) closeIntro();

}

/* =========================
   WAVING GRASS
========================= */

const canvas = document.getElementById(
  "grass-bg"
);

if (canvas) {

  const ctx = canvas.getContext("2d");

  if (ctx) {

    let blades = [];
    let width = 0;
    let height = 0;
    let sky;
    let frame = null;

    function resizeGrass() {

      width = innerWidth;
      height = innerHeight;

      const dpr = Math.min(
        devicePixelRatio || 1,
        2
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );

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
        { length: Math.floor(width * 2) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          h: 12 + Math.random() * 30,
          color:
            colors[Math.floor(Math.random() * 4)]
        })
      );

    }

    function drawGrass(time) {

      ctx.fillStyle = sky;

      ctx.fillRect(
        0, 0, width, height
      );

      const t = motion.matches
        ? 0
        : time * 0.002;

      for (const b of blades) {

        const sway =
          Math.sin(
            t + b.x * 0.018 + b.y * 0.01
          ) * b.h * 0.3;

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

      frame = motion.matches
        ? null
        : requestAnimationFrame(drawGrass);

    }

    function refreshGrass() {

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      frame = requestAnimationFrame(drawGrass);

    }

    resizeGrass();
    refreshGrass();

    addEventListener("resize", () => {
      resizeGrass();
      refreshGrass();
    });

    motion.addEventListener(
      "change",
      refreshGrass
    );

  }

}