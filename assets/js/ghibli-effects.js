/* Particules de feuilles légères Studio Ghibli */
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("ghibli-particles");
  if (!container) return;

  const leafCount = 14;
  for (let i = 0; i < leafCount; i++) {
    const leaf = document.createElement("span");
    leaf.className = "ghibli-leaf-particle";
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.animationDuration = `${14 + Math.random() * 16}s`;
    leaf.style.animationDelay = `${Math.random() * 12}s`;
    const size = 8 + Math.random() * 7;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size}px`;
    container.appendChild(leaf);
  }
});
