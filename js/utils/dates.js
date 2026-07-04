const DAY_SHORT_NAMES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTH_SHORT_NAMES = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];

export function getStartOfWeek(date) {
  const result = new Date(date);
  const day = result.getDay();
  const diff = result.getDate() - day + (day === 0 ? -6 : 1);
  result.setDate(diff);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function getWeekDates(baseDate) {
  const start = getStartOfWeek(baseDate);
  const dates = [];
  for (let i = 0; i < 7; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    dates.push(date);
  }
  return dates;
}

export function formatDayMonth(date) {
  const dayName = DAY_SHORT_NAMES[date.getDay()];
  const dayNumber = date.getDate();
  return `${dayName} ${dayNumber}`;
}

export function formatShortDate(date) {
  const day = date.getDate();
  const month = MONTH_SHORT_NAMES[date.getMonth()];
  return `${day} ${month}`;
}

export function formatWeekRange(dates) {
  if (!dates || dates.length < 7) return "";
  const start = formatShortDate(dates[0]);
  const end = formatShortDate(dates[6]);
  return `${start} - ${end}`;
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}
