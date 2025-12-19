const cardsEl = document.getElementById("cards");
const emptyEl = document.getElementById("empty");
const searchInput = document.getElementById("searchInput");
const chipsEl = document.getElementById("chips");
const shuffleBtn = document.getElementById("shuffleBtn");
const clearBtn = document.getElementById("clearBtn");
const countAll = document.getElementById("countAll");
const countShown = document.getElementById("countShown");

// More content (12 cards)
const cardsData = [
  { tag: "Trending", title: "DSA Practice Set", desc: "Daily tracker for arrays, strings, recursion and sorting problems.", img: "https://picsum.photos/640/420?random=301" },
  { tag: "Project",  title: "Java Mini Project", desc: "Attendance + report generator with CSV export and clean UI.", img: "https://picsum.photos/640/420?random=302" },
  { tag: "Note",     title: "DBMS Notes", desc: "Keys, normalization, indexing, transactions and SQL revision.", img: "https://picsum.photos/640/420?random=303" },
  { tag: "Gallery",  title: "UI Ideas Board", desc: "Glass cards, gradients, spacing, typography and hover effects.", img: "https://picsum.photos/640/420?random=304" },
  { tag: "Update",   title: "Web Dev Tasks", desc: "Finish responsive layout, test on mobile, and push to GitHub.", img: "https://picsum.photos/640/420?random=305" },
  { tag: "Project",  title: "Portfolio Page", desc: "Projects section with tags, preview images and short summaries.", img: "https://picsum.photos/640/420?random=306" },
  { tag: "Note",     title: "OS Concepts", desc: "Scheduling, deadlocks, paging, virtual memory and file systems.", img: "https://picsum.photos/640/420?random=307" },
  { tag: "Trending", title: "Placement Prep", desc: "1 hour/day plan: DSA + SQL + CS fundamentals + mock tests.", img: "https://picsum.photos/640/420?random=308" },
  { tag: "Gallery",  title: "Campus Moments", desc: "Photo-focused card layout with subtle overlay and better contrast.", img: "https://picsum.photos/640/420?random=309" },
  { tag: "Update",   title: "Study Planner", desc: "Weekly plan with deadlines, revision blocks and exam checklist.", img: "https://picsum.photos/640/420?random=310" },
  { tag: "Project",  title: "Frontend Lab", desc: "Experiment UI improvements: search, filters, grid and animations.", img: "https://picsum.photos/640/420?random=311" },
  { tag: "Note",     title: "CN Quick Notes", desc: "OSI/TCP-IP, subnetting, DNS/HTTP basics, ports and routing.", img: "https://picsum.photos/640/420?random=312" }
];

let activeTag = "All";

function uniqueTags(data) {
  const set = new Set(data.map(x => x.tag));
  return ["All", ...Array.from(set)];
}

function syncCounts(total, shown) {
  countAll.textContent = total;
  countShown.textContent = shown;
}

function matches(card, query, tag) {
  const q = query.trim().toLowerCase();
  const hitText =
    card.title.toLowerCase().includes(q) ||
    card.desc.toLowerCase().includes(q) ||
    card.tag.toLowerCase().includes(q);

  const hitTag = (tag === "All") ? true : card.tag === tag;
  return (q === "" ? true : hitText) && hitTag;
}

function createCard(i, data) {
  const date = new Date().toLocaleDateString();

  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="media">
      <span class="badge">${data.tag}</span>
      <img src="${data.img}" alt="${data.title}">
    </div>

    <h3>${data.title}</h3>
    <p>${data.desc}</p>

    <div class="card-footer">
      <span class="meta">#${i} • ${date}</span>
      <button class="iconbtn" type="button">Open</button>
    </div>
  `;
  return card;
}

function renderChips() {
  chipsEl.innerHTML = "";
  uniqueTags(cardsData).forEach(t => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (t === activeTag ? " active" : "");
    btn.textContent = t;

    btn.addEventListener("click", () => {
      activeTag = t;
      renderChips();
      renderCards();
    });

    chipsEl.appendChild(btn);
  });
}

function renderCards() {
  const q = searchInput.value || "";
  const filtered = cardsData.filter(c => matches(c, q, activeTag));

  cardsEl.innerHTML = "";
  filtered.forEach((item, idx) => cardsEl.appendChild(createCard(idx + 1, item)));

  emptyEl.hidden = filtered.length !== 0;
  syncCounts(cardsData.length, filtered.length);
}

function shuffleCards() {
  for (let i = cardsData.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cardsData[i], cardsData[j]] = [cardsData[j], cardsData[i]];
  }
  renderCards();
}

searchInput.addEventListener("input", renderCards);
shuffleBtn.addEventListener("click", shuffleCards);
clearBtn.addEventListener("click", () => {
  activeTag = "All";
  searchInput.value = "";
  renderChips();
  renderCards();
});

// init
renderChips();
renderCards();
