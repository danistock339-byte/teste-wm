// Let the browser load the static collection indexes directly.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[href]");
  if (!link || link.origin !== location.origin) return;
  const path = link.pathname.replace(/\/$/, "");
  if (path === "/blog" || path === "/case-studies") {
    event.stopPropagation();
  }
}, true);
