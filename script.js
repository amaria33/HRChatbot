// ========================================
// HR Knowledge Chatbot - Main JavaScript
// Unified Government of Wyandotte County
// ========================================

// ========================================
// State Management
// ========================================

const state = {
  documents: [],
  chunks: [],
  faqs: [],
  helpfulLinks: [],
  fuse: null,
  filters: {
    docType: "all",
    department: "all",
    union: "all",
    searchTerm: "",
  },
};

// ========================================
// Initialization
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
  setupEventListeners();
  loadManifest();
});

function initializeApp() {
  console.log("HR Knowledge Chatbot initialized");

  // Set pdf.js worker path after DOM is loaded
  if (typeof pdfjsLib !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    console.log("PDF.js initialized");
  } else {
    console.warn("PDF.js library not loaded - PDF upload will not work");
  }

  // Check if other libraries are loaded
  if (typeof mammoth === "undefined") {
    console.warn("Mammoth.js library not loaded - DOCX upload will not work");
  }
  if (typeof Fuse === "undefined") {
    console.warn("Fuse.js library not loaded - Search will not work");
  }

  updateStatusBadge();
}

// ========================================
// Event Listeners
// ========================================

function setupEventListeners() {
  // Upload area
  const uploadArea = document.getElementById("uploadArea");
  const fileInput = document.getElementById("fileInput");

  uploadArea.addEventListener("click", () => fileInput.click());
  uploadArea.addEventListener("dragover", handleDragOver);
  uploadArea.addEventListener("dragleave", handleDragLeave);
  uploadArea.addEventListener("drop", handleDrop);
  fileInput.addEventListener("change", handleFileSelect);

  // Chat input
  const questionInput = document.getElementById("questionInput");
  const sendBtn = document.getElementById("sendBtn");

  questionInput.addEventListener("input", (e) => {
    sendBtn.disabled = e.target.value.trim() === "";
  });

  questionInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && !sendBtn.disabled) {
      handleSendQuestion();
    }
  });

  sendBtn.addEventListener("click", handleSendQuestion);

  // Filters
  document
    .getElementById("docTypeFilters")
    .addEventListener("click", handleDocTypeFilter);
  document
    .getElementById("departmentFilter")
    .addEventListener("change", handleDepartmentFilter);
  document
    .getElementById("unionFilter")
    .addEventListener("change", handleUnionFilter);
  document
    .getElementById("documentSearch")
    .addEventListener("input", handleDocumentSearch);
  document
    .getElementById("clearFilters")
    .addEventListener("click", clearFilters);

  // Citation drawer
  document
    .getElementById("drawerCloseBtn")
    .addEventListener("click", closeCitationDrawer);

  // Admin buttons
  document
    .getElementById("editMetadataBtn")
    .addEventListener("click", openMetadataModal);
  document
    .getElementById("exportManifestBtn")
    .addEventListener("click", exportManifest);
  document
    .getElementById("testSearchBtn")
    .addEventListener("click", openTestSearchModal);

  // Modal closes
  document
    .getElementById("metadataModalClose")
    .addEventListener("click", closeMetadataModal);
  document
    .getElementById("testSearchModalClose")
    .addEventListener("click", closeTestSearchModal);
  document
    .getElementById("runTestSearch")
    .addEventListener("click", runTestSearch);
}

// ========================================
// File Upload & Processing
// ========================================

function handleDragOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add("drag-over");
}

function handleDragLeave(e) {
  e.currentTarget.classList.remove("drag-over");
}

function handleDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove("drag-over");
  const files = e.dataTransfer.files;
  processFiles(files);
}

function handleFileSelect(e) {
  const files = e.target.files;
  processFiles(files);
}

