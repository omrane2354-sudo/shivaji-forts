const landmarks = {
  shivneri: [
    ["shivai-temple", "Shivai Devi Temple",
      "A temple dedicated to Goddess Shivai, associated with the name of Shivneri."],
    ["birthplace", "Shivaji Maharaj Birthplace",
      "The historic birthplace of Chhatrapati Shivaji Maharaj."],
    ["badami-talav", "Badami Talav",
      "A historic water reservoir inside Shivneri Fort."],
    ["jijau-statue", "Jijau and Shivaji Statue",
      "A statue honoring Jijabai and young Shivaji Maharaj."]
  ],

  raigad: [
    ["jagadishwar-temple", "Jagadishwar Temple",
      "A historic Shiva temple at Raigad Fort."],
    ["samadhi", "Shivaji Maharaj Samadhi",
      "The memorial of Chhatrapati Shivaji Maharaj."],
    ["raj-sadar", "Raj Sadar",
      "The historic royal court area of Raigad."],
    ["gangasagar", "Gangasagar Lake",
      "A historic water reservoir within the fort."],
    ["hirkani-buruj", "Hirkani Buruj",
      "A historic bastion associated with the story of Hirkani."]
  ],

  rajgad: [
    ["balekilla", "Balekilla",
      "The elevated central section of Rajgad Fort."],
    ["padmavati-temple", "Padmavati Temple",
      "A historic temple dedicated to Goddess Padmavati."],
    ["padmavati-lake", "Padmavati Lake",
      "A historic reservoir associated with Padmavati Machi."],
    ["sanjivani-machi", "Sanjivani Machi",
      "A prominent historic section of Rajgad."],
    ["suvela-machi", "Suvela Machi",
      "A historic section of the fort."],
    ["rameshwar-temple", "Rameshwar Temple",
      "A religious heritage site associated with Rajgad."]
  ],

  sinhagad: [
    ["tanaji-memorial", "Tanaji Malusare Memorial",
      "A memorial honoring Tanaji Malusare."],
    ["tilak-bungalow", "Lokmanya Tilak Bungalow",
      "A historic bungalow associated with Lokmanya Tilak."],
    ["kalyan-darwaza", "Kalyan Darwaza",
      "A historic gateway at Sinhagad."],
    ["pune-darwaza", "Pune Darwaza",
      "A historic entrance to Sinhagad Fort."]
  ],

  pratapgad: [
    ["bhavani-temple", "Bhavani Temple",
      "A temple dedicated to Goddess Bhavani."],
    ["shivaji-statue", "Shivaji Maharaj Statue",
      "An equestrian statue of Chhatrapati Shivaji Maharaj."],
    ["mahadarwaja", "Mahadarwaja",
      "The historic main gateway of Pratapgad."],
    ["upper-fort", "Upper Fort",
      "The upper historic section of Pratapgad."]
  ],

  sindhudurg: [
    ["shiv-rajeshwar", "Shiv Rajeshwar Temple",
      "A temple associated with Chhatrapati Shivaji Maharaj."],
    ["entrance", "Sindhudurg Fort Entrance",
      "The historic entrance to the sea fort."],
    ["freshwater-wells", "Freshwater Wells",
      "Historic wells within the sea fort."],
    ["ramparts", "Fort Ramparts",
      "The historic walls surrounding Sindhudurg Fort."]
  ]
};

const requestedFort =
  new URLSearchParams(location.search).get("fort");

const fortId = Object.hasOwn(landmarks, requestedFort)
  ? requestedFort
  : "shivneri";

const photoInput = document.getElementById("ai-photo");
const scanButton = document.getElementById("ai-scan");
const status = document.getElementById("ai-status");
const results = document.getElementById("ai-results");
const matches = document.getElementById("ai-matches");

let processor;
let model;
let references;

async function loadAI() {
  if (model) return;

  status.textContent = "Loading AI model. This may take a while…";

  const {
    env,
    AutoProcessor,
    CLIPVisionModelWithProjection,
    RawImage
  } = await import(
    "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1"
  );

  env.allowLocalModels = false;

  if (env.backends.onnx?.wasm) {
    env.backends.onnx.wasm.numThreads = 1;
  }

  const modelId = "Xenova/clip-vit-base-patch16";

  const loadedProcessor =
    await AutoProcessor.from_pretrained(modelId);

  const loadedModel =
    await CLIPVisionModelWithProjection.from_pretrained(
      modelId,
      { dtype: "q8", device: "wasm" }
    );

  processor = loadedProcessor;
  model = loadedModel;
  loadAI.RawImage = RawImage;
}

async function getEmbedding(blob) {
  const url = URL.createObjectURL(blob);

  try {
    const image = await loadAI.RawImage.read(url);
    const inputs = await processor(image);
    const output = await model(inputs);

    const vector = Array.from(output.image_embeds.data);
    const length = Math.hypot(...vector);

    if (!length) throw new Error("Invalid image embedding");

    return vector.map(value => value / length);
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function loadReferences() {
  if (references) return references;

  const loaded = [];

  for (const landmark of landmarks[fortId]) {
    const [slug] = landmark;

    const path = new URL(
      `./reference-images/${fortId}/${slug}.jpg`,
      location.href
    );

    const response = await fetch(path);

    if (!response.ok) continue;

    try {
      const vector = await getEmbedding(await response.blob());
      loaded.push({ landmark, vector });
    } catch (error) {
      console.warn("Could not read reference image", path, error);
    }
  }

  if (loaded.length < 2) {
    throw new Error(
      "Add at least two different landmark reference photos " +
      "for this fort first."
    );
  }

  references = loaded;
  return references;
}

function similarity(a, b) {
  return a.reduce((sum, value, i) => sum + value * b[i], 0);
}

scanButton.addEventListener("click", async () => {
  const file = photoInput.files[0];

  results.hidden = true;
  matches.replaceChildren();

  if (!file) {
    status.textContent = "Choose a photo first.";
    return;
  }

  if (file.size > 12 * 1024 * 1024) {
    status.textContent = "Choose an image under 12 MB.";
    return;
  }

  scanButton.disabled = true;

  try {
    await loadAI();

    status.textContent = "Loading this fort's reference photos…";
    const refs = await loadReferences();

    status.textContent = "Comparing your photo…";
    const uploadedVector = await getEmbedding(file);

    const ranked = refs.map(ref => ({
      landmark: ref.landmark,
      score: similarity(uploadedVector, ref.vector)
    })).sort((a, b) => b.score - a.score);

    ranked.slice(0, 3).forEach(({ landmark }, index) => {
      const card = document.createElement("article");
      card.className = "ai-match";

      const title = document.createElement("h4");
      title.textContent = `${index + 1}. ${landmark[1]}`;

      const info = document.createElement("p");
      info.textContent = landmark[2];

      card.append(title, info);
      matches.appendChild(card);
    });

    results.hidden = false;
    status.textContent =
      "Scan complete. These are visual suggestions. " +
      "Confirm the landmark before relying on the result.";

  } catch (error) {
    console.error(error);
    status.textContent =
      error.message.startsWith("Add at least")
        ? error.message
        : "Scan failed. Check your internet connection and reference photos.";
  } finally {
    scanButton.disabled = false;
  }
});