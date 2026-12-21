const rain = document.querySelector(".rain");
const bottomBand = document.querySelector(".bottom-band");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const rainAssetRoot = document.body.dataset.rainAssets || "meinnpng";
const rainCharacterSource = `${rainAssetRoot}/kyaraa.png`;
const rainUmbrellaSource = `${rainAssetRoot}/kasatouka.webp`;

function getRainFloor() {
  return bottomBand ? bottomBand.getBoundingClientRect().top : window.innerHeight;
}

function addFallingCharacter() {
  const character = document.createElement("img");
  const duration = 2.5 + Math.random() * 1.5;
  const top = -120;
  const width = 80;
  character.className = "rain-character";
  character.alt = "";
  character.style.left = `${Math.random() * 90 + 5}vw`;
  character.style.top = `${top}px`;
  character.style.setProperty("--duration", `${duration}s`);
  character.addEventListener("load", () => {
    const height = character.naturalHeight * (width / character.naturalWidth);
    character.style.setProperty("--fall-distance", `${Math.max(0, getRainFloor() - top - height)}px`);
    rain.append(character);
  }, { once: true });
  character.addEventListener("animationend", () => character.remove(), { once: true });
  character.addEventListener("error", () => {
    console.error("キャラクター画像を読み込めませんでした:", character.src);
  }, { once: true });
  character.src = rainCharacterSource;
}

if (rain && !reduceMotion.matches) {
  function addRaindrop(initial = false) {
    const drop = document.createElement("span");
    const duration = 0.8 + Math.random() * 0.8;
    const height = 12 + Math.random() * 30;
    const top = initial ? Math.random() * window.innerHeight : -40;
    drop.className = "rain-drop";
    drop.style.left = `${Math.random() * 100}vw`;
    drop.style.top = `${top}px`;
    drop.style.height = `${height}px`;
    drop.style.opacity = `${0.2 + Math.random() * 0.65}`;
    drop.style.setProperty("--duration", `${duration}s`);
    drop.style.setProperty("--fall-distance", `${Math.max(0, getRainFloor() - top - height)}px`);
    drop.addEventListener("animationend", () => drop.remove(), { once: true });
    rain.append(drop);
  }

  for (let i = 0; i < 50; i += 1) {
    addRaindrop(true);
  }

  window.setInterval(() => addRaindrop(), 55);

  function addRainUmbrella() {
    const umbrella = document.createElement("img");
    const duration = 1 + Math.random() * 1.4;
    const top = -50;
    umbrella.className = "rain-umbrella";
    umbrella.alt = "";
    umbrella.style.left = `${Math.random() * 100}vw`;
    umbrella.style.top = `${top}px`;
    umbrella.style.opacity = `${0.45 + Math.random() * 0.45}`;
    umbrella.style.setProperty("--duration", `${duration}s`);
    umbrella.addEventListener("load", () => {
      const height = umbrella.naturalHeight * (24 / umbrella.naturalWidth);
      umbrella.style.setProperty("--fall-distance", `${Math.max(0, getRainFloor() - top - height)}px`);
      rain.append(umbrella);
    }, { once: true });
    umbrella.addEventListener("animationend", () => umbrella.remove(), { once: true });
    umbrella.addEventListener("error", () => {
      console.error("雨傘の画像を読み込めませんでした:", umbrella.src);
    }, { once: true });
    umbrella.src = rainUmbrellaSource;
  }

  function scheduleRainUmbrella() {
    window.setTimeout(() => {
      addRainUmbrella();
      if (Math.random() < 0.05) {
        addFallingCharacter();
      }
      scheduleRainUmbrella();
    }, 2500 + Math.random() * 4000);
  }

  scheduleRainUmbrella();
}

document.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) {
    return;
  }

  if (rain && !reduceMotion.matches && Math.random() < 0.05) {
    addFallingCharacter();
  }

  const umbrella = document.createElement("img");
  umbrella.className = "tap-umbrella-image";
  umbrella.src = rainUmbrellaSource;
  umbrella.alt = "";
  umbrella.setAttribute("aria-hidden", "true");
  umbrella.style.left = `${event.clientX}px`;
  umbrella.style.top = `${event.clientY}px`;
  umbrella.addEventListener("error", () => {
    console.error("傘の画像を読み込めませんでした:", umbrella.src);
  }, { once: true });
  document.body.append(umbrella);
  window.setTimeout(() => umbrella.remove(), 1500);
});