async function processFiles(files) {
  const uploadProgress = document.getElementById("uploadProgress");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  uploadProgress.style.display = "block";

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const progress = ((i + 1) / files.length) * 100;

    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Processing ${file.name}...`;

    try {
      const text = await extractTextFromFile(file);
      const doc = {
        id: `doc_${Date.now()}_${i}`,
        title: file.name,
        docType: detectDocType(file.name),
        department: "Unknown",
        union: "Unknown",
        effectiveDate: null,
        expirationDate: null,
        file: file.name,
        content: text,
        uploadedAt: new Date().toISOString(),
      };

      state.documents.push(doc);
      chunkDocument(doc);
    } catch (error) {
      console.error(`Error processing ${file.name}:`, error);
      addBotMessage(`⚠️ Error processing ${file.name}. Please try again.`);
    }
  }

  setTimeout(() => {
    uploadProgress.style.display = "none";
    progressFill.style.width = "0%";
    updateStatusBadge();
    updateFilters();
    initializeFuse();
    addBotMessage(
      `✅ Successfully uploaded ${files.length} document${
        files.length > 1 ? "s" : ""
      }!`
    );
  }, 500);
}

async function extractTextFromFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();

  switch (extension) {
    case "txt":
      return await file.text();

    case "pdf":
      if (typeof pdfjsLib === "undefined") {
        throw new Error(
          "PDF.js library not loaded. Please refresh the page and try again."
        );
      }
      return await extractTextFromPDF(file);

    case "docx":
      if (typeof mammoth === "undefined") {
        throw new Error(
          "Mammoth.js library not loaded. Please refresh the page and try again."
        );
      }
      return await extractTextFromDOCX(file);

    default:
      throw new Error(
        `Unsupported file type: .${extension}. Please upload PDF, DOCX, or TXT files.`
      );
  }
}

async function extractTextFromPDF(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item) => item.str).join(" ");
      fullText += `\n[Page ${i}]\n${pageText}`;
    }

    return fullText;
  } catch (error) {
    console.error("PDF extraction error:", error);
    throw new Error(`Failed to extract text from PDF: ${error.message}`);
  }
}

async function extractTextFromDOCX(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });

    if (!result.value || result.value.trim().length === 0) {
      throw new Error("No text found in DOCX file");
    }

    return result.value;
  } catch (error) {
    console.error("DOCX extraction error:", error);
    throw new Error(`Failed to extract text from DOCX: ${error.message}`);
  }
}

function detectDocType(filename) {
  const lower = filename.toLowerCase();
  if (lower.includes("hrg") || lower.includes("guide")) return "HRG";
  if (lower.includes("mou")) return "MOU";
  if (lower.includes("lou")) return "LOU";
  if (lower.includes("cba") || lower.includes("contract")) return "CBA";
  if (lower.includes("policy")) return "Policy";
  return "Other";
}

// ========================================
// Text Chunking
// ========================================

function chunkDocument(doc) {
  const chunkSize = 700;
  const text = doc.content;
  const chunks = [];

  // Split by paragraphs or sentences
  const paragraphs = text.split(/\n\n+/);

  let currentChunk = "";
  let chunkIndex = 0;

  for (const para of paragraphs) {
    if (
      currentChunk.length + para.length > chunkSize &&
      currentChunk.length > 0
    ) {
      // Save current chunk
      chunks.push({
        id: `${doc.id}_chunk_${chunkIndex++}`,
        docId: doc.id,
        docTitle: doc.title,
        docType: doc.docType,
        department: doc.department,
        union: doc.union,
        text: currentChunk.trim(),
        page: extractPageNumber(currentChunk),
      });
      currentChunk = para;
    } else {
      currentChunk += (currentChunk ? "\n\n" : "") + para;
    }
  }

  // Save last chunk
  if (currentChunk.trim()) {
    chunks.push({
      id: `${doc.id}_chunk_${chunkIndex}`,
      docId: doc.id,
      docTitle: doc.title,
      docType: doc.docType,
      department: doc.department,
      union: doc.union,
      text: currentChunk.trim(),
      page: extractPageNumber(currentChunk),
    });
  }

  state.chunks.push(...chunks);
}

function extractPageNumber(text) {
  const match = text.match(/\[Page (\d+)\]/);
  return match ? match[1] : null;
}

// ========================================
// Search & Retrieval (Fuse.js)
// ========================================

function initializeFuse() {
  const options = {
    keys: [
      { name: "text", weight: 0.7 },
      { name: "docTitle", weight: 0.2 },
      { name: "docType", weight: 0.1 },
    ],
    threshold: 0.5, // More lenient (was 0.4)
    includeScore: true,
    minMatchCharLength: 2, // Allow shorter matches (was 3)
    ignoreLocation: true,
    distance: 200, // Allow matches further apart
    useExtendedSearch: true, // Enable AND/OR operators
  };

  state.fuse = new Fuse(state.chunks, options);
  console.log(`Fuse.js initialized with ${state.chunks.length} chunks`);
}

function searchDocuments(query, k = 8) {
  if (!state.fuse) {
    return [];
  }

  // Apply filters
  let filteredChunks = state.chunks;

  if (state.filters.docType !== "all") {
    filteredChunks = filteredChunks.filter(
      (c) => c.docType === state.filters.docType
    );
  }

  if (state.filters.department !== "all") {
    filteredChunks = filteredChunks.filter(
      (c) => c.department === state.filters.department
    );
  }

  if (state.filters.union !== "all") {
    filteredChunks = filteredChunks.filter(
      (c) => c.union === state.filters.union
    );
  }

  // Expand query with synonyms and variations
  const expandedQuery = expandQuery(query);

  console.log(`Search query: "${query}" -> "${expandedQuery}"`);

  // Recreate fuse with filtered chunks
  const fuse = new Fuse(filteredChunks, {
    keys: [
      { name: "text", weight: 0.7 },
      { name: "docTitle", weight: 0.2 },
      { name: "docType", weight: 0.1 },
    ],
    threshold: 0.5,
    includeScore: true,
    minMatchCharLength: 2,
    ignoreLocation: true,
    distance: 200,
    useExtendedSearch: true,
  });

  const results = fuse.search(expandedQuery);
  console.log(`Found ${results.length} results`);

  return results.slice(0, k).map((r) => r.item);
}

// Expand query with common HR synonyms
function expandQuery(query) {
  const lower = query.toLowerCase();
  let expanded = query;

  // Add common HR synonyms
  const synonyms = {
    firefighter: "firefighter IAFF fire department",
    firefighters: "firefighters IAFF fire department",
    fire: "fire firefighter IAFF",
    overtime: "overtime OT premium pay compensatory",
    vacation: "vacation annual leave PTO time off",
    sick: "sick leave illness absence medical",
    "sick time": "sick leave illness absence medical",
    "sick leave": "sick leave illness absence medical accrual",
    holiday: "holiday observed day off celebration",
    holidays: "holidays observed days off celebration",
    personal: "personal leave days time",
    pay: "pay salary wage compensation",
    insurance: "insurance health medical dental vision benefits",
    retire: "retire retirement KPERS pension",
    schedule: "schedule shift hours work",
    union: "union AFSCME IAFF bargaining",
    bereavement: "bereavement death funeral family",
    military: "military service duty deployment",
    parental: "parental maternity paternity childbirth",
    hrg: "HR Guide HRG policy procedure",
    "hr guide": "HR Guide HRG policy procedure",
    guide: "HR Guide HRG policy",
    fmla: "FMLA family medical leave act policy 12 weeks unpaid",
    "family medical leave": "FMLA family medical leave act policy",
    "medical leave": "FMLA medical leave family",
    pto: "PTO leave vacation time off",
  };

  // Check if query contains any keywords and expand
  for (const [keyword, expansion] of Object.entries(synonyms)) {
    if (lower.includes(keyword)) {
      expanded = `${query} ${expansion}`;
      break; // Only expand once to avoid too much noise
    }
  }

  return expanded;
}

// ========================================
// Chat Functionality
// ========================================

function handleSendQuestion() {
  const input = document.getElementById("questionInput");
  const question = input.value.trim();

  if (!question) return;

  // Add user message
  addUserMessage(question);
  input.value = "";
  document.getElementById("sendBtn").disabled = true;

  // Check if documents are loaded
  if (state.chunks.length === 0) {
    addBotMessage(
      "⚠️ No documents are currently loaded. Please upload HR documents to get started."
    );
    return;
  }

  // Search for answer
  setTimeout(() => {
    const results = searchDocuments(question);
    generateAnswer(question, results);
  }, 300);
}

function addUserMessage(text) {
  const messagesContainer = document.getElementById("chatMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message user-message";
  messageDiv.innerHTML = `
        <div class="message-avatar">You</div>
        <div class="message-content">
            <p>${escapeHtml(text)}</p>
        </div>
    `;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addBotMessage(html) {
  const messagesContainer = document.getElementById("chatMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = "message bot-message";
  messageDiv.innerHTML = `
        <div class="message-avatar">HR</div>
        <div class="message-content">
            ${html}
        </div>
    `;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAnswer(question, results) {
  if (results.length === 0) {
    const notFoundHtml = `
            <div class="not-found-message">
                <strong>Not found in current HR documents.</strong>
                <p>Try another term or upload the relevant HRG/MOU/LOU/Contract.</p>
            </div>
        `;
    addBotMessage(notFoundHtml);
    return;
  }

  // Build answer from retrieved chunks
  let answer = "<p><strong>Based on your HR documents:</strong></p>";

  // Create answer with citations - show top 3 most relevant chunks
  answer += '<div style="margin-top: 12px;">';

  // Show top 3 results (most relevant based on search score)
  const topResults = results.slice(0, 3);

  topResults.forEach((chunk, idx) => {
    // Extract relevant portion that matches the query better
    // HR Guide content gets more space for complete policy explanations
    const isHRGuide = chunk.docType === "HRG";
    const snippet = getRelevantSnippet(chunk.text, question, isHRGuide);

    // Add document title if it's a different document
    if (idx === 0 || topResults[idx - 1].docId !== chunk.docId) {
      answer += `<p style="font-weight: 600; color: var(--color-primary); margin-top: ${
        idx > 0 ? "16px" : "0"
      };">${escapeHtml(chunk.docTitle)}</p>`;
    }

    answer += `<p style="margin-bottom: 12px;">${escapeHtml(snippet)}</p>`;
  });

  answer += "</div>";

  // Add citations - show unique documents
  answer += '<p style="margin-top: 16px;"><strong>Sources:</strong></p>';
  answer += "<div>";

  // Get unique documents
  const uniqueDocs = [...new Set(results.map((r) => r.docId))];
  uniqueDocs.forEach((docId) => {
    const chunk = results.find((r) => r.docId === docId);
    const citationText = `${chunk.docTitle}${
      chunk.page ? " • Page " + chunk.page : ""
    }`;
    answer += `<a class="citation-link" data-chunk-id="${
      chunk.id
    }">${escapeHtml(citationText)}</a>`;
  });

  answer += "</div>";

  addBotMessage(answer);

  // Attach citation click handlers
  setTimeout(() => {
    document.querySelectorAll(".citation-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const chunkId = e.target.dataset.chunkId;
        showCitation(chunkId, question);
      });
    });
  }, 100);
}

