// Yahan apni PDF files ki details add karein
const pdfFiles = [
  {
    title: "Vishal Patel - Resume",
    category: "Resume",
    description: "Updated Salesforce Developer Resume (Apex, LWC, Admin, Flows).",
    fileUrl: "pdfs/my-resume.pdf"
  },
  {
    title: "Salesforce Apex & LWC Notes",
    category: "Study Guide",
    description: "Important concepts, governor limits, and interview questions.",
    fileUrl: "pdfs/apex-notes.pdf"
  }
];

const pdfGrid = document.getElementById("pdfGrid");
const searchInput = document.getElementById("searchInput");
const pdfUploadInput = document.getElementById("pdfUploadInput");

function renderPDFs(list) {
  pdfGrid.innerHTML = "";

  if (list.length === 0) {
    pdfGrid.innerHTML = `<p style="color:#94a3b8;">No PDFs found matching your search.</p>`;
    return;
  }

  list.forEach((pdf) => {
    const card = document.createElement("div");
    card.className = "pdf-card";
    card.innerHTML = `
      <div>
        <span class="pdf-tag">${pdf.category}</span>
        <h3>${pdf.title}</h3>
        <p>${pdf.description}</p>
      </div>
      <div class="card-actions">
        <a href="${pdf.fileUrl}" target="_blank" class="btn-view">View</a>
        <a href="${pdf.fileUrl}" download class="btn-download">Download PDF</a>
      </div>
    `;
    pdfGrid.appendChild(card);
  });
}

// Search Filter
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = pdfFiles.filter(
    (pdf) =>
      pdf.title.toLowerCase().includes(query) ||
      pdf.category.toLowerCase().includes(query) ||
      pdf.description.toLowerCase().includes(query)
  );
  renderPDFs(filtered);
});

// Local Preview Feature (Sirf aapke browser me check karne ke liye)
pdfUploadInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const tempUrl = URL.createObjectURL(file);
  pdfFiles.unshift({
    title: file.name.replace(".pdf", ""),
    category: "Preview (Local)",
    description: "Temporary preview. Upload this file to GitHub /pdfs folder to make it live for everyone.",
    fileUrl: tempUrl
  });
  renderPDFs(pdfFiles);
});

// Initial load
renderPDFs(pdfFiles);
