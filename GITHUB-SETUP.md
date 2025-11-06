# 🐙 Push HR Chatbot to GitHub

## Quick Steps

```bash
# 1. Initialize Git repository
cd "/Users/ashleymaria/AI Projects/HR Chatbox"
git init

# 2. Add all files
git add .

# 3. Create initial commit
git commit -m "Initial commit: HR Knowledge Chatbot"

# 4. Create GitHub repository (via web browser)
# Go to: https://github.com/new

# 5. Connect to GitHub and push
git remote add origin https://github.com/YOUR-USERNAME/hr-chatbot.git
git branch -M main
git push -u origin main
```

---

## Detailed Instructions

### Step 1: Initialize Git Repository

Open Terminal and navigate to your project:

```bash
cd "/Users/ashleymaria/AI Projects/HR Chatbox"
```

Initialize Git:

```bash
git init
```

You should see: `Initialized empty Git repository in ...`

---

### Step 2: Create .gitignore File

Before adding files, create a `.gitignore` to exclude unnecessary files:

```bash
cat > .gitignore << 'EOF'
# macOS
.DS_Store
.AppleDouble
.LSOverride

# Thumbnails
._*

# Files that might appear in the root
.DocumentRevisions-V100
.fseventsd
.Spotlight-V100
.TemporaryItems
.Trashes
.VolumeIcon.icns
.com.apple.timemachine.donotpresent

# Editor files
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
*.log

# Optional: Exclude sensitive documents (if any)
# sample_documents/*.pdf
# sample_documents/*.docx

# Optional: Local server files
node_modules/
package-lock.json

# Backup files
*.backup
*.bak
EOF
```

---

### Step 3: Review Files to Commit

Check what will be included:

```bash
git status
```

You should see:
```
Untracked files:
  index.html
  style.css
  script.js
  data/manifest.json
  sample_documents/
  HOW-TO-RUN.md
  DEPLOYMENT-GUIDE.md
  (and other .md files)
```

---

### Step 4: Add Files to Git

Add all files:

```bash
git add .
```

Verify what's staged:

```bash
git status
```

---

### Step 5: Create Initial Commit

```bash
git commit -m "Initial commit: HR Knowledge Chatbot with search functionality"
```

---

### Step 6: Create GitHub Repository

#### Option A: Via GitHub Website (Easier)

1. **Go to GitHub:** https://github.com
2. **Sign in** (or create account if needed)
3. **Click "New"** (green button) or go to https://github.com/new
4. **Repository name:** `hr-chatbot` or `hr-knowledge-chatbot`
5. **Description:** "Interactive HR Knowledge Chatbot for searching policies, MOUs, and HR documents"
6. **Visibility:** 
   - **Private** (RECOMMENDED) - Only you and invited collaborators can see
   - **Public** - Anyone can see (not recommended for HR content)
7. **DO NOT** check "Initialize with README" (you already have files)
8. **Click "Create repository"**

#### Option B: Via GitHub CLI (Advanced)

```bash
# Install GitHub CLI (if not installed)
brew install gh

# Authenticate
gh auth login

# Create repository
gh repo create hr-chatbot --private --source=. --remote=origin --push
```

---

### Step 7: Connect to GitHub Repository

GitHub will show you commands. Use these:

```bash
# Add remote (replace YOUR-USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/hr-chatbot.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/ashleymaria/hr-chatbot.git
git branch -M main
git push -u origin main
```

**Enter GitHub credentials when prompted.**

---

### Step 8: Verify Upload

1. Go to: `https://github.com/YOUR-USERNAME/hr-chatbot`
2. You should see all your files
3. Click around to verify everything uploaded

---

## 🔒 Security Considerations

### ⚠️ IMPORTANT: Review Before Pushing

**Check for sensitive data:**

```bash
# Search for potential sensitive information
grep -r "password" .
grep -r "ssn" .
grep -r "salary" .
grep -r "confidential" .
```

**If you have sensitive data:**

1. **Remove from manifest.json:**
   - Remove actual salaries/SSNs/PII
   - Use ranges or "Contact HR" instead

2. **Don't commit actual HR documents:**
   ```bash
   # Add to .gitignore
   echo "sample_documents/*.pdf" >> .gitignore
   echo "sample_documents/*.docx" >> .gitignore
   ```

3. **Use environment variables for production:**
   - Keep production manifest.json separate
   - Only commit template/example data

---

## 📝 Good README for GitHub

Your repository should have a good README. Let me check if you need one:

```bash
# If README.md doesn't exist, create one
cat > README.md << 'EOF'
# HR Knowledge Chatbot

An interactive knowledge base chatbot for HR staff to search policies, MOUs, contracts, and HR documents.

## Features

- 🔍 **Smart Search** - Fuzzy keyword search with Fuse.js
- 📄 **Document Upload** - Support for PDF, DOCX, TXT files
- 🎯 **Strict Mode** - Answers only from uploaded documents (no AI generalization)
- 📚 **Multiple Document Types** - HRG, MOUs, LOUs, CBAs, Policies
- 🏷️ **Filters** - By document type, department, union, date
- 📖 **Citations** - Every answer includes source citations
- 💼 **HR Guide Integration** - Official UG HR Guide policies included

## Quick Start

### Local Development

1. **Clone repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/hr-chatbot.git
   cd hr-chatbot
   ```

2. **Start local server:**
   ```bash
   # Option 1: Using Python
   python3 -m http.server 8000
   
   # Option 2: Using start script
   ./start-server.sh
   ```

3. **Open browser:**
   ```
   http://localhost:8000
   ```

### Deployment

See [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) for production deployment options.

## Documentation