// Extract the most relevant snippet from text based on query
function getRelevantSnippet(text, query, isHRGuide = false) {
  // HR Guide policies get more space for complete explanations
  const maxLength = isHRGuide ? 2000 : 1200;

  // If text is short, return it all
  if (text.length <= maxLength) {
    return text;
  }

  // Extract key terms from query
  const queryTerms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 3); // Only meaningful words

  // Find the sentence that contains the most query terms
  const sentences = text.split(/\.\s+/);
  let bestSentence = sentences[0];
  let bestScore = 0;
  let bestIndex = 0;

  sentences.forEach((sentence, idx) => {
    const lower = sentence.toLowerCase();
    const score = queryTerms.filter((term) => lower.includes(term)).length;
    if (score > bestScore) {
      bestScore = score;
      bestSentence = sentence;
      bestIndex = idx;
    }
  });

  // HR Guide gets more context (up to 8 sentences for complete policies)
  const contextSize = isHRGuide ? 4 : 2;
  const start = Math.max(0, bestIndex - contextSize);
  const end = Math.min(sentences.length, bestIndex + contextSize + 1);
  const snippet = sentences.slice(start, end).join(". ");

  // Trim if still too long
  if (snippet.length > maxLength) {
    return snippet.substring(0, maxLength) + "...";
  }

  return snippet + (end < sentences.length ? "..." : ".");
}

