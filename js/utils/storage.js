const STORAGE_KEY = "smartpack-schedule";

export function loadSchedule(defaultData) {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to load schedule from localStorage", error);
  }
  return defaultData;
}

export function saveSchedule(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save schedule to localStorage", error);
  }
}

export function resetSchedule() {
  localStorage.removeItem(STORAGE_KEY);
}
