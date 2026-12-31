const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Keep the layout intact when a personal photo is not yet included.
// The original src remains in the HTML, so adding the photo at its
// recorded path restores it automatically on the next page load.
const fallbackPhoto = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#e9ece5"/><path d="M352 219h96v64h-96z" stroke="#87917d" stroke-width="2" fill="none"/><circle cx="377" cy="237" r="8" stroke="#87917d" stroke-width="2" fill="none"/><path d="m358 274 29-27 18 14 18-19 20 32" stroke="#87917d" stroke-width="2" fill="none"/><text x="400" y="319" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" fill="#596451">Photo not yet added</text></svg>'
);
document.querySelectorAll('img[src]').forEach((image) => {
  const showFallback = () => {
    if (image.classList.contains('asset-unavailable')) return;
    image.dataset.originalSrc = image.getAttribute('src');
    image.alt = 'Photo not yet added: ' + (image.alt || 'portfolio photograph');
    image.classList.add('asset-unavailable');
    image.src = fallbackPhoto;
  };
  image.addEventListener('error', showFallback, {once: true});
  if (image.complete && !image.naturalWidth) showFallback();
});


// Close the mobile menu with Escape and return focus to its toggle.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton && nav && nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.focus();
  }
});
