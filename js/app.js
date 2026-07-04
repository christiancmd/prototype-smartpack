import { technicians } from "./data/technicians.js";
import { assignments as defaultAssignments } from "./data/assignments.js";
import { kpis } from "./data/kpis.js";
import { activityTypes } from "./data/activity-types.js";
import { getWeekDates, formatDayMonth, formatWeekRange, addDays } from "./utils/dates.js";
import { createElement, createIcon } from "./utils/render.js";
import { loadSchedule, saveSchedule, resetSchedule } from "./utils/storage.js";
import { validateMove } from "./utils/validation.js";

const PROFILE_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5lnw0gCQnxaHhuxDychjSfcc5Fs0x9Y_uLVdHxN7WQLZGPg3S_2K-1WD-kGWgSxnUy19F7Ls4THDy6hjXN9YEGvx6CxnDQglmYI8ziq3vkdwmzx7AQNuxP7MMBy1UX-DFuBy4DSC6EEpw7HdyBrTLAK1TjF1yHJzmfDsAKCzlDQyxYQTzVIaLrPlBFaUw9dhF76K960B51dD9MqGZvARmWwveIGkgwp6M7-cTzG0Nm9DeVnSHb6e0l4SpxsR6lk_7Dqlg62xC9GE";

const NAVIGATION_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", active: true, placeholder: false },
  { id: "technicians", label: "Tecnicos", icon: "groups", active: false, placeholder: true },
  { id: "work-orders", label: "Ordenes de trabajo", icon: "assignment", active: false, placeholder: true },
  { id: "service", label: "Servicios", icon: "verified", active: false, placeholder: true },
  { id: "clients", label: "Clientes", icon: "map", active: false, placeholder: true },
];

const FOOTER_NAVIGATION_ITEMS = [
  { id: "help", label: "Ayuda", icon: "help", placeholder: true },
  { id: "logs", label: "Bitacoras", icon: "history", placeholder: true },
];

let currentWeekOffset = 0;
let draggedAssignmentId = null;

const scheduleAssignments = loadSchedule(JSON.parse(JSON.stringify(defaultAssignments)));

function renderTopBar() {
  const topBar = document.getElementById("top-bar");
  if (!topBar) return;
  topBar.innerHTML = "";

  const brand = createElement("div", "top-bar__brand");
  brand.appendChild(createElement("span", "top-bar__logo", "Smartpack"));

  const actions = createElement("div", "top-bar__actions");

  const exportButton = createElement("button", "button", "Export", { type: "button" });
  actions.appendChild(exportButton);

  const iconGroup = createElement("div", "top-bar__actions");
  const notificationsButton = createElement("button", "icon-button", "", {
    type: "button",
    "aria-label": "Notificaciones",
  });
  notificationsButton.appendChild(createIcon("notifications"));
  const settingsButton = createElement("button", "icon-button", "", {
    type: "button",
    "aria-label": "Configuración",
  });
  settingsButton.appendChild(createIcon("settings"));
  iconGroup.appendChild(notificationsButton);
  iconGroup.appendChild(settingsButton);
  actions.appendChild(iconGroup);

  const avatar = createElement("div", "avatar");
  const avatarImage = createElement("img", "avatar__image", "", {
    src: PROFILE_IMAGE_URL,
    alt: "Perfil de usuario",
  });
  avatar.appendChild(avatarImage);
  actions.appendChild(avatar);

  topBar.appendChild(brand);
  topBar.appendChild(actions);
}

function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  sidebar.innerHTML = "";

  const header = createElement("div", "sidebar__header");
  header.appendChild(createElement("div", "sidebar__title", "Control Center"));
  sidebar.appendChild(header);

  const nav = createElement("nav", "sidebar__nav");
  nav.setAttribute("aria-label", "Módulos principales");

  NAVIGATION_ITEMS.forEach((item) => {
    const className = `sidebar__item ${item.active ? "sidebar__item--active" : ""} ${
      item.placeholder ? "sidebar__item--placeholder" : ""
    }`;
    const link = createElement("a", className, "", {
      href: item.placeholder ? "#" : "index.html",
      "aria-current": item.active ? "page" : undefined,
    });
    link.appendChild(createIcon(item.icon, "sidebar__item-icon"));
    link.appendChild(createElement("span", "", item.label));
    nav.appendChild(link);
  });
  sidebar.appendChild(nav);

  const footerNav = createElement("div", "sidebar__footer");
  footerNav.setAttribute("aria-label", "Enlaces secundarios");
  FOOTER_NAVIGATION_ITEMS.forEach((item) => {
    const link = createElement("a", "sidebar__item sidebar__item--placeholder", "", {
      href: "#",
    });
    link.appendChild(createIcon(item.icon, "sidebar__item-icon"));
    link.appendChild(createElement("span", "", item.label));
    footerNav.appendChild(link);
  });
  sidebar.appendChild(footerNav);
}

