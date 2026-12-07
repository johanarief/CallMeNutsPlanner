function showTab(name) {
  document.querySelectorAll("section").forEach(s => s.hidden = true);
  document.getElementById(name).hidden = false;
}