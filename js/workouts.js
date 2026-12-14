import { workouts } from "./data/workouts.js";
import { getData, setData } from "./storage.js";
import { updateStats } from "./progress.js";
import { findExerciseByName, showExerciseDetail } from "./library.js";

export function renderWorkout() {
  const day = document.getElementById("daySelect").value;
  const workout = workouts[day];
  document.getElementById("workoutName").textContent = workout.name;
  const icons = ["🏋️", "💪", "🪑", "🌉", "🧘", "🚶"];
  document.getElementById("exerciseList").innerHTML = workout.items.map((item, index) => `
    <article class="exercise">
      <div class="art" style="font-size:34px;display:grid;place-items:center">${icons[index % icons.length]}</div>
      <div>
        <div class="row"><h3>${item[0]}</h3><span class="pill">${item[1]}</span></div>
        <p>${item[2]}</p><label>${item[3]}</label>
        <div class="exercise-controls">
          <div><label>Set</label><input type="number" min="1" max="5" value="2" class="setCount"></div>
          <div><label>Tekrar / süre</label><input type="text" value="${item[1].replace("2 × ", "")}" class="repCount"></div>
          <div><label>Ağırlık (kg)</label><input type="number" min="0" step=".5" placeholder="0" class="loadCount"></div>
        </div>
        <div><input type="checkbox" style="width:auto;margin:8px 5px 0 0" class="done" aria-label="${item[0]} tamamlandı"><span class="small">Hareket tamamlandı</span></div>
      </div>
    </article>`).join("");

  const previous = getData().sessions.filter(session => session.key === day)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))[0] || null;
  document.querySelectorAll("#exerciseList .exercise").forEach((card, index) => {
    const name = workout.items[index][0];
    const prior = previous?.items?.find(item => item.name === name);
    const controls = card.querySelector(".exercise-controls");
    if (prior && controls) {
      const set = controls.querySelector(".setCount");
      const reps = controls.querySelector(".repCount");
      const kg = controls.querySelector(".loadCount");
      if (prior.sets) set.value = prior.sets;
      if (prior.reps) reps.value = prior.reps;
      if (prior.kg) kg.value = prior.kg;
    }
    const note = document.createElement("p");
    note.className = "small previous-performance";
    note.style.margin = "7px 0 0";
    note.textContent = prior ? `Önceki: ${prior.sets || "—"} set × ${prior.reps || "—"} · ${prior.kg || 0} kg (${previous.date})` : "Önceki kayıt bulunmuyor; ilk çalışman olacak.";
    controls.after(note);
    const match = findExerciseByName(name);
    if (match) {
      const button = document.createElement("button");
      button.className = "btn secondary library-open";
      button.type = "button";
      button.textContent = "Hareketi incele";
      button.addEventListener("click", () => {
        window.showTab("library");
        showExerciseDetail(match.id);
      });
      note.after(button);
    }
  });
  document.getElementById("workoutMsg").textContent = "";
}

export function completeWorkout() {
  const cards = [...document.querySelectorAll("#exerciseList .exercise")];
  const checks = [...document.querySelectorAll("#exerciseList .done")];
  const message = document.getElementById("workoutMsg");
  if (checks.some(check => !check.checked)) {
    message.textContent = "Lütfen tamamladığın hareketleri işaretle. Ağrı nedeniyle atladığın hareketi zorlamana gerek yok.";
    return;
  }
  const data = getData();
  const key = document.getElementById("daySelect").value;
  const date = new Date().toISOString().slice(0, 10);
  const session = {
    date,
    key,
    name: workouts[key].name,
    items: cards.map((card, index) => ({
      name: workouts[key].items[index][0],
      sets: Number(card.querySelector(".setCount").value) || 0,
      reps: card.querySelector(".repCount").value,
      kg: Number(card.querySelector(".loadCount").value) || 0
    }))
  };
  data.sessions.push(session);
  const completedId = `${date}-${key}`;
  if (!data.completed.includes(completedId)) data.completed.push(completedId);
  setData(data);
  message.textContent = "Antrenman ve kullandığın ağırlıklar kaydedildi. Tebrikler!";
  updateStats();
}

export function initRestTimer() {
  const exerciseRoot = document.getElementById("exerciseList");
  if (!exerciseRoot || document.getElementById("restTimer")) return;
  const wrapper = document.createElement("div");
  wrapper.id = "restTimer";
  wrapper.innerHTML = '<div class="timerbar"><div><b>Set arası dinlenme</b><div class="small" id="restHint">60 saniye önerilir</div></div><div class="row"><b id="restClock" style="font-size:22px">01:00</b><button class="btn secondary" id="restStart" type="button">Başlat</button></div></div>';
  exerciseRoot.after(wrapper);
  let interval = null;
  let remaining = 60;
  const clock = wrapper.querySelector("#restClock");
  const button = wrapper.querySelector("#restStart");
  const hint = wrapper.querySelector("#restHint");
  const paint = () => { clock.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`; };
  button.addEventListener("click", () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
      button.textContent = "Başlat";
      return;
    }
    button.textContent = "Durdur";
    hint.textContent = "60 saniye önerilir";
    interval = setInterval(() => {
      remaining -= 1;
      paint();
      if (remaining <= 0) {
        clearInterval(interval);
        interval = null;
        remaining = 60;
        paint();
        button.textContent = "Tekrar başlat";
        hint.textContent = "Dinlenme tamamlandı.";
        navigator.vibrate?.(150);
      }
    }, 1000);
  });
}
