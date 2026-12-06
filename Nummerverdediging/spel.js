"use strict";

const levels = [
  { label: "Minder dan 10", min: 2, max: 9, time: 19, interval: 8, limit: 2, responseTime: 4 },
  { label: "10 tot en met 20", min: 10, max: 20, time: 19, interval: 7, limit: 2, responseTime: 5 },
  { label: "20 tot en met 30", min: 20, max: 30, time: 18, interval: 6.5, limit: 3, responseTime: 6 },
  { label: "30 tot en met 100", min: 30, max: 100, time: 20, interval: 6.5, limit: 3, responseTime: 8 },
];
const lanes = [.115, .345, .655, .885];
const fastPace = 70;
const storageKey = "nummerverdediging.records.v1";
const instructions = "Typ het antwoord en druk op Enter, of gebruik Schiet.";
const stage = document.querySelector(".stage");
const problemsLayer = document.querySelector(".problems");
const overlay = document.querySelector(".overlay");
const overlayTitle = document.querySelector("#overlay-title");
const overlayMessage = document.querySelector("#overlay-message");
const start = document.querySelector("#start");
const pause = document.querySelector("#pause");
const levelInput = document.querySelector("#level");
const levelName = document.querySelector("#level-name");
const practice = document.querySelector("#practice");
const sound = document.querySelector("#sound");
const paceMeter = document.querySelector("#pace");
const paceLabel = document.querySelector("#pace-label");
const score = document.querySelector("#score");
const record = document.querySelector("#record");
const recordStat = document.querySelector("#record-stat");
const villages = document.querySelector("#villages");
const answer = document.querySelector("#answer");
const answerForm = document.querySelector(".answer-form");
const submit = document.querySelector("#submit");
const keys = document.querySelector(".keys");
const keyButtons = [...keys.querySelectorAll("button")];
const statusMessage = document.querySelector("#status");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const records = readRecords();

let game;
let frame;
let previousFrame;
let view;
let soundEnabled = true;

function readRecords() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    // De score blijft werken als lokale opslag niet beschikbaar is.
  }
  return levels.map((_, index) => {
    const value = saved?.[index];
    return Number.isSafeInteger(value) && value >= 0 ? value : 0;
  });
}

function updateStats() {
  score.textContent = game.score;
  record.textContent = records[game.level];
  recordStat.hidden = game.practice;
  villages.textContent = game.villages.filter(Boolean).length + "/" + lanes.length;
}

function setControls() {
  const running = game.phase === "playing";
  answer.readOnly = !running;
  submit.disabled = !running;
  for (const button of keyButtons) button.disabled = !running;
  pause.disabled = game.phase !== "playing" && game.phase !== "paused";
  pause.textContent = game.phase === "paused" ? "Verder" : "Pauze";
}

function showOverlay(title, message, action) {
  overlayTitle.textContent = title;
  overlayMessage.textContent = message;
  start.textContent = action;
  overlay.hidden = false;
}

function resetGame() {
  cancelAnimationFrame(frame);
  frame = undefined;
  previousFrame = undefined;
  game = {
    phase: "ready",
    level: Number(levelInput.value),
    practice: practice.checked,
    score: 0,
    time: 0,
    travel: 0,
    pace: .30,
    targetPace: .30,
    nextSpawn: 0,
    previousLane: -1,
    villages: lanes.map(() => true),
    problems: [],
    rockets: [],
    bursts: [],
  };
  problemsLayer.replaceChildren();
  answer.value = "";
  const { label } = levels[game.level];
  levelName.textContent = label;
  levelInput.setAttribute("aria-valuetext", label);
  if (game.practice) {
    showOverlay("Oefen rustig", "De dorpen blijven veilig. Het tempo blijft rustig.", "Oefenen");
  } else {
    showOverlay("Red de dorpen!", "Los de sommen op voor ze de dorpen raken.", "Spelen");
  }
  statusMessage.textContent = instructions;
  updateStats();
  updatePaceMeter();
  setControls();
  paint();
}

function beginOrResume() {
  if (game.phase === "over") resetGame();
  if (game.phase === "playing") return;
  gameAudio.unlock();
  const fresh = game.phase === "ready";
  game.phase = "playing";
  overlay.hidden = true;
  setControls();
  statusMessage.textContent = instructions;
  if (fresh) spawnWave();
  answer.focus({ preventScroll: true });
  requestFrame();
}

