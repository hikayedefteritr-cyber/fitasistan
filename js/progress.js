import { getData, setData } from "./storage.js";

export function renderRecords() {
  const logs = getData().logs;
  const target = document.getElementById("records");
  if (!target) return;
  target.innerHTML = logs.length
    ? logs.slice().reverse().map(item => `<div class="record"><b>${item.date}</b><div class="muted">${item.weight ? `${item.weight} kg` : ""} ${item.waist ? ` · Bel: ${item.waist} cm` : ""}</div></div>`).join("")
    : "Henüz kayıt yok.";
  renderCharts(logs);
  renderSessionHistory();
}

function makeChart(targetId, values, color) {
  const target = document.getElementById(targetId);
  if (!target) return;
  if (!values.length) {
    target.innerHTML = '<p class="small">Grafik için henüz yeterli ölçüm yok.</p>';
    return;
  }
  const width = 320, height = 130, padding = 24;
  const numbers = values.map(item => item.value);
  const min = Math.min(...numbers) - 1;
  const max = Math.max(...numbers) + 1;
  const span = max - min || 1;
  const points = values.map((item, index) => ({
    x: padding + (values.length === 1 ? 0 : index * (width - 2 * padding) / (values.length - 1)),
    y: height - padding - (item.value - min) * (height - 2 * padding) / span
  }));
  const path = points.map((point, index) => `${index ? "L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  target.innerHTML = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ölçüm gelişim grafiği"><path d="M${padding} ${height-padding}H${width-padding}" stroke="#dce7e1" fill="none"/><path d="${path}" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${points.map(point => `<circle cx="${point.x}" cy="${point.y}" r="4" fill="${color}"/>`).join("")}<text x="${padding}" y="14" font-size="10" fill="#687a73">${max.toFixed(1)}</text><text x="${padding}" y="${height-4}" font-size="10" fill="#687a73">${min.toFixed(1)}</text></svg><div class="small">${values.length} ölçüm · Son değer: ${numbers.at(-1)}</div>`;
}

function renderCharts(logs) {
  makeChart("weightChart", logs.filter(item => item.weight).map(item => ({ value: item.weight })), "#23856d");
  makeChart("waistChart", logs.filter(item => item.waist).map(item => ({ value: item.waist })), "#d18b3c");
}

function renderSessionHistory() {
  const target = document.getElementById("sessionHistory");
  if (!target) return;
  const sessions = getData().sessions.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  target.replaceChildren();
  if (!sessions.length) {
    const empty = document.createElement("p");
    empty.className = "small";
    empty.textContent = "Henüz tamamlanmış antrenman yok.";
    target.appendChild(empty);
    return;
  }
  sessions.slice(0, 30).forEach(session => {
    const item = document.createElement("div");
    item.className = "record";
    const heading = document.createElement("b");
    heading.textContent = `${session.date || "Tarih yok"} · ${session.name || `Antrenman ${session.key || ""}`}`;
    item.appendChild(heading);
    (session.items || []).forEach(exercise => {
      const line = document.createElement("div");
      line.className = "muted";
      line.textContent = `${exercise.name}: ${exercise.sets || "—"} set × ${exercise.reps || "—"} · ${exercise.kg || 0} kg`;
      item.appendChild(line);
    });
    target.appendChild(item);
  });
  if (sessions.length > 30) {
    const more = document.createElement("p");
    more.className = "small";
    more.textContent = `Son 30 antrenman gösteriliyor. Toplam kayıt: ${sessions.length}.`;
    target.appendChild(more);
  }
}

export function updateStats() {
  const data = getData();
  const latest = data.logs[data.logs.length - 1];
  const weight = latest?.weight || 88;
  const weightTarget = document.getElementById("weightTop");
  const remainingTarget = document.getElementById("remaining");
  if (weightTarget) weightTarget.textContent = `${weight} kg`;
  if (remainingTarget) remainingTarget.textContent = `${Math.max(0, +(weight - 80).toFixed(1))} kg`;
  const weekCount = data.completed.filter(value => {
    const date = new Date(value.slice(0, 10));
    return (new Date() - date) < 7 * 86400000;
  }).length;
  const countTarget = document.getElementById("weekCount");
  const barTarget = document.getElementById("weekBar");
  if (countTarget) countTarget.textContent = `${Math.min(weekCount, 3)} / 3 tamamlandı`;
  if (barTarget) barTarget.style.width = `${Math.min(weekCount / 3 * 100, 100)}%`;
  renderRecords();
}

export function saveLog() {
  const date = document.getElementById("logDate").value;
  const weight = Number(document.getElementById("logWeight").value);
  const waist = Number(document.getElementById("logWaist").value);
  if (!date || (!weight && !waist)) {
    alert("Tarih ve en az bir ölçüm gir.");
    return;
  }
  const data = getData();
  data.logs.push({ date, weight: weight || null, waist: waist || null });
  data.logs.sort((a, b) => a.date.localeCompare(b.date));
  setData(data);
  updateStats();
  alert("Ölçüm kaydedildi.");
}

export function initProgress() {
  const progress = document.getElementById("progress");
  if (!progress || document.getElementById("weightChart")) return;
  const chartCard = document.createElement("div");
  chartCard.className = "card";
  chartCard.style.marginTop = "12px";
  chartCard.innerHTML = '<h3>Gelişim grafikleri</h3><p class="muted">Kaydettiğin ölçümler burada tarih sırasıyla gösterilir.</p><b>Kilo (kg)</b><div id="weightChart"></div><b>Bel çevresi (cm)</b><div id="waistChart"></div>';
  progress.appendChild(chartCard);

  const backup = document.createElement("div");
  backup.className = "card";
  backup.style.marginTop = "12px";
  backup.innerHTML = '<h3>Veri yedekleme</h3><p class="backup-note">Kilo, bel çevresi, tamamlanan antrenmanlar ve antrenman kayıtlarını JSON dosyası olarak dışa aktarabilir, daha sonra aynı dosyayı içe alabilirsin. Yedek cihazında oluşturulur; otomatik bulut senkronizasyonu yoktur.</p><div class="actionrow"><button class="btn" id="exportBackup">Yedeği indir</button><button class="btn secondary" id="importBackup">Yedek yükle</button></div><input type="file" id="backupFile" accept=".json,application/json" hidden><p class="small" id="backupMsg"></p>';
  progress.appendChild(backup);

  document.getElementById("exportBackup").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `fitasistan-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    document.getElementById("backupMsg").textContent = "Yedek dosyası oluşturuldu. Dosyalar uygulamasında saklayabilirsin.";
  });
  document.getElementById("importBackup").addEventListener("click", () => document.getElementById("backupFile").click());
  document.getElementById("backupFile").addEventListener("change", async event => {
    try {
      const file = event.target.files[0];
      if (!file) return;
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.logs) || !Array.isArray(data.completed)) throw new Error("Geçersiz yedek");
      data.sessions = Array.isArray(data.sessions) ? data.sessions : [];
      setData(data);
      updateStats();
      document.getElementById("backupMsg").textContent = "Yedek başarıyla yüklendi.";
    } catch (error) {
      document.getElementById("backupMsg").textContent = "Dosya okunamadı. Geçerli FitAsistan yedeği seç.";
    }
  });
}
