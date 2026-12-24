(function () {

  // Landmark collections for each fort.

  const landmarkData = {

    shivneri: [
      {
        name: "Shivai Devi Temple",
        type: "Temple",
        description:
          "A temple dedicated to Goddess Shivai, associated with the name of Shivneri Fort."
      },
      {
        name: "Shivaji Maharaj Birthplace",
        type: "Heritage site",
        description:
          "The historic birthplace memorial inside Shivneri Fort."
      },
      {
        name: "Badami Talav",
        type: "Water reservoir",
        description:
          "A historic water reservoir within the fort."
      },
      {
        name: "Jijau and Shivaji Statue",
        type: "Memorial",
        description:
          "A statue honoring Jijabai and young Shivaji Maharaj."
      },
      {
        name: "Ganga Jamuna Springs",
        type: "Water feature",
        description:
          "Historic water sources associated with the fort."
      }
    ],

    raigad: [
      {
        name: "Jagadishwar Temple",
        type: "Temple",
        description:
          "A historic Shiva temple at Raigad."
      },
      {
        name: "Shivaji Maharaj Samadhi",
        type: "Memorial",
        description:
          "The memorial of Chhatrapati Shivaji Maharaj."
      },
      {
        name: "Raj Sadar",
        type: "Royal heritage",
        description:
          "The historic royal court area."
      },
      {
        name: "Gangasagar Lake",
        type: "Water reservoir",
        description:
          "A historic reservoir within the fort complex."
      },
      {
        name: "Hirkani Buruj",
        type: "Historic structure",
        description:
          "A historic bastion associated with the story of Hirkani."
      }
    ],

    rajgad: [
      {
        name: "Balekilla",
        type: "Heritage area",
        description:
          "The central elevated fort area of Rajgad, associated with the historic royal quarters."
      },
      {
        name: "Padmavati Temple",
        type: "Temple",
        description:
          "A historic temple dedicated to Goddess Padmavati."
      },
      {
        name: "Padmavati Lake",
        type: "Water reservoir",
        description:
          "A historic lake associated with Padmavati Machi."
      },
      {
        name: "Sanjivani Machi",
        type: "Heritage area",
        description:
          "A prominent historic section of Rajgad."
      },
      {
        name: "Suvela Machi",
        type: "Heritage area",
        description:
          "A historic section of the fort known for its architecture."
      },
      {
        name: "Rameshwar Temple",
        type: "Temple",
        description:
          "A religious heritage site associated with Rajgad."
      }
    ],

    sinhagad: [
      {
        name: "Tanaji Malusare Memorial",
        type: "Memorial",
        description:
          "A memorial honoring Tanaji Malusare."
      },
      {
        name: "Lokmanya Tilak Bungalow",
        type: "Heritage building",
        description:
          "A historic bungalow associated with Lokmanya Tilak."
      },
      {
        name: "Kalyan Darwaza",
        type: "Historic gateway",
        description:
          "A historic gateway at Sinhagad."
      },
      {
        name: "Pune Darwaza",
        type: "Historic gateway",
        description:
          "A historic entrance associated with the Pune side of the fort."
      }
    ],

    pratapgad: [
      {
        name: "Bhavani Temple",
        type: "Temple",
        description:
          "A revered temple dedicated to Goddess Bhavani."
      },
      {
        name: "Shivaji Maharaj Statue",
        type: "Memorial",
        description:
          "The equestrian statue of Chhatrapati Shivaji Maharaj."
      },
      {
        name: "Mahadarwaja",
        type: "Historic gateway",
        description:
          "The historic main gateway of Pratapgad."
      },
      {
        name: "Upper Fort",
        type: "Heritage area",
        description:
          "The upper historic section of Pratapgad."
      },
      {
        name: "Lower Fort",
        type: "Heritage area",
        description:
          "The lower historic section of Pratapgad."
      }
    ],

    sindhudurg: [
      {
        name: "Shiv Rajeshwar Temple",
        type: "Temple",
        description:
          "A temple dedicated to Chhatrapati Shivaji Maharaj."
      },
      {
        name: "Sindhudurg Fort Entrance",
        type: "Historic gateway",
        description:
          "The historic entrance to the sea fort."
      },
      {
        name: "Freshwater Wells",
        type: "Water feature",
        description:
          "Historic freshwater wells within the sea fort."
      },
      {
        name: "Fort Ramparts",
        type: "Historic structure",
        description:
          "The extensive historic walls surrounding the fort."
      }
    ]

  };

  const params = new URLSearchParams(location.search);
  const fortId = params.get("fort");

  const drawing = document.getElementById("atlas-drawing");
  const pins = document.getElementById("atlas-pins");
  const list = document.getElementById("landmark-list");

  if (!drawing || !pins || !list) return;

  const landmarks =
    landmarkData[fortId] || landmarkData.shivneri;

  const fortName =
    document.getElementById("guide-name").textContent;

  document.getElementById("atlas-title").textContent =
    fortName + " Landmark Map";

  // These positions are illustrative.
  // They do not represent surveyed geographic coordinates.

  const positions = [
    [280, 105],
    [190, 175],
    [355, 205],
    [225, 280],
    [305, 350],
    [270, 420]
  ];

  let selectedIndex = 0;
  let zoom = 1;

  const pinElements = [];
  const buttons = [];

  const SVG_NS = "http://www.w3.org/2000/svg";

  function createPin(landmark, index) {

    const [x, y] = positions[index];

    const group = document.createElementNS(
      SVG_NS, "g"
    );

    group.setAttribute(
      "class", "atlas-pin"
    );

    group.setAttribute(
      "transform", `translate(${x} ${y})`
    );

    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");

    group.setAttribute(
      "aria-label", landmark.name
    );

    const circle = document.createElementNS(
      SVG_NS, "circle"
    );

    circle.setAttribute("r", "15");

    const number = document.createElementNS(
      SVG_NS, "text"
    );

    number.setAttribute("y", "5");
    number.setAttribute("text-anchor", "middle");
    number.setAttribute("fill", "white");
    number.setAttribute("font-size", "14");

    number.textContent = index + 1;

    const label = document.createElementNS(
      SVG_NS, "text"
    );

    label.setAttribute("y", "34");
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("font-size", "12");
    label.setAttribute("fill", "#32291d");
    label.setAttribute("stroke", "#f4f0e5");
    label.setAttribute("stroke-width", "4");
    label.setAttribute("paint-order", "stroke");

    const words = landmark.name.split(" ");
    const lines = [];

    let line = "";

    for (const word of words) {

      if ((line + " " + word).trim().length > 22) {
        lines.push(line);
        line = word;
      } else {
        line = (line + " " + word).trim();
      }

    }

    if (line) lines.push(line);

    lines.forEach((text, i) => {

      const part = document.createElementNS(
        SVG_NS, "tspan"
      );

      part.setAttribute("x", "0");

      part.setAttribute(
        "dy", i === 0 ? "0" : "14"
      );

      part.textContent = text;

      label.appendChild(part);

    });

    group.appendChild(circle);
    group.appendChild(number);
    group.appendChild(label);

    group.addEventListener("click", () => {
      selectLandmark(index);
    });

    group.addEventListener("keydown", event => {

      if (
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        selectLandmark(index);
      }

    });

    pins.appendChild(group);

    return group;

  }

  function selectLandmark(index) {

    selectedIndex = index;

    const landmark = landmarks[index];

    document.getElementById(
      "landmark-name"
    ).textContent = landmark.name;

    document.getElementById(
      "landmark-description"
    ).textContent = landmark.description;

    const query =
      landmark.name + ", " + fortName +
      " Fort, Maharashtra, India";

    // Search for the real landmark on Google Maps.

    document.getElementById(
      "landmark-map-link"
    ).href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(query);

    // Open directions to the named landmark.

    document.getElementById(
      "landmark-directions"
    ).href =
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(query);

    pinElements.forEach((pin, i) => {

      pin.classList.toggle(
        "selected", i === index
      );

      pin.setAttribute(
        "aria-pressed", String(i === index)
      );

    });

    buttons.forEach((button, i) => {

      button.classList.toggle(
        "selected", i === index
      );

      button.setAttribute(
        "aria-pressed", String(i === index)
      );

    });

  }

  landmarks.forEach((landmark, index) => {

    pinElements.push(
      createPin(landmark, index)
    );

    const button = document.createElement(
      "button"
    );

    button.className = "landmark-option";

    button.textContent =
      (index + 1) + ". " + landmark.name;

    button.addEventListener("click", () => {
      selectLandmark(index);
    });

    list.appendChild(button);
    buttons.push(button);

  });

  // Illustrated map zoom.
  // Reset restores the complete drawing.

  function updateZoom() {

    const width = 560 / zoom;
    const height = 540 / zoom;

    let cx = 280;
    let cy = 270;

    if (zoom > 1) {

      const [x, y] = positions[selectedIndex];

      cx = Math.max(
        width / 2,
        Math.min(560 - width / 2, x)
      );

      cy = Math.max(
        height / 2,
        Math.min(540 - height / 2, y)
      );

    }

    drawing.setAttribute(
      "viewBox",
      `${cx - width / 2} ${cy - height / 2} ${width} ${height}`
    );

  }

  document.getElementById(
    "atlas-zoom-in"
  ).onclick = () => {

    zoom = Math.min(2.5, zoom + 0.5);

    updateZoom();

  };

  document.getElementById(
    "atlas-zoom-out"
  ).onclick = () => {

    zoom = Math.max(1, zoom - 0.5);

    updateZoom();

  };

  document.getElementById(
    "atlas-reset"
  ).onclick = () => {

    zoom = 1;

    updateZoom();

  };

  selectLandmark(0);

})();