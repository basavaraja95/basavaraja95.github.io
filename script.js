```javascript
const GITHUB_USERNAME = "basavaraja95";

document.getElementById("year").textContent =
  new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

const githubLink = document.getElementById("githubLink");

githubLink.href = `https://github.com/${GITHUB_USERNAME}`;
githubLink.textContent = `github.com/${GITHUB_USERNAME} ↗`;

const qrTarget = "https://basavaraja95.github.io/";
const qrContainer = document.getElementById("qrcode");

if (window.QRCode) {
  new QRCode(qrContainer, {
    text: qrTarget,
    width: 128,
    height: 128,
    correctLevel: QRCode.CorrectLevel.H
  });

  document.getElementById("qrStatus").textContent =
    "Scan to open: " + qrTarget;
} else {
  document.getElementById("qrStatus").textContent =
    "QR library could not load. Check your internet connection.";
}

document.getElementById("downloadQr").addEventListener("click", () => {
  const canvas = qrContainer.querySelector("canvas");
  const img = qrContainer.querySelector("img");

  const data = canvas
    ? canvas.toDataURL("image/png")
    : img
      ? img.src
      : null;

  if (!data) {
    alert("QR code is not ready yet.");
    return;
  }

  const a = document.createElement("a");
  a.href = data;
  a.download = "basavaraja-website-qr.png";
  a.click();
});
```
