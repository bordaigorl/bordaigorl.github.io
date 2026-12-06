// Live search over posts and papers (index: /search.json).
(function() {
  var input = document.getElementById("search-post");
  var results = document.getElementById("search-results");
  if (!input || !results) return;

  var index = null;
  function loadIndex() {
    if (!index) {
      index = fetch("/search.json")
        .then(function(r) { return r.json(); })
        .catch(function() { return []; });
    }
    return index;
  }

  function matches(item, terms) {
    var hay = (item.title + " " + (item.tags || []).join(" ") + " " +
               item.excerpt + " " + (item.content || "")).toLowerCase();
    return terms.every(function(t) { return hay.indexOf(t) >= 0; });
  }

  function render(items) {
    results.textContent = "";
    var count = document.createElement("div");
    count.className = "results-count";
    count.textContent = items.length + (items.length === 1 ? " match" : " matches");
    var ul = document.createElement("ul");
    ul.className = "results";
    items.forEach(function(item) {
      var li = document.createElement("li");
      li.className = "search-result";
      var a = document.createElement("a");
      a.href = item.link;
      a.textContent = item.title;
      if (item.type === "papers") a.title = "Paper";
      li.appendChild(a);
      ul.appendChild(li);
    });
    results.appendChild(count);
    results.appendChild(ul);
  }

  function search() {
    var q = input.value.trim().toLowerCase();
    if (!q) { results.textContent = ""; return; }
    var terms = q.split(/\s+/);
    loadIndex().then(function(data) {
      if (input.value.trim().toLowerCase() !== q) return; // stale
      render(data.filter(function(item) { return matches(item, terms); }));
    });
  }

  var timer;
  input.addEventListener("input", function() {
    clearTimeout(timer);
    timer = setTimeout(search, 200);
  });
  input.addEventListener("focus", loadIndex, { once: true });
})();