function renderKpiCards() {
  const section = document.getElementById("kpi-section");
  if (!section) return;
  section.innerHTML = "";

  kpis.forEach((kpi) => {
    const card = createElement("article", "kpi-card");
    card.appendChild(createElement("div", "kpi-card__label", kpi.label));

    const valueClass = `kpi-card__value ${
      kpi.variant === "neutral"
        ? "kpi-card__value--neutral"
        : kpi.variant === "danger"
        ? "kpi-card__value--danger"
        : ""
    }`;
    card.appendChild(createElement("div", valueClass, kpi.value));
    section.appendChild(card);
  });
}

function getAssignment(technicianId, dayIndex) {
  return scheduleAssignments.find((a) => a.technicianId === technicianId && a.dayIndex === dayIndex);
}

function renderActivityBadge(typeKey, assignment = null) {
  const type = activityTypes[typeKey] || activityTypes.empty;
  const badge = createElement("div", `activity-badge activity-badge--${typeKey}`);

  if (assignment && assignment.id) {
    badge.setAttribute("draggable", "true");
    badge.dataset.assignmentId = assignment.id;

    badge.addEventListener("dragstart", (event) => {
      draggedAssignmentId = assignment.id;
      event.dataTransfer.setData("text/plain", assignment.id);
      event.dataTransfer.effectAllowed = "move";
      badge.classList.add("activity-badge--dragging");
    });

    badge.addEventListener("dragend", () => {
      draggedAssignmentId = null;
      badge.classList.remove("activity-badge--dragging");
      clearDropHighlights();
    });
  }

  if (type.icon) {
    badge.appendChild(createIcon(type.icon, "activity-badge__icon"));
  } else {
    badge.textContent = type.code;
  }

  badge.title = type.label;

  if (assignment && assignment.client) {
    const tooltip = createElement("div", "activity-badge__tooltip");
    const clientRow = createElement("div", "activity-badge__tooltip-row");
    clientRow.appendChild(createElement("span", "activity-badge__tooltip-label", "Cliente:"));
    clientRow.appendChild(createElement("span", "", assignment.client));
    tooltip.appendChild(clientRow);
    const hoursRow = createElement("div", "activity-badge__tooltip-row");
    hoursRow.appendChild(createElement("span", "activity-badge__tooltip-label", "HH:"));
    hoursRow.appendChild(createElement("span", "", `${assignment.hours}h`));
    tooltip.appendChild(hoursRow);
    badge.appendChild(tooltip);
  }

  return badge;
}

function clearCellHighlight(cell) {
  cell.classList.remove(
    "schedule-table__day-cell--drop-valid",
    "schedule-table__day-cell--drop-invalid",
    "schedule-table__day-cell--drop-swap"
  );
  cell.title = "";
}

function clearDropHighlights() {
  document.querySelectorAll(".schedule-table__day-cell").forEach((cell) => {
    clearCellHighlight(cell);
  });
}

function handleCellDragOver(event, cell) {
  event.preventDefault();
  if (!draggedAssignmentId) return;

  const targetTechnicianId = cell.dataset.technicianId;
  const targetDayIndex = parseInt(cell.dataset.dayIndex, 10);
  const result = validateMove(draggedAssignmentId, targetTechnicianId, targetDayIndex, scheduleAssignments);

  clearCellHighlight(cell);
  if (!result.valid) {
    cell.classList.add("schedule-table__day-cell--drop-invalid");
    event.dataTransfer.dropEffect = "none";
    return;
  }

  if (result.swap) {
    cell.classList.add("schedule-table__day-cell--drop-swap");
    cell.title = "Intercambiar actividades";
  } else {
    cell.classList.add("schedule-table__day-cell--drop-valid");
    cell.title = "Mover actividad";
  }
  event.dataTransfer.dropEffect = "move";
}

function handleCellDrop(event, cell) {
  event.preventDefault();
  if (!draggedAssignmentId) return;

  const assignmentId = event.dataTransfer.getData("text/plain") || draggedAssignmentId;
  const targetTechnicianId = cell.dataset.technicianId;
  const targetDayIndex = parseInt(cell.dataset.dayIndex, 10);

  clearCellHighlight(cell);

  const result = validateMove(assignmentId, targetTechnicianId, targetDayIndex, scheduleAssignments);

  if (!result.valid) {
    showToast(result.reason, "error");
    return;
  }

  const assignment = scheduleAssignments.find((a) => a.id === assignmentId);
  if (!assignment) return;

  if (result.swap) {
    const targetAssignment = scheduleAssignments.find((a) => a.id === result.targetAssignmentId);
    if (targetAssignment) {
      const sourceDayIndex = assignment.dayIndex;
      assignment.dayIndex = targetDayIndex;
      targetAssignment.dayIndex = sourceDayIndex;
      saveSchedule(scheduleAssignments);
      showToast("Actividades intercambiadas", "success");
    }
  } else {
    assignment.dayIndex = targetDayIndex;
    saveSchedule(scheduleAssignments);
    showToast("Actividad reubicada", "success");
  }

  updateWeekDisplay();
}

