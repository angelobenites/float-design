// Float Design - Interaction Engine
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, [weight], a, [variant], [url]");
    if (el) {
      const url = el.getAttribute("url");
      if (url) {
        window.open(url, "_blank");
      }
    }

    if (el && navigator.vibrate) {
      const variant = el.getAttribute("variant");
      const weight = el.getAttribute("weight");

      if (variant === "danger") {
        navigator.vibrate([100, 50, 100]);
        console.log("Advertencia");
      } else if (weight === "heavy") {
        navigator.vibrate(200);
        console.log("Pesado");
      } else {
        navigator.vibrate(50);
        console.log("Ligero");
      }
    }
  });
});