// ========================================
// Citation Drawer
// ========================================

function showCitation(chunkId, query) {
  const chunk = state.chunks.find((c) => c.id === chunkId);
  if (!chunk) return;

  const drawer = document.getElementById("citationDrawer");
  const content = document.getElementById("drawerContent");

  // Highlight matching terms in text
  const highlightedText = highlightTerms(chunk.text, query);

  content.innerHTML = `
        <div class="source-detail">
            <div class="source-header">
                <div class="source-title">${escapeHtml(chunk.docTitle)}</div>
                <div class="source-meta"><strong>Type:</strong> ${
                  chunk.docType
                }</div>
                ${
                  chunk.department
                    ? `<div class="source-meta"><strong>Department:</strong> ${chunk.department}</div>`
                    : ""
                }
                ${
                  chunk.union
                    ? `<div class="source-meta"><strong>Union:</strong> ${chunk.union}</div>`
                    : ""
                }
                ${
                  chunk.page
                    ? `<div class="source-meta"><strong>Page:</strong> ${chunk.page}</div>`
                    : ""
                }
            </div>
            <div class="source-text">${highlightedText}</div>
        </div>
    `;

  drawer.classList.add("open");
}

function closeCitationDrawer() {
  document.getElementById("citationDrawer").classList.remove("open");
}

