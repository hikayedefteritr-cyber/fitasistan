import { exerciseLibrary } from "./data/exercise-library.js";

export function findExerciseByName(name) {
  return exerciseLibrary.find(item => item.name.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr")) || null;
}

function renderLibrary(items = exerciseLibrary) {
  const grid = document.getElementById("libraryGrid");
  if (!grid) return;
  grid.innerHTML = items.length ? items.map(item => `
    <button class="library-card" type="button" data-exercise-id="${item.id}">
      ${item.image ? `<img src="egzersizler/${item.image}" alt="${item.name} hareket görseli" loading="lazy">` : `<span class="art-placeholder" aria-hidden="true">${item.emoji || "💪"}</span>`}
      <span><b>${item.name}</b><p>${item.summary}</p><span class="pill">${item.group} · ${item.level}</span></span>
    </button>`).join("") : '<div class="card muted">Bu filtrelerle eşleşen hareket bulunamadı.</div>';
  grid.querySelectorAll("[data-exercise-id]").forEach(button => button.addEventListener("click", () => showExerciseDetail(button.dataset.exerciseId)));
  const count = document.getElementById("libraryCount");
  if (count) count.textContent = `${items.length} hareket listeleniyor.`;
}

export function filterLibrary() {
  const query = (document.getElementById("exerciseSearch")?.value || "").toLocaleLowerCase("tr");
  const muscle = document.getElementById("muscleFilter")?.value || "";
  const equipment = document.getElementById("equipmentFilter")?.value || "";
  const filtered = exerciseLibrary.filter(item =>
    (!muscle || item.group === muscle) &&
    (!equipment || item.equipment === equipment) &&
    (!query || `${item.name} ${item.summary} ${item.muscle}`.toLocaleLowerCase("tr").includes(query))
  );
  renderLibrary(filtered);
}

export function showExerciseDetail(id) {
  const exercise = exerciseLibrary.find(item => item.id === id);
  const box = document.getElementById("exerciseDetail");
  if (!exercise || !box) return;
  box.innerHTML = `
    <div class="row"><h3>${exercise.name}</h3><button class="btn secondary" id="closeExerciseDetail" type="button">Kapat</button></div>
    ${exercise.image ? `<img src="egzersizler/${exercise.image}" alt="${exercise.name} hareket anlatımı">` : `<div class="art-placeholder" style="width:100%;height:130px;font-size:48px" aria-hidden="true">${exercise.emoji || "💪"}</div>`}
    <p class="muted">${exercise.summary}</p>
    <div class="detail-columns"><div><span class="small">Kas grubu</span><br><b>${exercise.muscle}</b></div><div><span class="small">Ekipman</span><br><b>${exercise.equipment}</b></div><div><span class="small">Seviye</span><br><b>${exercise.level}</b></div><div><span class="small">Diz notu</span><br><b>${exercise.knee}</b></div></div>
    <h3 style="margin-top:14px">Nasıl yapılır?</h3><ol>${exercise.steps.map(step => `<li>${step}</li>`).join("")}</ol>
    <h3>Dikkat et</h3><ul>${exercise.cues.map(cue => `<li>${cue}</li>`).join("")}</ul>
    <h3>Kolaylaştırma / ilerletme</h3><p><b>Kolay:</b> ${exercise.easy}</p><p><b>İlerletme:</b> ${exercise.hard}</p>`;
  box.classList.remove("hidden");
  box.querySelector("#closeExerciseDetail").addEventListener("click", () => box.classList.add("hidden"));
  box.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function initLibrary() {
  renderLibrary();
}