function togglePause() {
  if (game.phase === "paused") {
    beginOrResume();
  } else if (game.phase === "playing") {
    game.phase = "paused";
    cancelAnimationFrame(frame);
    frame = undefined;
    previousFrame = undefined;
    showOverlay("Even pauze", "De sommen wachten op je.", "Verder spelen");
    statusMessage.textContent = "Spel gepauzeerd.";
    setControls();
    start.focus({ preventScroll: true });
  }
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function fallingSpeed() {
  return game.practice ? .65 : .67 + 1.10 * game.pace;
}

function updatePaceMeter() {
  const value = game.practice ? 0 : Math.round(game.pace * 100);
  const label = game.practice ? "Vast oefentempo" : value < 35 ? "Rustig" : value < fastPace ? "Gemiddeld" : "Snel";
  if (paceMeter.value !== value) paceMeter.value = value;
  if (paceLabel.textContent !== label || !paceMeter.hasAttribute("aria-valuetext")) {
    paceLabel.textContent = label;
    paceMeter.setAttribute("aria-valuetext", label);
  }
}

function adjustPace(change) {
  if (!game.practice) game.targetPace = Math.max(0, Math.min(1, game.targetPace + change));
}

function spawnWave() {
  const pace = game.practice ? 0 : Math.round(game.pace * 100);
  const count = pace >= 85 ? 3 : pace >= fastPace ? 2 : 1;
  const limit = count === 3 ? lanes.length : count === 2 ? 3 : levels[game.level].limit;
  let spawned = 0;
  while (spawned < count && spawnProblem(limit)) spawned++;
  if (spawned) gameAudio.play("radar");
}

function spawnProblem(limit = levels[game.level].limit) {
  const level = levels[game.level];
  const occupied = new Set(game.problems.map(problem => problem.lane));
  for (const { problem } of game.rockets) occupied.add(problem.lane);
  const open = lanes.map((_, i) => i).filter(i => game.villages[i] && !occupied.has(i));
  if (!open.length || game.problems.length >= limit) return false;
  const alternatives = open.filter(lane => lane !== game.previousLane);
  const lane = randomItem(alternatives.length ? alternatives : open);
  const inFlight = new Set(game.problems.map(problem => problem.total));
  const possible = Array.from({ length: level.max - level.min + 1 }, (_, i) => level.min + i);
  const total = randomItem(possible.filter(value => !inFlight.has(value)));
  const left = 1 + Math.floor(Math.random() * (total - 1));
  const right = total - left;
  const element = document.createElement("span");
  element.className = "problem";
  element.textContent = left + " + " + right;
  element.style.left = lanes[lane] * 100 + "%";
  const problem = {
    lane, total, start: game.travel, shownAt: game.time, duration: level.time, element, y: .085, warned: false,
  };
  game.previousLane = lane;
  game.problems.push(problem);
  problemsLayer.append(element);
  positionProblem(problem);
  game.nextSpawn = game.travel + level.interval;
  return true;
}

function positionProblem(problem) {
  const progress = Math.min(1, (game.travel - problem.start) / problem.duration);
  problem.y = .085 + (impactHeight - .085) * progress;
  problem.element.style.top = problem.y * 100 + "%";
  return progress;
}

function warnIfClose(problem, progress) {
  if (!problem.warned && progress >= .79 && progress < 1) {
    problem.warned = true;
    problem.element.classList.add("urgent");
    statusMessage.textContent = "Let op! " + problem.element.textContent + " komt dicht bij een dorp.";
    return true;
  }
  return false;
}

function updateProblems() {
  const before = game.problems.length;
  let warnings = 0;
  game.problems = game.problems.filter(problem => {
    const progress = positionProblem(problem);
    if (progress < 1) {
      if (warnIfClose(problem, progress)) warnings++;
      return true;
    }
    problem.element.remove();
    if (game.practice) {
      statusMessage.textContent = problem.element.textContent + " = " + problem.total + ". De dorpen blijven veilig.";
      return false;
    }
    game.villages[problem.lane] = false;
    adjustPace(-.15);
    game.bursts.push({ x: lanes[problem.lane], y: villageBase - .03, start: game.time, duration: .85, dust: true });
    gameAudio.play("impact");
    statusMessage.textContent = "Een dorp is geraakt.";
    return false;
  });
  if (warnings) gameAudio.play("alarm");
  if (warnings > 1) statusMessage.textContent = "Let op! Meerdere sommen komen dicht bij een dorp.";
  if (game.problems.length !== before) updateStats();
  if (!game.villages.some(Boolean)) {
    game.phase = "over";
    answer.value = "";
    setControls();
    statusMessage.textContent = "Spel afgelopen. Score " + game.score + ".";
    return;
  }
  if (!game.problems.length) {
    game.nextSpawn = Math.min(game.nextSpawn, game.travel + 1.05);
  }
  if (game.travel >= game.nextSpawn) spawnWave();
}

function updateEffects() {
  game.rockets = game.rockets.filter(rocket => {
    positionProblem(rocket.problem);
    if (game.time - rocket.start < rocket.duration) return true;
    rocket.problem.element.remove();
    game.bursts.push({ x: lanes[rocket.problem.lane], y: rocket.problem.y, start: game.time, duration: .56, dust: false });
    gameAudio.play("explosion");
    return false;
  });
  game.bursts = game.bursts.filter(burst => game.time - burst.start < burst.duration);
}

function fire() {
  if (game.phase !== "playing" || !answer.value) return;
  const number = Number(answer.value);
  const index = game.problems.findIndex(problem => problem.total === number);
  answer.value = "";
  if (index < 0) {
    gameAudio.play("wrong");
    statusMessage.textContent = "Dat antwoord staat er niet. Probeer nog eens.";
    return;
  }
  const [problem] = game.problems.splice(index, 1);
  const responseTime = game.time - problem.shownAt;
  const expected = levels[game.level].responseTime;
  adjustPace(Math.max(-.12, Math.min(.12, .14 * (1 - responseTime / expected))));
  problem.element.classList.add("hit");
  game.rockets.push({ problem, start: game.time, duration: reducedMotion.matches ? .12 : .68 });
  if (!game.problems.length) game.nextSpawn = Math.min(game.nextSpawn, game.travel + .25);
  gameAudio.play("launch");
  game.score++;
  if (!game.practice && game.score > records[game.level]) {
    records[game.level] = game.score;
    try {
      localStorage.setItem(storageKey, JSON.stringify(records));
    } catch {
      // Lokale opslag is optioneel.
    }
  }
  updateStats();
  statusMessage.textContent = "Raak! " + problem.element.textContent + " = " + number + ".";
}

function paint() {
  if (!view || !game) return;
  paintScene({
    ...view,
    villageStates: game.villages,
    lanes,
    time: game.time,
    rockets: game.rockets,
    bursts: game.bursts,
    still: reducedMotion.matches,
  });
}

function resizeScene() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  if (!width || !height) return;
  scene.width = Math.round(width * ratio);
  scene.height = Math.round(height * ratio);
  view = { width, height, ratio };
  paint();
}