- **[HOW-TO-RUN.md](HOW-TO-RUN.md)** - Setup and troubleshooting
- **[DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)** - Production deployment options
- **[TEST-QUESTIONS.md](TEST-QUESTIONS.md)** - 50+ test questions for validation
- **[IMPROVEMENTS-MADE.md](IMPROVEMENTS-MADE.md)** - Search algorithm improvements

## Project Structure

```
hr-chatbot/
├── index.html           # Main application
├── style.css            # Styling
├── script.js            # Core logic
├── data/
│   └── manifest.json    # Document metadata and content
├── sample_documents/    # Example HR documents
│   ├── afscme-mou-2025.txt
│   └── iaff-mou-2025.txt
└── *.md                 # Documentation
```

## Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Search:** Fuse.js (fuzzy search)
- **PDF Parsing:** PDF.js
- **DOCX Parsing:** Mammoth.js
- **No Backend Required** - Pure client-side application

## Usage

1. **Ask Questions:**
   - "How much vacation do firefighters get?"
   - "What is the FMLA policy?"
   - "What are the sick leave rules?"

2. **Upload Documents:**
   - Drag and drop PDF, DOCX, or TXT files
   - Documents are indexed automatically

3. **Filter Results:**
   - By document type (HRG, MOU, LOU, CBA, Policy)
   - By department, union, or date range

4. **View Sources:**
   - Click citation links to see full source text
   - References include document title, article, and page

## Updating Content

Edit `data/manifest.json` to update:
- Document metadata
- Content summaries
- FAQs
- Helpful links

Changes take effect immediately after browser refresh.

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## License

[Specify your license - MIT, Apache, etc.]

## Contact

For questions or support, contact HR at [your-email@domain.com]

---

**Note:** This chatbot contains summarized HR information. For official policy details, always refer to the full HR Guide or contact Human Resources directly.
EOF
```

Then add and commit:

```bash
git add README.md
git commit -m "Add comprehensive README"
git push
```

---

## 🔄 Future Updates

### Making Changes and Pushing:

```bash
# 1. Make your changes to files
nano data/manifest.json

# 2. Check what changed
git status
git diff

# 3. Add changed files
git add data/manifest.json
# Or add all changes
git add .

# 4. Commit with descriptive message
git commit -m "Update FMLA policy for 2025"

# 5. Push to GitHub
git push
```

### Pulling Updates (from other computers):

```bash
git pull
```

---

## 👥 Collaborating

### Invite Collaborators:

1. Go to your GitHub repo
2. Settings → Collaborators
3. Add team members by username/email

### They can clone:

```bash
git clone https://github.com/YOUR-USERNAME/hr-chatbot.git
```

---

## 🌿 Using Branches (Optional)

For testing changes before deploying:

```bash
# Create new branch for changes
git checkout -b update-benefits-policy

# Make changes, then commit
git add .
git commit -m "Update benefits policy"

# Push branch
git push -u origin update-benefits-policy

# On GitHub, create Pull Request to merge into main
```

---

## 📦 GitHub Features to Use

### 1. Releases

Tag stable versions:

```bash
git tag -a v1.0 -m "Version 1.0: Initial release"
git push origin v1.0
```

On GitHub: Releases → Create new release

### 2. Issues

Track bugs and feature requests:
- Go to Issues tab
- Create new issue for each task/bug

### 3. GitHub Pages (Optional)

Host directly from GitHub:

1. Settings → Pages
2. Source: main branch
3. Access at: `https://YOUR-USERNAME.github.io/hr-chatbot/`

**Note:** Only do this if you want public access. For internal HR use, keep repository private.

---

## 🔐 Using Personal Access Token (Recommended)

GitHub now requires Personal Access Tokens instead of passwords:

### Create Token:

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Name: "HR Chatbot"
4. Expiration: 90 days or No expiration
5. Scopes: Check **repo** (all)
6. Generate token
7. **COPY TOKEN** (you won't see it again!)

### Use Token:

When pushing, use token as password:
```
Username: your-github-username
Password: ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx (your token)
```

### Or Store Credentials:

```bash
# macOS (uses Keychain)
git config --global credential.helper osxkeychain

# First push will ask for credentials, then remembers
git push
```

---

## ⚠️ Common Issues

### Issue: "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/hr-chatbot.git
```

### Issue: "Support for password authentication was removed"

Use Personal Access Token (see above) instead of password.

### Issue: Large files warning

```bash
# Files over 50MB shouldn't be in Git
# Add to .gitignore instead:
echo "large-file.pdf" >> .gitignore
git rm --cached large-file.pdf
git commit -m "Remove large file from Git"
```

### Issue: Merge conflict

```bash
# Pull latest changes first
git pull

# Resolve conflicts in files, then:
git add .
git commit -m "Resolve merge conflict"
git push
```

---

## 📋 Pre-Push Checklist

Before pushing to GitHub:

- [ ] Review all files for sensitive data (SSNs, salaries, PII)
- [ ] Set repository to **Private** (recommended for HR content)
- [ ] Create/update README.md
- [ ] Add .gitignore file
- [ ] Test that app works locally
- [ ] Write clear commit messages
- [ ] Verify what files are being committed (`git status`)

---

## 🎯 Quick Reference

```bash
# Check status
git status

# Add files
git add .

# Commit
git commit -m "Your message"

# Push
git push

# Pull latest
git pull

# View history
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard local changes
git checkout -- filename
```

---

## 📞 Help Resources

- **GitHub Docs:** https://docs.github.com/en/get-started
- **Git Tutorial:** https://git-scm.com/docs/gittutorial
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf

---

**Last Updated:** November 6, 2025  
**Next Steps:** Follow steps 1-7 above to push to GitHub!

