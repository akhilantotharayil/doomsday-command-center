"use strict";
const get = id => document.getElementById(id);
let refreshing = false;
function uptime(seconds) {
  const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
  return h > 0 ? h + "h " + m + "m" : m > 0 ? m + "m " + s + "s" : s + "s";
}
async function refreshStatus() {
  if (refreshing) return;
  refreshing = true;
  const start = performance.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  const refresh = get("refresh");
  refresh.disabled = true;
  try {
    const response = await fetch("/api/status", {cache: "no-store", signal: controller.signal});
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (data.status !== "healthy") throw new Error("Application unhealthy");
    get("health-value").textContent = "Healthy";
    get("health-value").className = "metric-value good";
    get("health-detail").textContent = "HTTP " + response.status + " /api/status";
    get("latency-value").textContent = Math.round(performance.now() - start) + " ms";
    get("uptime-value").textContent = uptime(data.worker_uptime_seconds);
    get("version-value").textContent = data.version;
    get("header-dot").className = "dot up";
    get("header-status").textContent = "API ONLINE";
    get("status-note").textContent = "Last checked " + new Date(data.timestamp).toLocaleTimeString() + " · live application metrics.";
  } catch (error) {
    get("health-value").textContent = "Unavailable";
    get("health-value").className = "metric-value bad";
    get("health-detail").textContent = "Status request failed";
    for (const id of ["latency-value","uptime-value","version-value"]) get(id).textContent = "—";
    get("header-dot").className = "dot down";
    get("header-status").textContent = "API OFFLINE";
    get("status-note").textContent = "The browser could not confirm application health. Check connectivity and try again.";
  } finally {
    clearTimeout(timeout);
    refreshing = false;
    refresh.disabled = false;
  }
}
get("refresh").addEventListener("click", refreshStatus);
refreshStatus();
setInterval(refreshStatus, 15000);
const briefs = {
  rift: {label:"RIFT WATCH", title:"Multiverse convergence", description:"The fictional observation network has identified a convergence of parallel worlds. The command center records anomalies and maintains a shared view of the evolving situation."},
  signal: {label:"SIGNAL RELAY", title:"Avengers assembly", description:"In this original fan scenario, the Avengers must coordinate their response while inter-reality communications become unreliable. The command center tracks mission coordination and signal integrity."},
  archive: {label:"ARCHIVE", title:"Doom’s dominion", description:"In this imagined, non-canon briefing, Doctor Doom is the focus of a threat assessment. The command center preserves intelligence records and prepares continuity plans as realities destabilize."}
};
const dialog = get("brief-dialog");
document.querySelectorAll("[data-brief]").forEach(button => {
  button.addEventListener("click", () => {
    const brief = briefs[button.dataset.brief];
    get("dialog-label").textContent = brief.label;
    get("dialog-title").textContent = brief.title;
    get("dialog-description").textContent = brief.description;
    dialog.showModal();
  });
});
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelectorAll("nav a").forEach(item => item.classList.toggle("active", item === link));
}));
