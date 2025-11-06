# Quick Start Guide

Get up and running with the HR Knowledge Chatbot in 5 minutes!

## Step 1: Open the Application

Simply open `index.html` in your web browser:
- **Double-click** the file, or
- **Right-click** → Open with → Your preferred browser
- **Or drag** the file into an open browser window

✅ No installation, no setup, no configuration needed!

## Step 2: Upload Sample Documents

Try the system with the included sample documents:

1. Click the **upload area** in the left sidebar (or drag files)
2. Navigate to the `sample_documents/` folder
3. Upload all three files:
   - `sample_hrg_benefits.txt`
   - `sample_mou_remote_work.txt`
   - `sample_cba_overtime.txt`

⏱️ Processing takes 5-10 seconds per file.

You'll see the **status badge** update showing documents and sections indexed!

## Step 3: Ask Your First Question

Try these sample questions:

**About Benefits:**
- "How much vacation time do employees get?"
- "What holidays are observed?"
- "What health insurance options are available?"
- "How does sick leave payout work upon retirement?"

**About Remote Work:**
- "What are the eligibility requirements for remote work?"
- "How many days per week can I work remotely?"
- "What equipment does the county provide for remote workers?"
- "What are the security requirements for working from home?"

**About Overtime:**
- "How is overtime calculated?"
- "What is call-back pay?"
- "Can I take comp time instead of overtime pay?"
- "How is overtime distributed among employees?"

## Step 4: Explore Citations

When you get an answer:
1. Notice the **yellow citation links** at the bottom
2. **Click any citation** to see the full source text
3. The **right drawer** opens with highlighted matching terms
4. **Close the drawer** using the X button

## Step 5: Try Filters

Experiment with filtering:
1. Click **document type chips** (HRG, MOU, CBA)
2. Use the **document search** box to find specific topics
3. Ask the same question with different filters active
4. Click **Clear Filters** to reset

## Tips for Best Results

### ✅ Good Questions:
- "What are the vacation accrual rates?"
- "How do I request remote work?"
- "When am I eligible for overtime?"
- "What is the sick leave policy?"

### ❌ Less Effective:
- Single words like "vacation" or "overtime"
- Questions outside document scope
- Very broad questions like "Tell me everything"

### 🎯 Pro Tips:
- Use specific terms from your documents
- Include context (e.g., "for AFSCME employees")
- Try different phrasings if first attempt doesn't work
- Use filters to narrow results to specific document types

## Admin Features

### Test Search
1. Click **"Test Search"** in the admin section
2. Enter a test query
3. See top 5 results with relevance scores
4. Use this to validate your document indexing

### Export Manifest
1. Click **"Export Manifest"**
2. Downloads a JSON file with all current documents
3. Use for backup or sharing your document index

### Edit Metadata
1. Click **"Edit Metadata"**
2. View document information
3. Check document types, departments, dates, etc.

## Your Own Documents

### Supported Formats:
- ✅ **PDF** - Fully supported with page numbers
- ✅ **DOCX** - Microsoft Word documents
- ✅ **TXT** - Plain text files

### Best Practices:
- **Clean formatting** improves extraction quality
- **Structured documents** (with headers, sections) work best
- **File names** should be descriptive (auto-detected doc type)
- **Reasonable size** - under 10MB recommended per file

### Document Type Detection:
The system auto-detects document types from filenames:
- Files with "HRG" or "guide" → HRG
- Files with "MOU" → MOU
- Files with "LOU" → LOU
- Files with "CBA" or "contract" → CBA
- Files with "policy" → Policy

## Troubleshooting

**No results for my question?**
- ✓ Check documents are uploaded (status badge shows count)
- ✓ Try broader search terms
- ✓ Clear any active filters
- ✓ Use "Test Search" to verify indexing

**Upload not working?**
- ✓ Check file format (PDF, DOCX, TXT only)
- ✓ Try a smaller file first
- ✓ Check browser console for errors (F12)

**Slow performance?**
- ✓ Large PDFs take longer to process (be patient!)
- ✓ Close other browser tabs
- ✓ Refresh the page if it becomes unresponsive

## What's Next?

### For Daily Use:
1. Upload your actual HR documents
2. Create bookmarks for common queries
3. Share the link with your HR team
4. Export manifest periodically for backup

### For Administrators:
1. Customize `data/manifest.json` with your documents
2. Add your organization's FAQs
3. Update helpful links to your resources
4. Consider hosting on internal server

## Need Help?

- 📖 Read the full **README.md** for detailed documentation
- 💡 Check the **sample documents** for formatting examples
- 🔧 Use **Test Search** to debug retrieval issues
- 📞 Contact your IT/HR administrator for technical support

---

**You're all set!** Start uploading your HR documents and getting instant answers. 🎉

