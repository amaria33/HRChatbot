# ✅ FIXED: Personal Leave Questions

## 🐛 The Problem

**You asked:** "How many personal days do firefighters get?"  
**Chatbot returned:** Holiday pay information (WRONG!)

---

## 🔍 Root Cause

The IAFF personal leave information **existed in the full document** but was **missing from the manifest.json** content field, so the search couldn't find it.

**Also fixed:**

- Added "personal" to synonym expansion
- Enhanced AFSCME personal leave details
- Added more leave-related synonyms (bereavement, military, parental)

---

## ✅ What Was Fixed

### 1. Added Personal Leave to IAFF Content

**Before:** No personal leave info in manifest  
**After:**

```
"Firefighter personal leave: IAFF members receive 48 hours (2 shifts) personal
leave per year. May be taken in 8-hour or 24-hour increments. Does not carry over."
```

### 2. Enhanced AFSCME Personal Leave

**Before:** "AFSCME personal leave: 24 hours per year."  
**After:**

```
"AFSCME personal leave: AFSCME employees receive 3 personal days (24 hours) per year.
Personal leave is use-it-or-lose-it within calendar year but may be taken in 1-hour
increments."
```

### 3. Expanded Query Synonyms

Added to `script.js`:

```javascript
personal: "personal leave days time",
holiday: "holiday observed day off celebration",
holidays: "holidays observed days off celebration",
bereavement: "bereavement death funeral family",
military: "military service duty deployment",
parental: "parental maternity paternity childbirth",
```

---

## 🧪 How to Test

### Step 1: Refresh Browser

**Hard refresh:**

```
Cmd + Shift + R (Mac)
Ctrl + Shift + R (Windows/Linux)
```

### Step 2: Ask These Questions

**Firefighter Personal Leave:**

```
"How many personal days do firefighters get?"
"What is the personal leave for IAFF?"
"Do firefighters get personal time off?"
```

**Expected Answer:**

```
MOU — IAFF Local 64 (2024-2027)
"IAFF members receive 48 hours (2 shifts) personal leave per year.
May be taken in 8-hour or 24-hour increments. Does not carry over."
```

**AFSCME Personal Leave:**

```
"How many personal days do AFSCME employees get?"
"What is personal leave for public works?"
```

**Expected Answer:**

```
MOU — AFSCME Local 1566 (2025-2027)
"AFSCME employees receive 3 personal days (24 hours) per year.
Personal leave is use-it-or-lose-it within calendar year but may
be taken in 1-hour increments."
```

**Holiday vs Personal (Make Sure They're Different):**

```
"What holidays do firefighters get?"  → Should show 11 holidays, 88 hours
"What personal leave do firefighters get?" → Should show 48 hours (2 shifts)
```

---

## 🎯 Why This Happened

### The Disconnect

1. **Full documents** (`sample_documents/*.txt`) have ALL the details
2. **Manifest summaries** (`data/manifest.json`) only had SOME details
3. Search was only finding what was in the manifest summary

### Why We Use Manifest Summaries

- ✅ Fast loading without uploading files
- ✅ Quick testing and demos
- ⚠️ BUT must keep them comprehensive!

---

## 📊 Coverage Now

| Leave Type      | IAFF (Firefighters) | AFSCME (Public Works) |
| --------------- | ------------------- | --------------------- |
| **Vacation**    | ✅ Detailed         | ✅ Detailed           |
| **Sick**        | ✅ Detailed         | ✅ Detailed           |
| **Personal**    | ✅ **NOW FIXED**    | ✅ **ENHANCED**       |
| **Holiday**     | ✅ Detailed         | ✅ Detailed           |
| **Bereavement** | ✅ **NEW**          | ✅ In full doc        |
| **Military**    | ✅ In full doc      | ✅ In full doc        |
| **Jury Duty**   | ✅ In full doc      | ✅ In full doc        |

---

## 💡 Pro Tip: Upload Full Documents

For the **most accurate answers**, upload the full documents:

1. Click **"📂 Upload Documents"** in the sidebar
2. Upload:
   - `sample_documents/iaff-mou-2025.txt` (33 KB)
   - `sample_documents/afscme-mou-2025.txt` (32 KB)
3. This loads **ALL details** from every article

**Benefits:**

- More comprehensive answers
- Includes every policy section
- Better context for complex questions

---

## 🔧 What Changed in Code

### `script.js` - Synonym Expansion

```javascript
// Line ~425
const synonyms = {
  // ... existing ...
  personal: "personal leave days time", // NEW
  bereavement: "bereavement death funeral family", // NEW
  military: "military service duty deployment", // NEW
  parental: "parental maternity paternity childbirth", // NEW
};
```

### `manifest.json` - IAFF Content

```json
"content": "... Firefighter personal leave: IAFF members receive 48 hours
(2 shifts) personal leave per year. May be taken in 8-hour or 24-hour
increments. Does not carry over. Firefighter holiday pay: 88 hours
credited annually to leave bank for 11 observed holidays ..."
```

---

## ✅ Verification Checklist

- [ ] Hard refresh browser (Cmd+Shift+R)
- [ ] Ask "How many personal days do firefighters get?"
- [ ] Verify answer shows **48 hours (2 shifts)**, NOT holiday pay
- [ ] Ask "What holidays do firefighters get?"
- [ ] Verify answer shows **11 holidays, 88 hours**, NOT personal leave
- [ ] Test AFSCME: "How many personal days do AFSCME employees get?"
- [ ] Verify answer shows **3 days (24 hours)**

---

## 🎯 Quick Test

**Right Now:**

1. Open the chatbot: `http://localhost:8000`
2. Type: `"How many personal days do firefighters get?"`
3. You should see: **48 hours (2 shifts) personal leave**
4. NOT: Holiday pay information

**If you still see the wrong answer:**

- Try hard refresh: `Cmd + Shift + R`
- Check browser console (F12) for loading errors
- Verify `manifest.json` and `script.js` were saved

---

## 📞 Support

If personal leave questions still return holiday information:

1. **Check Console (F12):**

   - Should see: `"Fuse.js initialized with X chunks"`
   - Should see: `"Manifest loaded successfully"`

2. **Verify Search:**

   - Open console
   - Type: `state.chunks.filter(c => c.text.includes('personal leave'))`
   - Should return chunks with personal leave content

3. **Common Issues:**
   - Cached old version → Hard refresh
   - Filters active → Click "Clear Filters"
   - Document not loaded → Check "Index Status" badge

---

**Last Updated:** November 6, 2025  
**Fixed By:** Personal Leave Content Addition + Synonym Expansion
