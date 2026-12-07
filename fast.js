(() => {
const APP = window.__isvApp, frame = document.getElementById("f"), note = document.getElementById("m");
if (!frame || !APP) return;
frame.addEventListener("error", () => {
  note.textContent = "Could not load from the CDN.";
  note.style.display = "block";
});
frame.src = APP;
})();