function highlightTerms(text, query) {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 3);
  let highlighted = escapeHtml(text);

  terms.forEach((term) => {
    const regex = new RegExp(`(${escapeRegex(term)})`, "gi");
    highlighted = highlighted.replace(
      regex,
      '<span class="highlight">$1</span>'
    );
  });

  return highlighted;
}

// ========================================
// Filters
// ========================================

function handleDocTypeFilter(e) {
  if (e.target.classList.contains("chip")) {
    // Remove active from all chips
    e.currentTarget.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.remove("active");
    });

    // Add active to clicked chip
    e.target.classList.add("active");

    state.filters.docType = e.target.dataset.value;
    applyFilters();
  }
}

function handleDepartmentFilter(e) {
  state.filters.department = e.target.value;
  applyFilters();
}

function handleUnionFilter(e) {
  state.filters.union = e.target.value;
  applyFilters();
}

function handleDocumentSearch(e) {
  state.filters.searchTerm = e.target.value.toLowerCase();
  applyFilters();
}

function clearFilters() {
  state.filters = {
    docType: "all",
    department: "all",
    union: "all",
    searchTerm: "",
  };

  // Reset UI
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.remove("active");
    if (chip.dataset.value === "all") {
      chip.classList.add("active");
    }
  });

  document.getElementById("departmentFilter").value = "all";
  document.getElementById("unionFilter").value = "all";
  document.getElementById("documentSearch").value = "";

  applyFilters();
}

function applyFilters() {
  // Filters are applied during search
  console.log("Filters applied:", state.filters);
}

function updateFilters() {
  // Update department dropdown
  const departments = [...new Set(state.documents.map((d) => d.department))];
  const deptSelect = document.getElementById("departmentFilter");
  deptSelect.innerHTML = '<option value="all">All Departments</option>';
  departments.forEach((dept) => {
    if (dept && dept !== "Unknown") {
      deptSelect.innerHTML += `<option value="${dept}">${dept}</option>`;
    }
  });

  // Update union dropdown
  const unions = [...new Set(state.documents.map((d) => d.union))];
  const unionSelect = document.getElementById("unionFilter");
  unionSelect.innerHTML = '<option value="all">All Unions</option>';
  unions.forEach((union) => {
    if (union && union !== "Unknown") {
      unionSelect.innerHTML += `<option value="${union}">${union}</option>`;
    }
  });
}

// ========================================
// Status Badge
// ========================================

function updateStatusBadge() {
  const badge = document.getElementById("statusBadge");
  const docCount = state.documents.length;
  const chunkCount = state.chunks.length;

  badge.innerHTML = `
        <span class="status-docs">${docCount} document${
    docCount !== 1 ? "s" : ""
  }</span>
        <span class="status-sections">${chunkCount} section${
    chunkCount !== 1 ? "s" : ""
  } indexed</span>
    `;
}

