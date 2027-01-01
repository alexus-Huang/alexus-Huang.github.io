function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

// A photo frame that shows the filename until the photo is added
function frame(cls, src, alt) {
  const box = el("div", cls + " frame"), img = el("img");
  img.src = src;
  img.alt = alt;
  img.onerror = () => img.remove();
  box.append(el("span", "", src), img);
  return box;
}

PHOTO_CARDS.forEach(c => {
  document.getElementById("cards").append(frame("card", c.photo, c.caption || c.place));
});

TIMELINE.forEach(t => {
  const li = el("li"), head = el("div", "head"), list = el("ul");
  head.append(el("b", "", t.title), el("time", "", t.dates));
  t.points.forEach(p => list.append(el("li", "", p)));
  li.append(head, el("i", "", t.role), list);
  document.getElementById("timeline").append(li);
});

document.getElementById("broken-count").textContent = STRINGS_BROKEN;

GEAR.forEach(item => {
  const card = el("div", "gear-card");
  card.append(frame("gear-photo", item.photo, item.name), el("b", "", item.name));
  if (item.detail) card.append(el("small", "", item.detail));
  document.getElementById("gear").append(card);
});

// Tag colors. A tag not listed here shows in gray.
const COLORS = { Python: "#2563eb", Flask: "#4b5563", Streamlit: "#dc2626", "Groq API": "#c2410c", LLMs: "#7c3aed",
  PostgreSQL: "#0e7490", SQLite: "#047857", JavaScript: "#a16207", "scikit-learn": "#c2410c", "Chart.js": "#be185d",
  Pandas: "#4338ca", Matplotlib: "#0f766e", Seaborn: "#0369a1", React: "#0e7490", "Node.js": "#15803d", TypeScript: "#1d4ed8" };

PROJECTS.forEach(p => {
  const item = el("article"), info = el("div"), tags = el("div", "tags"), links = el("div", "links");
  [["Code", p.code], ["Live site", p.live]].forEach(([label, url]) => {
    if (!url) return;
    const a = el("a", "", label);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", label + " for " + p.name);
    links.append(a);
  });
  p.tags.forEach(t => {
    const s = el("span", "", t);
    s.style.background = COLORS[t] || "#6b7280";
    tags.append(s);
  });
  info.append(el("h4", "", p.name), el("p", "", p.description), links);
  item.append(info, tags);
  document.getElementById("project-list").append(item);
});