# 📑 Project File Index

Quick reference guide to all files in the HR Knowledge Chatbot project.

---

## 🎯 START HERE

| File | Purpose | When to Use |
|------|---------|-------------|
| **index.html** | Open this to run the app | **Start here!** Double-click to launch |
| **QUICKSTART.md** | 5-minute getting started guide | First time using the app |
| **README.md** | Complete documentation | Need detailed information |
| **PROJECT_SUMMARY.md** | Technical project overview | Want to understand what was built |

---

## 🏗️ Core Application Files

### index.html
**Purpose**: Main application structure  
**What it contains**:
- Complete HTML layout
- Sidebar, chat window, citation drawer
- Upload area, filters, admin panel
- Modal dialogs
- CDN links for libraries

**Edit this to**: Change layout, add new UI elements, modify structure

---

### style.css
**Purpose**: All styles and visual design  
**What it contains**:
- UG Wyandotte County brand colors
- Three-column responsive layout
- Component styles (buttons, chips, cards)
- Animations and transitions
- Media queries for mobile

**Edit this to**: Change colors, fonts, spacing, responsive breakpoints

---

### script.js
**Purpose**: All application logic  
**What it contains**:
- File upload and text extraction (PDF, DOCX, TXT)
- Document chunking (~700 chars)
- Fuse.js search initialization
- Question answering logic
- Citation generation
- Filter management
- Admin tools functionality

**Edit this to**: Change search settings, chunk size, add features, modify behavior

---

## 📊 Data & Configuration

### data/manifest.json
**Purpose**: Preloaded documents and content  
**What it contains**:
- 3 sample document definitions
- 2 FAQ entries
- 2 helpful links
- Document metadata (type, dept, union, dates)

**Edit this to**: Add your actual documents, update FAQs, change links

---

## 📄 Sample Documents (for Testing)

### sample_documents/sample_hrg_benefits.txt
**Type**: HR Guide (HRG)  
**Size**: 7.8 KB  
**Topics**: 
- Vacation, sick leave, personal leave
- 11 observed holidays
- Health insurance options
- Retirement (KPERS, 457b)
- FMLA and other leave types

**Use for**: Testing benefits-related questions

---

### sample_documents/sample_mou_remote_work.txt
**Type**: Memorandum of Understanding (MOU)  
**Size**: 11.2 KB  
**Topics**:
- Remote work eligibility
- Schedule options (2-day, 3-day, full-time)
- Equipment and workspace requirements
- Performance and security
- 10 complete MOU articles

**Use for**: Testing remote work policy questions

---

### sample_documents/sample_cba_overtime.txt
**Type**: Collective Bargaining Agreement (CBA)  
**Size**: 9.3 KB  
**Topics**:
- Overtime calculations (1.5x, 2.0x rates)
- Compensatory time rules
- Call-back pay (3-hour minimum)
- Standby/on-call pay
- Shift differentials
- Articles 12, 18, 22

**Use for**: Testing CBA and compensation questions

---

## 📚 Documentation Files

### README.md
**Size**: 2,900+ words  
**Sections**:
1. Features overview
2. Getting started
3. Usage instructions
4. File structure
5. Technology stack
6. Customization guide
7. Browser compatibility
8. Troubleshooting
9. Future enhancements

**Read this for**: Comprehensive project documentation

---

### QUICKSTART.md
**Size**: ~1,000 words  
**Sections**:
1. Open the application
2. Upload sample documents
3. Ask your first question
4. Explore citations
5. Try filters
6. Tips for best results
7. Admin features
8. Troubleshooting

**Read this for**: Fast onboarding (5 minutes)

---

### PROJECT_SUMMARY.md
**Size**: 4,500+ words  
**Sections**:
1. Files created
2. Features implemented (detailed checklist)
3. Design specifications
4. Technology stack
5. Sample data overview
6. Code quality notes
7. Best practices
8. Testing recommendations
9. Requirements verification

**Read this for**: Technical overview and development details

---

### INDEX.md
**Size**: This file  
**Purpose**: Quick reference to all project files

**Read this for**: Navigate the project structure

---

## 🔧 Configuration Files

### .gitignore
**Purpose**: Git ignore patterns  
**What it excludes**:
- OS files (.DS_Store, Thumbs.db)
- Editor files (.vscode, .idea)
- Logs and temporary files
- Backup files

**Edit this to**: Add more ignore patterns as needed

---

## 📁 Directory Structure

