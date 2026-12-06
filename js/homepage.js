// Position the drawing below the header and load the π-calculus animation.
(function() {
  function resizeHeader() {
    var header = document.querySelector("header");
    var drawing = document.getElementById("homedrawing");
    if (!header || !drawing) return;
    var rect = header.getBoundingClientRect();
    var y = Math.floor(rect.top + window.scrollY + header.offsetHeight);
    drawing.style.top = y + "px";
  }
  window.addEventListener("resize", resizeHeader);
  resizeHeader();

  var isStatic = new URLSearchParams(window.location.search).has("static");
  if (!isStatic && window.matchMedia("(min-width: 666px)").matches) {
    // async = false keeps execution order: d3 first, then the animation.
    ["/lib/d3.min.js", "/js/showoff.min.js"].forEach(function(src) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      document.body.appendChild(s);
    });
  }
})();
