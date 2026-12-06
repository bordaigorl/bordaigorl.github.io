// Mobile navigation menu toggle.
(function() {
  var nav = document.querySelector("header nav");
  if (!nav) return;
  var toggle = nav.querySelector(".menu.head");
  function setOpen(open) {
    nav.classList.toggle("open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function() {
      setOpen(!nav.classList.contains("open"));
    });
    toggle.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(!nav.classList.contains("open"));
      }
    });
  }
  // Keyboard users tabbing into the menu links get it opened automatically.
  nav.addEventListener("focusin", function(e) {
    if (e.target !== toggle) setOpen(true);
  });
  nav.addEventListener("focusout", function(e) {
    if (!nav.contains(e.relatedTarget)) setOpen(false);
  });
})();
