const resources = [
  // PDF Section
  {
    type: "pdf",
    title: "UI/UX Beginner to Advanced Notes",
    tag: "PDF",
    description: "Complete UI/UX notes from basics to advanced concepts.",
    fileUrl: "UI_UX_Beginner_to_Advanced_Notes.pdf"
  },

  // Image Section (apni images folder me rakh kar path update karein)
  {
    type: "image",
    title: "Sample Banner / Graphic",
    tag: "IMAGE",
    description: "High-resolution graphic ready to view or download.",
    fileUrl: "images/sample-banner.png"
  },

  // Excel Section (apni excel files folder me rakh kar path update karein)
  {
    type: "excel",
    title: "Interview & Study Tracker",
    tag: "EXCEL",
    description: "Spreadsheet tracker for topics, status, and notes.",
    fileUrl: "sheets/study-tracker.xlsx"
  }
];

const pdfGrid = document.getElementById("pdfGrid");
const imageGrid = document.getElementById("imageGrid");
const excelGrid = document.getElementById("excelGrid");

const pdfCount = document.getElementById("pdfCount");
const imageCount = document.getElementById("imageCount");
const excelCount = document.getElementById("excelCount");

const searchInput = document.getElementById("searchInput");
const fileUploadInput = document.getElementById("fileUploadInput");
const tabButtons = document.querySelectorAll(".tab-btn");

let activeFilter = "all";

function createCard(item) {
  const card = document.createElement("div");
  card.className = "resource-card";

  const previewHtml =
    item.type === "image"
      ? `<div class="thumb-wrap"><img src="${item.fileUrl}" alt="${item.title}" onerror="this.parentElement.style.display='none'" /></div>`
      : "";

  card.innerHTML = `
    <div>
      ${previewHtml}
      <span class="tag tag-${item.type}">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
    <div class="card-actions">
      <a href="${item.fileUrl}" target="_blank" rel="noopener" class="btn-view">Open</a>
      <a href="${item.fileUrl}" download class="btn-download">Download</a>
    </div>
  `;
  return card;
}

function renderAll() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = resources.filter((item) => {
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query);
    return matchesSearch;
  });

  const pdfs = filtered.filter((i) => i.type === "pdf");
  const images = filtered.filter((i) => i.type === "image");
  const excels = filtered.filter((i) => i.type === "excel");

  fillGrid(pdfGrid, pdfCount, pdfs, "No PDF files found.");
  fillGrid(imageGrid, imageCount, images, "No image files added yet.");
  fillGrid(excelGrid, excelCount, excels, "No Excel files added yet.");

  document.querySelectorAll(".resource-block").forEach((block) => {
    const type = block.dataset.type;
    block.style.display = activeFilter === "all" || activeFilter === type ? "block" : "none";
  });
}

function fillGrid(gridEl, countEl, items, emptyText) {
  gridEl.innerHTML = "";
  countEl.textContent = items.length;

  if (items.length === 0) {
    gridEl.innerHTML = `<p class="empty-msg">${emptyText}</p>`;
    return;
  }
  items.forEach((item) => gridEl.appendChild(createCard(item)));
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderAll();
  });
});

searchInput.addEventListener("input", renderAll);

fileUploadInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const lower = file.name.toLowerCase();
  let type = "pdf";
  let tag = "PDF";

  if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/.test(lower)) {
    type = "image";
    tag = "IMAGE";
  } else if (/\.(xlsx|xls|csv)$/.test(lower)) {
    type = "excel";
    tag = "EXCEL";
  }

  const tempUrl = URL.createObjectURL(file);
  resources.unshift({
    type,
    tag,
    title: file.name,
    description: "Local preview only. Add this file to GitHub & script.js for public download.",
    fileUrl: tempUrl
  });

  activeFilter = type;
  tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === type));
  renderAll();
});

renderAll();
