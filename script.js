function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

PHOTO_CARDS.forEach(c => {
  const card = el("div", "card frame"), img = el("img");
  img.src = c.photo;
  img.alt = c.caption || c.place;
  img.onerror = () => img.remove();
  card.append(el("span", "", c.photo), img);
  document.getElementById("cards").append(card);
});

TIMELINE.forEach(t => {
  const li = el("li", t.color), head = el("div", "head"), list = el("ul");
  head.append(el("b", "", t.title), el("time", "", t.dates));
  t.points.forEach(p => list.append(el("li", "", p)));
  li.append(head, el("i", "", t.role), list);
  document.getElementById("timeline").append(li);
});

// Tag colors. tag not listed here shows is gray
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