// ========================================
// Load Manifest (Preloaded Documents)
// ========================================

async function loadManifest() {
  try {
    const response = await fetch("data/manifest.json");
    const data = await response.json();

    if (data.documents) {
      state.documents.push(...data.documents);

      // Process documents with content field
      data.documents.forEach((doc) => {
        // If document has content field, chunk it
        if (doc.content && doc.content.trim()) {
          const chunkSize = 700;
          const text = doc.content;

          // Split by sentences/periods for better chunking
          const sentences = text
            .split(/\.\s+/)
            .filter((s) => s.trim().length > 0);
          let currentChunk = "";
          let chunkIndex = 0;

          for (const sentence of sentences) {
            const sentenceWithPeriod = sentence.trim() + ".";

            if (
              currentChunk.length + sentenceWithPeriod.length > chunkSize &&
              currentChunk.length > 0
            ) {
              // Save current chunk
              state.chunks.push({
                id: `${doc.id}_chunk_${chunkIndex++}`,
                docId: doc.id,
                docTitle: doc.title,
                docType: doc.docType,
                department: doc.department,
                union: doc.union,
                text: currentChunk.trim(),
                page: null,
              });
              currentChunk = sentenceWithPeriod;
            } else {
              currentChunk += (currentChunk ? " " : "") + sentenceWithPeriod;
            }
          }

          // Save last chunk
          if (currentChunk.trim().length > 10) {
            state.chunks.push({
              id: `${doc.id}_chunk_${chunkIndex}`,
              docId: doc.id,
              docTitle: doc.title,
              docType: doc.docType,
              department: doc.department,
              union: doc.union,
              text: currentChunk.trim(),
              page: null,
            });
          }

          console.log(`Chunked ${doc.title}: ${chunkIndex + 1} chunks created`);
        }

        // Also process articles if present
        if (doc.articles) {
          doc.articles.forEach((article) => {
            state.chunks.push({
              id: `${doc.id}_article_${article.number}`,
              docId: doc.id,
              docTitle: doc.title,
              docType: doc.docType,
              department: doc.department,
              union: doc.union,
              text: `Article ${article.number}: ${article.title}. For details, see ${doc.title} pages ${article.pages}.`,
              page: article.pages,
              article: article.number,
            });
          });
        }
      });
    }

    if (data.faqs) {
      state.faqs = data.faqs;
      // Add FAQs to chunks for search
      data.faqs.forEach((faq, idx) => {
        state.chunks.push({
          id: `faq_${idx}`,
          docId: "faqs",
          docTitle: "Frequently Asked Questions",
          docType: "FAQ",
          department: "All",
          union: "All",
          text: `Q: ${faq.q}\nA: ${faq.a}`,
          page: null,
        });
      });
    }

    if (data.helpfulLinks) {
      state.helpfulLinks = data.helpfulLinks;
      renderHelpfulLinks();
    }

    updateStatusBadge();
    updateFilters();
    initializeFuse();

    console.log("Manifest loaded successfully");
    console.log(
      `Documents: ${state.documents.length}, Chunks: ${state.chunks.length}`
    );
  } catch (error) {
    console.log("No manifest found or error loading:", error);
  }
}

function renderHelpfulLinks() {
  const container = document.getElementById("helpfulLinksList");
  container.innerHTML = state.helpfulLinks
    .map(
      (link) =>
        `<a href="${link.url}" target="_blank">${escapeHtml(link.label)}</a>`
    )
    .join("");
}

// ========================================
// Admin Functions
// ========================================