function requestFrame() {
  if (frame === undefined) frame = requestAnimationFrame(animate);
}

function animate(now) {
  frame = undefined;
  const delta = previousFrame === undefined ? 0 : Math.min(.05, (now - previousFrame) / 1000);
  previousFrame = now;
  game.time += delta;
  if (game.phase === "playing") {
    if (!game.practice) game.pace += (game.targetPace - game.pace) * (1 - Math.exp(-delta / 3));
    updatePaceMeter();
    game.travel += delta * fallingSpeed();
    updateProblems();
  }
  updateEffects();
  paint();
  if (game.phase === "playing" || game.bursts.length || game.rockets.length) {
    requestFrame();
  } else {
    previousFrame = undefined;
    showOverlay("Spel afgelopen", "Je raakte " + game.score + (game.score === 1 ? " som." : " sommen."), "Opnieuw spelen");
    start.focus({ preventScroll: true });
  }
}

levelInput.addEventListener("input", resetGame);
practice.addEventListener("change", resetGame);
sound.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  gameAudio.setEnabled(soundEnabled);
  sound.setAttribute("aria-pressed", String(soundEnabled));
  sound.textContent = soundEnabled ? "Geluid aan" : "Geluid uit";
});
start.addEventListener("click", beginOrResume);
pause.addEventListener("click", togglePause);
answerForm.addEventListener("submit", event => {
  event.preventDefault();
  fire();
  if (game.phase === "playing") answer.focus({ preventScroll: true });
});
answer.addEventListener("input", () => {
  answer.value = answer.value.replace(/\D/g, "").slice(0, 3);
});

function useKey(key) {
  if (game.phase !== "playing") return;
  if (key === "fire") fire();
  else if (key === "back") answer.value = answer.value.slice(0, -1);
  else if (answer.value.length < 3) answer.value += key;
}

keys.addEventListener("click", event => {
  const button = event.target.closest("[data-key]");
  if (!button) return;
  useKey(button.dataset.key);
  answer.focus({ preventScroll: true });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && (game.phase === "playing" || game.phase === "paused")) {
    event.preventDefault();
    togglePause();
    return;
  }
  if (game.phase !== "playing" || event.ctrlKey || event.metaKey || event.altKey || event.target === answer) return;
  if (event.target === levelInput || (event.key === "Enter" && event.target.closest("button, a"))) return;
  let key;
  if (/^\d$/.test(event.key)) key = event.key;
  else if (event.key === "Backspace") key = "back";
  else if (event.key === "Enter") key = "fire";
  if (!key) return;
  event.preventDefault();
  useKey(key);
  answer.focus({ preventScroll: true });
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && game.phase === "playing") togglePause();
});
new ResizeObserver(resizeScene).observe(stage);
resetGame();
resizeScene();
