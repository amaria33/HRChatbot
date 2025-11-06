# HR Knowledge Chatbot

An interactive HR Knowledge Base chatbot for the Unified Government of Wyandotte County. This client-side application helps HR staff quickly find information from HR documents including Guides (HRGs), Memorandums of Understanding (MOUs/LOUs), Collective Bargaining Agreements (CBAs), and Policies.

## Features

### 🔍 Document Upload & Processing
- **Drag & drop** or browse to upload PDF, DOCX, and TXT files
- **Automatic text extraction** using pdf.js and mammoth.js
- **Intelligent chunking** (~700 characters) for optimal search
- **Real-time indexing** with status badge showing documents and sections indexed

### 💬 Smart Q&A System
- **Fuzzy search** powered by Fuse.js for accurate retrieval
- **Strict mode** - answers come only from uploaded documents
- **Top-k retrieval** (k=8) for comprehensive responses
- **Citation support** with document title, article, and page numbers
- **"Not found" handling** with helpful suggestions

### 🎯 Advanced Filtering
- Filter by **Document Type** (HRG, MOU, LOU, CBA, Policy)
- Filter by **Department**
- Filter by **Union**
- **Instant search** for document titles and article numbers
- One-click **clear all filters**

### 📚 Citation Viewer
- Click any citation to open the **source drawer**
- View full context with **highlighted search terms**
- See complete metadata (document type, department, union, page)

### 🛠️ Admin Tools
- **Edit Metadata** - view and manage document metadata
- **Export Manifest** - download current document index as JSON
- **Test Search** - preview retrieval quality with test queries

### 🎨 Professional Design
- **Unified Government of Wyandotte County** brand colors
- **Three-column layout** (sidebar, chat, citation drawer)
- **Fully responsive** design
- **Accessibility-focused** with strong contrast and clear typography
- **Smooth animations** and transitions

## Getting Started

### Installation

No installation required! This is a pure client-side application.

1. Clone or download this repository
2. Open `index.html` in a modern web browser

That's it! The application will load with sample data from `data/manifest.json`.

### Browser Requirements

- Modern browser with ES6+ support (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- No special permissions needed (runs entirely client-side)

## Usage

### Uploading Documents

1. **Drag and drop** files onto the upload area in the left sidebar
2. Or **click the upload area** to browse for files
3. Supported formats: PDF, DOCX, TXT
4. Progress indicator shows processing status
5. Status badge updates with document and section counts

### Asking Questions

1. Type your question in the input box at the bottom of the chat
2. Press **Enter** or click the **Send button**
3. The system retrieves relevant information from indexed documents
4. Answers include citations you can click for more details
5. If no match is found, you'll receive a helpful message

### Using Filters

- **Document Type chips** - Click to filter by HRG, MOU, LOU, CBA, or Policy
- **Department dropdown** - Select specific department
- **Union dropdown** - Select specific union
- **Document search** - Type to search document titles or article numbers
- **Clear Filters** - Reset all filters at once

### Viewing Citations

1. Click any **yellow citation link** in a bot response
2. Right drawer opens showing:
   - Full document title and metadata
   - Complete source text
   - Highlighted matching terms
3. Click the **X button** to close the drawer

### Admin Features

#### Edit Metadata
- View metadata for all uploaded documents
- See document type, department, union, effective/expiration dates
- (Full editing coming in future version)

#### Export Manifest
- Downloads a JSON file with all current documents and metadata
- Can be used to backup or share document index
- Includes upload timestamp

#### Test Search
- Enter test queries to preview search quality
- See top 5 results with relevance scores
- Useful for validating document indexing

## File Structure

```
HR Chatbox/
├── index.html          # Main HTML structure
├── style.css           # Unified Government brand styles
├── script.js           # Application logic and functionality
├── data/
│   └── manifest.json   # Preloaded documents and FAQs
└── README.md           # This file
```

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript (ES6+)** - Client-side application logic
- **pdf.js** (v3.11.174) - PDF text extraction
- **mammoth.js** (v1.6.0) - DOCX text extraction
- **Fuse.js** (v6.6.2) - Fuzzy search and retrieval

All libraries loaded via CDN - no build process required!

## Brand Colors

```css
--color-primary: #165299   /* Unified Government Blue */
--color-accent: #FFD200    /* Unified Government Gold */
--color-dark: #000000      /* Black */
--color-bg: #FFFFFF        /* White */
```

## Customization

### Adding Preloaded Documents

Edit `data/manifest.json` to add documents that load automatically:

```json
{
  "documents": [
    {
      "id": "unique_doc_id",
      "title": "Document Title",
      "docType": "HRG",
      "department": "Department Name",
      "union": "Union Name",
      "effectiveDate": "YYYY-MM-DD",
      "expirationDate": "YYYY-MM-DD",
      "articles": [
        { "number": "1", "title": "Article Title", "pages": "1-5" }
      ],
      "file": "filename.pdf",
      "link": "https://example.org/file.pdf"
    }
  ]
}
```

### Adding FAQs

Include common questions in the manifest:

```json
{
  "faqs": [
    {
      "q": "Question text?",
      "a": "Answer text.",
      "refs": [{ "docId": "doc_id", "article": "1" }]
    }
  ]
}
```

### Adding Helpful Links

Include external resources:

```json
{
  "helpfulLinks": [
    { "label": "Link Text", "url": "https://example.org" }
  ]
}
```

## Browser Compatibility

✅ **Fully Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

⚠️ **Limited Support:**
- IE 11 and below - not supported (requires modern browser)

## Privacy & Security

- **100% client-side** - no data sent to external servers
- **No tracking** or analytics
- **No API keys** or credentials required
- **Local processing** - all document parsing happens in your browser
- **No storage** - data persists only during session (unless you export)

## Performance Notes

- **Optimal chunk size**: 700 characters (adjustable in `script.js`)
- **Top-k results**: 8 (adjustable in search function)
- **Search threshold**: 0.4 (Fuse.js fuzzy matching)
- **Large PDFs**: May take 10-30 seconds to process

## Troubleshooting

### Documents won't upload
- Check file format (PDF, DOCX, or TXT only)
- Ensure file isn't corrupted
- Try a smaller file first to test

### Search returns no results
- Verify documents are indexed (check status badge)
- Try broader search terms
- Clear filters and try again
- Use "Test Search" to debug

### Citations not showing
- Ensure chunks contain page numbers
- Check browser console for errors
- Verify manifest.json format

### Slow performance
- Reduce number of indexed documents
- Clear browser cache
- Close other browser tabs
- Use smaller/fewer files

## Future Enhancements

- [ ] Full metadata editing UI
- [ ] Document version tracking
- [ ] Export search results to PDF/Word
- [ ] Advanced search operators (AND, OR, NOT)
- [ ] Document comparison feature
- [ ] Mobile app version
- [ ] Integration with document management systems

## Credits

**Developed for:** Unified Government of Wyandotte County  
**Purpose:** Internal HR staff knowledge management  
**License:** Internal use only

## Support

For questions or issues, contact your HR IT administrator.

---

**Version:** 1.0.0  
**Last Updated:** November 2025

