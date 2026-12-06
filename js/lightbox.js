// Minimal image lightbox: <a href="big.png" data-lightbox data-title="...">
(function() {
  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML =
    '<button class="close" type="button" aria-label="Close">&times;</button>' +
    '<img alt=""><div class="caption"></div>';
  document.body.appendChild(dialog);
  var img = dialog.querySelector("img");
  var caption = dialog.querySelector(".caption");

  document.addEventListener("click", function(e) {
    var link = e.target.closest("a[data-lightbox]");
    if (!link || typeof dialog.showModal !== "function") return;
    e.preventDefault();
    var title = link.getAttribute("data-title") || "";
    img.src = link.href;
    img.alt = title;
    caption.textContent = title;
    dialog.showModal();
  });

  // Any click (image, backdrop, close button) closes; Esc is native.
  dialog.addEventListener("click", function() { dialog.close(); });
  dialog.addEventListener("close", function() { img.removeAttribute("src"); });
})();