function renderScheduleHeader(weekDates) {
  const headerRow = document.getElementById("schedule-head-row");
  if (!headerRow) return;

  headerRow.innerHTML = "";
  headerRow.appendChild(createElement("th", "schedule-table__tech-header", "Técnico"));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  weekDates.forEach((date) => {
    const isToday = date.getTime() === today.getTime();
    const className = `schedule-table__day-header ${isToday ? "schedule-table__day-header--today" : ""}`;
    const cell = createElement("th", className, formatDayMonth(date));
    if (isToday) {
      cell.style.backgroundColor = "var(--color-primary-fixed)";
      cell.style.color = "var(--color-on-primary-fixed-variant)";
    }
    headerRow.appendChild(cell);
  });
}

function renderScheduleBody(weekDates) {
  const tbody = document.getElementById("schedule-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  technicians.forEach((tech, techIndex) => {
    const row = createElement("tr");
    row.style.animationDelay = `${techIndex * 0.04}s`;

    const techCell = createElement("td", "");
    const techContent = createElement("div", "schedule-table__tech-cell");

    const avatar = createElement("div", "avatar avatar--initials", tech.initials);
    avatar.style.backgroundColor = tech.avatarColor;
    avatar.style.color = tech.textColor;
    techContent.appendChild(avatar);
    techContent.appendChild(createElement("span", "", tech.name));
    techCell.appendChild(techContent);
    row.appendChild(techCell);

    weekDates.forEach((_, dayIndex) => {
      const assignment = getAssignment(tech.id, dayIndex);
      const typeKey = assignment ? assignment.type : "empty";
      const cell = createElement("td", "schedule-table__day-cell");
      cell.dataset.technicianId = tech.id;
      cell.dataset.dayIndex = String(dayIndex);

      cell.addEventListener("dragover", (event) => handleCellDragOver(event, cell));
      cell.addEventListener("dragleave", () => clearCellHighlight(cell));
      cell.addEventListener("drop", (event) => handleCellDrop(event, cell));

      cell.appendChild(renderActivityBadge(typeKey, assignment));
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });
}

function renderSchedule(weekDates) {
  renderScheduleHeader(weekDates);
  renderScheduleBody(weekDates);
}

function createGauge(value, color, label, sublabel) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  const gauge = createElement("div", "gauge");

  const chart = createElement("div", "gauge__chart");
  chart.innerHTML = `
    <svg class="gauge__svg" viewBox="0 0 48 48">
      <circle class="gauge__track" cx="24" cy="24" r="${radius}"></circle>
      <circle
        class="gauge__arc"
        cx="24"
        cy="24"
        r="${radius}"
        stroke="${color}"
        stroke-dasharray="${circumference}"
        stroke-dashoffset="${offset}"
      ></circle>
    </svg>
    <span class="gauge__value">${value}%</span>
  `;
  gauge.appendChild(chart);

  const labels = createElement("div", "gauge__labels");
  labels.appendChild(createElement("span", "gauge__label", label));
  const sublabelEl = createElement("span", "gauge__sublabel", sublabel);
  sublabelEl.style.color = color;
  labels.appendChild(sublabelEl);
  gauge.appendChild(labels);

  return gauge;
}

function createDistributionBar() {
  const segments = [
    { label: "Mantenimiento", value: 45, color: "#22c55e", code: "MNT" },
    { label: "Proyectos", value: 25, color: "#9333ea", code: "PRJ" },
    { label: "PEM", value: 15, color: "#3b82f6", code: "PEM" },
    { label: "Emergencias", value: 10, color: "#f97316", code: "EMR" },
    { label: "Otros", value: 5, color: "#9ca3af", code: "OTR" },
  ];

  const container = createElement("div", "distribution-bar");

  const header = createElement("div", "distribution-bar__header");
  header.appendChild(createElement("span", "distribution-bar__title", "Tipo de Servicio (Mes)"));

  const values = createElement("div", "distribution-bar__values");
  segments.slice(0, 2).forEach((segment) => {
    const valueEl = createElement("span", "distribution-bar__value", `${segment.value}% ${segment.code}`);
    valueEl.style.color = segment.color;
    values.appendChild(valueEl);
  });
  header.appendChild(values);
  container.appendChild(header);

  const track = createElement("div", "distribution-bar__track");
  segments.forEach((segment) => {
    const segmentEl = createElement("div", "distribution-bar__segment");
    segmentEl.style.width = `${segment.value}%`;
    segmentEl.style.backgroundColor = segment.color;
    segmentEl.title = `${segment.label} ${segment.value}%`;
    track.appendChild(segmentEl);
  });
  container.appendChild(track);

  const legend = createElement("div", "distribution-bar__legend");
  segments.forEach((segment) => {
    const item = createElement("div", "distribution-bar__legend-item");
    const dot = createElement("div", "distribution-bar__legend-dot");
    dot.style.backgroundColor = segment.color;
    item.appendChild(dot);
    item.appendChild(createElement("span", "", segment.label));
    legend.appendChild(item);
  });
  container.appendChild(legend);

  return container;
}