function openMetadataModal() {
  const modal = document.getElementById("metadataModal");
  const body = document.getElementById("metadataModalBody");

  if (state.documents.length === 0) {
    body.innerHTML = "<p>No documents available. Upload documents first.</p>";
  } else {
    let html =
      '<p style="margin-bottom: 16px;">Select a document to view/edit metadata:</p>';
    html += '<select id="metadataDocSelect" class="filter-select">';
    state.documents.forEach((doc) => {
      html += `<option value="${doc.id}">${escapeHtml(doc.title)}</option>`;
    });
    html += "</select>";
    html +=
      '<div id="metadataDetails" style="margin-top: 20px; padding: 16px; background: var(--color-gray-50); border-radius: 8px;"></div>';

    body.innerHTML = html;

    document
      .getElementById("metadataDocSelect")
      .addEventListener("change", (e) => {
        showMetadataDetails(e.target.value);
      });

    // Show first document details
    if (state.documents.length > 0) {
      showMetadataDetails(state.documents[0].id);
    }
  }

  modal.classList.add("open");
}

function showMetadataDetails(docId) {
  const doc = state.documents.find((d) => d.id === docId);
  if (!doc) return;

  const details = document.getElementById("metadataDetails");
  details.innerHTML = `
        <p><strong>Title:</strong> ${escapeHtml(doc.title)}</p>
        <p><strong>Type:</strong> ${doc.docType}</p>
        <p><strong>Department:</strong> ${doc.department || "N/A"}</p>
        <p><strong>Union:</strong> ${doc.union || "N/A"}</p>
        <p><strong>Effective Date:</strong> ${doc.effectiveDate || "N/A"}</p>
        <p><strong>Expiration Date:</strong> ${doc.expirationDate || "N/A"}</p>
        <p style="margin-top: 12px; font-size: 13px; color: var(--color-gray-600);">
            <em>Note: Metadata editing is view-only in this version. Use Export Manifest to save changes.</em>
        </p>
    `;
}

function closeMetadataModal() {
  document.getElementById("metadataModal").classList.remove("open");
}

function exportManifest() {
  const manifest = {
    documents: state.documents,
    faqs: state.faqs,
    helpfulLinks: state.helpfulLinks,
    exportedAt: new Date().toISOString(),
  };

  const blob = new Blob([JSON.stringify(manifest, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `hr_manifest_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);

  addBotMessage("✅ Manifest exported successfully!");
}

function openTestSearchModal() {
  const modal = document.getElementById("testSearchModal");
  modal.classList.add("open");
}

function closeTestSearchModal() {
  document.getElementById("testSearchModal").classList.remove("open");
}

function runTestSearch() {
  const query = document.getElementById("testSearchInput").value.trim();
  if (!query) return;

  const results = searchDocuments(query, 5);
  const resultsDiv = document.getElementById("testSearchResults");

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }

  let html = `<p style="margin-bottom: 12px;"><strong>Top ${results.length} results:</strong></p>`;

  results.forEach((chunk, idx) => {
    const snippet = chunk.text.substring(0, 150) + "...";
    html += `
            <div class="test-result-item">
                <div class="test-result-score">Result ${idx + 1}</div>
                <div style="font-size: 12px; color: var(--color-gray-600); margin-bottom: 6px;">
                    ${escapeHtml(chunk.docTitle)} • ${chunk.docType}
                </div>
                <div style="font-size: 13px;">${escapeHtml(snippet)}</div>
            </div>
        `;
  });

  resultsDiv.innerHTML = html;
}

// ========================================
// Utility Functions
// ========================================

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ========================================
// FAQ Suggestions
// ========================================

function showFAQSuggestions() {
  if (state.faqs.length === 0) return;

  const suggestionsDiv = document.getElementById("chatSuggestions");
  const suggestions = state.faqs.slice(0, 3);

  suggestionsDiv.innerHTML = suggestions
    .map(
      (faq) =>
        `<button class="suggestion-chip" data-question="${escapeHtml(
          faq.q
        )}">${escapeHtml(faq.q)}</button>`
    )
    .join("");

  suggestionsDiv.querySelectorAll(".suggestion-chip").forEach((chip) => {
    chip.addEventListener("click", (e) => {
      document.getElementById("questionInput").value =
        e.target.dataset.question;
      document.getElementById("sendBtn").disabled = false;
    });
  });
}

// Show suggestions after manifest loads
setTimeout(() => {
  if (state.faqs.length > 0) {
    showFAQSuggestions();
  }
}, 1000);
