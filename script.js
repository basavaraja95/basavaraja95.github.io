// Update this with your GitHub username, then publish the folder using GitHub Pages.
const GITHUB_USERNAME = "basavaraja95";

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
}));

if (GITHUB_USERNAME !== "basavaraja95") {
  const link = document.getElementById("githubLink");
  link.href = `https://github.com/${GITHUB_USERNAME}`;
  link.textContent = `github.com/${GITHUB_USERNAME} ↗`;
}

const qrTarget = window.location.href.split("#")[0];
const qrContainer = document.getElementById("qrcode");
if (window.QRCode) {
  new QRCode(qrContainer, { text: qrTarget, width: 128, height: 128, correctLevel: QRCode.CorrectLevel.H });
  document.getElementById("qrStatus").textContent = "Scan to open: " + qrTarget;
} else {
  document.getElementById("qrStatus").textContent = "QR library could not load. Check your internet connection.";
}
document.getElementById("downloadQr").addEventListener("click", () => {
  const canvas = qrContainer.querySelector("canvas");
  const img = qrContainer.querySelector("img");
  const data = canvas ? canvas.toDataURL("image/png") : (img ? img.src : null);
  if (!data) { alert("QR code is not ready yet."); return; }
  const a = document.createElement("a");
  a.href = data; a.download = "basavaraja-website-qr.png"; a.click();
});