```
HR Chatbox/
│
├── 🌐 Core Application
│   ├── index.html          ← Open this to run app
│   ├── style.css           ← All styles
│   └── script.js           ← All logic
│
├── 📊 Data
│   └── data/
│       └── manifest.json   ← Preloaded docs
│
├── 📄 Samples
│   └── sample_documents/
│       ├── sample_hrg_benefits.txt
│       ├── sample_mou_remote_work.txt
│       └── sample_cba_overtime.txt
│
├── 📚 Documentation
│   ├── QUICKSTART.md       ← Start here (beginners)
│   ├── README.md           ← Full documentation
│   ├── PROJECT_SUMMARY.md  ← Technical overview
│   └── INDEX.md            ← This file
│
└── 🔧 Config
    └── .gitignore          ← Git ignore rules
```

---

## 🚀 Quick Actions

### I want to...

**...use the app right now**
→ Open `index.html` in your browser

**...learn how to use it (5 min)**
→ Read `QUICKSTART.md`

**...understand all features**
→ Read `README.md`

**...test with sample documents**
→ Upload files from `sample_documents/` folder

**...add my own documents**
→ Edit `data/manifest.json` OR just upload via the UI

**...change the colors**
→ Edit CSS variables at top of `style.css`

**...change search settings**
→ Edit `initializeFuse()` function in `script.js`

**...understand what was built**
→ Read `PROJECT_SUMMARY.md`

**...deploy to production**
→ Upload all files to any web server (no build needed!)

---

## 🎨 Customization Quick Reference

### Change Brand Colors
**File**: `style.css` (lines 10-14)
```css
--color-primary: #165299;   /* Change this */
--color-accent: #FFD200;    /* Change this */
```

### Change Chunk Size
**File**: `script.js` (line ~174)
```javascript
const chunkSize = 700;  // Change this number
```

### Change Search Results Count
**File**: `script.js` (line ~232)
```javascript
function searchDocuments(query, k = 8)  // Change k value
```

### Change Search Sensitivity
**File**: `script.js` (line ~238)
```javascript
threshold: 0.4,  // Lower = stricter, Higher = more lenient
```

### Add Preloaded Documents
**File**: `data/manifest.json`
Add objects to the `documents` array

### Add FAQs
**File**: `data/manifest.json`
Add objects to the `faqs` array

### Add Helpful Links
**File**: `data/manifest.json`
Add objects to the `helpfulLinks` array

---

## 📦 What's Included

✅ **11 files total**:
- 3 core application files (HTML, CSS, JS)
- 1 data configuration file (JSON)
- 3 sample documents (TXT)
- 4 documentation files (MD)

✅ **Zero dependencies**:
- No npm packages to install
- No build process
- No server required
- Libraries loaded from CDN

✅ **Production ready**:
- Clean, commented code
- Comprehensive docs
- Sample data
- Professional design
- Fully functional

---

## 🎯 Usage Flow

```
1. Open index.html
   ↓
2. App loads manifest.json (preloaded docs + FAQs)
   ↓
3. Upload your documents (or use samples)
   ↓
4. Documents are parsed → chunked → indexed
   ↓
5. Status badge updates
   ↓
6. Ask questions in chat input
   ↓
7. Fuse.js searches chunks
   ↓
8. Top 8 results retrieved
   ↓
9. Answer generated with citations
   ↓
10. Click citations to view sources
    ↓
11. Drawer opens with full context
```

---

## 💡 Pro Tips

1. **Best performance**: Upload TXT files (fastest to process)
2. **Best formatting**: Use PDF for page number accuracy
3. **Best results**: Use specific, detailed questions
4. **Best experience**: Use filters to narrow results
5. **Best practice**: Export manifest regularly for backup

---

## 🆘 Need Help?

| Problem | Solution File |
|---------|--------------|
| Don't know how to start | → Read `QUICKSTART.md` |
| Need to understand a feature | → Read `README.md` |
| Want to customize something | → This file (INDEX.md) |
| Wondering what was built | → Read `PROJECT_SUMMARY.md` |
| Want sample questions to try | → Check sample documents |
| Need to add your documents | → Edit `data/manifest.json` |

---

## 📞 Support Resources

Within this project:
- **QUICKSTART.md** - Basic usage
- **README.md** - Detailed docs
- **PROJECT_SUMMARY.md** - Technical details
- **Code comments** - Implementation details

---

**Happy chatting! 🎉**

*This HR Knowledge Chatbot was built with 10 years of frontend expertise specifically for the Unified Government of Wyandotte County.*

