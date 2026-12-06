// Tag filter for the blog and publications lists.
// Selecting tags (or visiting /blog/#tag) shows only entries having all of them.
// If the page has a #filter-text box, entries must also contain every typed word
// (in their visible text or their data-search attribute).
(function() {
  function tagLinks() { return document.querySelectorAll("ul.tags li a"); }
  function textBox() { return document.getElementById("filter-text"); }

  // Lowercase, strip accents and apostrophes: "godel" matches "Gödel",
  // "dosualdo" matches "D'Osualdo".
  function fold(s) {
    return s.normalize("NFD").replace(/[̀-ͯ'’]/g, "").toLowerCase();
  }

  function filterTags() {
    var selected = [];
    tagLinks().forEach(function(a) {
      if (a.classList.contains("active")) selected.push(a.textContent.trim());
    });
    var box = textBox();
    var terms = box ? fold(box.value).split(/\s+/).filter(Boolean) : [];
    document.querySelectorAll(".clear-filters").forEach(function(el) {
      el.style.display = selected.length + terms.length > 0 ? "" : "none";
    });
    var shown = 0;
    document.querySelectorAll(".post-list > li").forEach(function(li) {
      var list = li.querySelector(".tag-list");
      var tags = list ? list.textContent.trim().split(/\s*,\s*/) : [];
      var match = selected.every(function(t) { return tags.indexOf(t) >= 0; });
      if (match && terms.length) {
        var hay = fold(li.textContent + " " + (li.dataset.search || ""));
        match = terms.every(function(t) { return hay.indexOf(t) >= 0; });
      }
      li.style.display = match ? "" : "none";
      if (match) shown++;
    });
    var none = document.getElementById("no-matches");
    if (none) none.style.display = shown === 0 ? "" : "none";
  }

  function clearFilters(e) {
    if (e) e.preventDefault();
    tagLinks().forEach(function(a) { a.classList.remove("active"); });
    var box = textBox();
    if (box) box.value = "";
    filterTags();
  }

  function selectTagFromHash() {
    var query = decodeURIComponent(window.location.hash.slice(1));
    if (!query) { clearFilters(); return; }
    tagLinks().forEach(function(a) {
      if (a.textContent.trim() === query) a.classList.add("active");
    });
    filterTags();
  }

  function init() {
    document.querySelectorAll("ul.tags").forEach(function(ul) {
      ul.addEventListener("click", function(e) {
        var a = e.target.closest("a");
        if (!a) return;
        e.preventDefault();
        a.classList.toggle("active");
        filterTags();
      });
    });
    document.querySelectorAll(".clear-filters").forEach(function(el) {
      el.addEventListener("click", clearFilters);
    });
    var box = textBox();
    if (box) box.addEventListener("input", filterTags);
    window.addEventListener("hashchange", selectTagFromHash);
    selectTagFromHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
