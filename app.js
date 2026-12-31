// Cryptid Woods field guide, Amy's notebook logic.

const logEntries = [
  { time: "Dawn, day 1", text: "Pine knock tones logged. Mothman wingspan estimated against the treetops. Roughly twelve feet, give or take a claw." },
  { time: "Starlit, night 2", text: "Logged the still starlit quiet and the cold ground. Nothing moved but me. The stars were very close." },
  { time: "Morning, day 3", text: "Logged the morning light and shadow stripes across the longleaf grass. Bars of gold and dark, like a crosswalk for ghosts." },
  { time: "Ridge, day 4", text: "Logged the pine canopy seen from the ridge. Soft green waves all the way to the water. Very nice for a notebook sketch." },
  { time: "Trunks, day 5", text: "Logged hollow and dull knock tones on the pine trunks. Two hollow, the rest dull. The hollow ones are my suspects." }
];

const logList = document.getElementById("log-list");
logEntries.forEach(entry => {
  const div = document.createElement("div");
  div.className = "log-entry";
  div.innerHTML = `<div class="time"></div><div class="text"></div>`;
  div.querySelector(".time").textContent = entry.time;
  div.querySelector(".text").textContent = entry.text;
  logList.appendChild(div);
});

// Knock tone tester
const trunkData = [
  { label: "Trunk A", hollow: false, note: "Dull. Solid as a dock post. Nothing home." },
  { label: "Trunk B", hollow: true,  note: "Hollow! A deep, boomy knock. Someone (or something) may be living in there." },
  { label: "Trunk C", hollow: false, note: "Dull thunk. Good sturdy wood, very boring, very reliable." },
  { label: "Trunk D", hollow: true,  note: "Hollow and dull at once? Confusing. I'm writing it down as suspicious." },
  { label: "Trunk E", hollow: false, note: "Dull. I tapped it twice to be sure. Still dull." }
];

const trunkRow = document.getElementById("trunks");
const readout = document.getElementById("knock-readout");
let audioCtx = null;

function knock(hollow) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = hollow ? 110 : 320;
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (hollow ? 0.6 : 0.15));
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.7);
  } catch (e) {
    // No audio available. The readout still works.
  }
}

trunkData.forEach(t => {
  const btn = document.createElement("button");
  btn.className = "trunk";
  btn.type = "button";
  btn.textContent = t.label;
  btn.addEventListener("click", () => {
    knock(t.hollow);
    readout.textContent = `${t.label}: ${t.note}`;
  });
  trunkRow.appendChild(btn);
});

// Mothman wingspan estimator
const span = document.getElementById("span");
const spanOut = document.getElementById("span-out");
const moth = document.getElementById("moth");
const pinesEl = document.getElementById("pines");
const spanNote = document.getElementById("span-note");

// Build pines, the tallest one is the ruler.
const pineHeights = [0.55, 0.7, 0.62, 0.85, 1.0, 0.75, 0.6];
pineHeights.forEach(h => {
  const p = document.createElement("div");
  p.className = "pine";
  p.style.height = `${Math.round(h * 120)}px`;
  pinesEl.appendChild(p);
});

function updateWingspan() {
  const feet = Number(span.value);
  spanOut.textContent = feet;
  // Scale wings by feet. Width grows with span, capped so it fits on phones.
  const width = Math.min(feet * 6, 320);
  moth.style.width = `${width}px`;
  moth.style.height = `${Math.round(width / 2)}px`;
  // Lift the moth so the wingtips touch the tree tops around the ridge.
  const top = Math.max(4, 120 - Math.round(width / 2) + 10);
  moth.style.top = `${top}px`;

  if (feet < 9) {
    spanNote.textContent = "Small for a Mothman. Maybe a very large owl having a bad day.";
  } else if (feet < 14) {
    spanNote.textContent = "About the size I logged. Wingtips just over the tallest pine.";
  } else if (feet < 18) {
    spanNote.textContent = "Big. The wings clear the trees and I can hear the air move. Time to keep my head down.";
  } else {
    spanNote.textContent = "Enormous. Please do not measure this one with a tape. Trust the estimate.";
  }
}

span.addEventListener("input", updateWingspan);
updateWingspan();
