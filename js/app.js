import { updateStats, saveLog, initProgress } from "./progress.js";
import { renderWorkout, completeWorkout, initRestTimer } from "./workouts.js";
import { initLibrary, filterLibrary, showExerciseDetail } from "./library.js";
import { getAdvice } from "./coach.js";

export function showTab(id) {
  document.querySelectorAll("main>section").forEach(section => section.classList.add("hidden"));
  document.getElementById(id)?.classList.remove("hidden");
  document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.tab === id));
  window.scrollTo(0, 0);
}

function exposeLegacyHandlers() {
  // HTML'deki mevcut onclick/onchange/oninput bağlantıları için tek bir uyumluluk katmanı.
  Object.assign(window, { showTab, renderWorkout, completeWorkout, saveLog, filterLibrary, showExerciseDetail, getAdvice });
}

function initNavigation() {
  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => showTab(tab.dataset.tab)));
}

function initServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker kaydedilemedi:", error));
  }
}

function initApp() {
  exposeLegacyHandlers();
  initNavigation();
  initProgress();
  initLibrary();
  initRestTimer();
  const dateInput = document.getElementById("logDate");
  if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
  renderWorkout();
  updateStats();
  initServiceWorker();
}

document.addEventListener("DOMContentLoaded", initApp, { once: true });