function renderAnalyticsFooter() {
  const footer = document.getElementById("analytics-footer");
  if (!footer) return;
  footer.innerHTML = "";

  const legend = createElement("div", "analytics-legend");
  Object.values(activityTypes)
    .filter((type) => type.id !== "empty")
    .forEach((type) => {
      const item = createElement("div", "analytics-legend__item");
      const dot = createElement("div", "analytics-legend__dot");
      dot.style.backgroundColor = type.color;
      item.appendChild(dot);
      item.appendChild(createElement("span", "", type.label));
      legend.appendChild(item);
    });
  footer.appendChild(legend);

  const summary = createElement("div", "analytics-summary");

  const left = createElement("div", "analytics-summary__left");
  left.appendChild(createGauge(91, "var(--color-primary)", "Utilización", "Técnicos"));
  left.appendChild(createGauge(92, "var(--color-primary-container)", "Cumplimiento", "SLA"));

  const finishedStat = createElement("div", "analytics-stat");
  finishedStat.appendChild(createElement("div", "analytics-stat__value", "156"));
  finishedStat.appendChild(createElement("span", "analytics-stat__label", "OT Finalizadas"));
  left.appendChild(finishedStat);

  const overtimeStat = createElement("div", "analytics-stat");
  overtimeStat.appendChild(createElement("div", "analytics-stat__value analytics-stat__value--danger", "13%"));
  overtimeStat.appendChild(createElement("span", "analytics-stat__label", "HH Extra"));
  left.appendChild(overtimeStat);

  left.appendChild(createGauge(78, "#f97316", "Cumplimiento", "Informes"));

  const satisfactionStat = createElement("div", "analytics-stat");
  const satisfactionValue = createElement("div", "analytics-stat__value analytics-stat__rating");
  satisfactionValue.appendChild(createElement("span", "", "4.6"));
  satisfactionValue.appendChild(createIcon("star", "analytics-stat__star"));
  satisfactionStat.appendChild(satisfactionValue);
  satisfactionStat.appendChild(createElement("span", "analytics-stat__label", "Satisfacción"));
  left.appendChild(satisfactionStat);

  summary.appendChild(left);

  const right = createElement("div", "analytics-summary__right");
  right.appendChild(createDistributionBar());
  summary.appendChild(right);

  footer.appendChild(summary);
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = createElement("div", `toast toast--${type}`, message);
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("toast--visible");
  });

  setTimeout(() => {
    toast.classList.remove("toast--visible");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function updateWeekDisplay() {
  const baseDate = addDays(new Date(), currentWeekOffset * 7);
  const weekDates = getWeekDates(baseDate);

  const weekRange = document.getElementById("week-range");
  if (weekRange) {
    weekRange.textContent = formatWeekRange(weekDates);
  }

  const tbody = document.getElementById("schedule-body");
  if (tbody) {
    tbody.style.opacity = "0";
    tbody.style.transition = "opacity 0.12s ease";
  }

  setTimeout(() => {
    renderSchedule(weekDates);
    if (tbody) {
      requestAnimationFrame(() => {
        tbody.style.opacity = "";
        tbody.style.transition = "";
      });
    }
  }, 130);
}

function setupEventListeners() {
  const prevButton = document.getElementById("prev-week");
  const nextButton = document.getElementById("next-week");
  const resetButton = document.getElementById("reset-schedule");

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      currentWeekOffset -= 1;
      updateWeekDisplay();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      currentWeekOffset += 1;
      updateWeekDisplay();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      resetSchedule();
      scheduleAssignments.length = 0;
      scheduleAssignments.push(...JSON.parse(JSON.stringify(defaultAssignments)));
      currentWeekOffset = 0;
      updateWeekDisplay();
      showToast("Programación restablecida", "success");
    });
  }
}

function init() {
  renderTopBar();
  renderSidebar();
  renderKpiCards();
  updateWeekDisplay();
  renderAnalyticsFooter();
  setupEventListeners();
}

init();
