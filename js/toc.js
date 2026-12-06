// Post table of contents: built from h1/h2 in the article, sticks on scroll.
(function() {
  function init() {
    var toc = document.querySelector("#post-toc .post-links");
    var postToc = document.getElementById("post-toc");
    var anchor = document.getElementById("post-toc-anchor");
    var content = document.querySelector("article .content");
    if (!toc || !postToc || !anchor || !content) return;

    Array.prototype.forEach.call(content.children, function(h) {
      if (!/^H[12]$/.test(h.tagName) || !h.id) return;
      var li = document.createElement("li");
      li.className = h.tagName === "H2" ? "lvl2" : "lvl1";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      toc.appendChild(li);
    });

    // Width reference: the first sibling aside in the sidebar.
    var ref = postToc.parentElement.querySelector("aside:not(#post-toc)");

    function relocate() {
      var anchorTop = anchor.getBoundingClientRect().top;
      if (anchorTop < 20) {
        postToc.style.width = (ref ? ref.clientWidth : anchor.clientWidth) + "px";
        postToc.classList.add("stick");
        anchor.style.height = postToc.offsetHeight + "px";
      } else {
        postToc.classList.remove("stick");
        postToc.style.width = "auto";
        anchor.style.height = "0";
      }
    }
    window.addEventListener("scroll", relocate, { passive: true });
    window.addEventListener("resize", relocate);
    relocate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
