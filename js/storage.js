// FitAsistan yerel veri katmanı. Eski fitasistan_v1 anahtarı ve veri alanları korunur.
export const STORAGE_KEY = "fitasistan_v1";

export function getData() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      ...parsed,
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : []
    };
  } catch (error) {
    console.error("FitAsistan kayıtları okunamadı:", error);
    return { logs: [], completed: [], sessions: [] };
  }
}

export function setData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
