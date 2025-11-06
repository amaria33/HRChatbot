# 🚀 How to Run the HR Knowledge Chatbot

## ⚠️ Important: You MUST run a local server!

**You cannot open `index.html` directly** because browsers block file:// requests (CORS security).

---

## ✅ Method 1: Use the Startup Script (EASIEST!)

### Mac/Linux:

```bash
cd "/Users/ashleymaria/AI Projects/HR Chatbox"
./start-server.sh
```

### Windows:

```bash
cd "C:\Users\...\HR Chatbox"
python -m http.server 8000
```

Then open: **http://localhost:8000**

---

## ✅ Method 2: Python (Works on most Macs)

**Step 1:** Open Terminal

**Step 2:** Run these commands:

```bash
cd "/Users/ashleymaria/AI Projects/HR Chatbox"
python3 -m http.server 8000
```

**Step 3:** Open your browser to:

```
http://localhost:8000
```

**Keep the terminal window open!**

To stop the server: Press `Ctrl + C`

---

## ✅ Method 3: VS Code Live Server

**Step 1:** Install **Live Server** extension in VS Code

**Step 2:** Right-click `index.html`

**Step 3:** Select **"Open with Live Server"**

**Done!** Opens automatically at `http://127.0.0.1:5500`

---

## ✅ Method 4: Node.js http-server

**Step 1:** Install http-server (one time):

```bash
npm install -g http-server
```

**Step 2:** Start server:

```bash
cd "/Users/ashleymaria/AI Projects/HR Chatbox"
http-server -p 8000
```

**Step 3:** Open: `http://localhost:8000`

---

## 🐛 Troubleshooting

### "Port 8000 already in use"

**Solution:** Use a different port:

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

### "python3 command not found"

**Solution:** Try `python` instead:

```bash
python -m SimpleHTTPServer 8000
```

### "Permission denied" on Mac

**Solution:** Make script executable:

```bash
chmod +x start-server.sh
./start-server.sh
```

---

## ✨ After Starting the Server

1. ✅ Open browser to `http://localhost:8000`
2. ✅ You should see "8 documents • 50+ sections indexed"
3. ✅ Try asking: "What is the work schedule for firefighters?"
4. ✅ Upload sample documents for full content

---

## 📝 Quick Reference

| What You See          | What to Do                                      |
| --------------------- | ----------------------------------------------- |
| "No documents loaded" | Refresh the page after starting server          |
| CORS error            | You're opening file:// directly - use a server! |
| "Connection refused"  | Server isn't running - start it first           |
| Blank page            | Check browser console (F12) for errors          |

---

## 🎉 Success!

When it's working, you'll see:

- ✅ Status badge: "8 documents • 50+ sections indexed"
- ✅ FAQ suggestions appear
- ✅ Can ask questions and get answers
- ✅ Can upload documents

---

**Need help?** Check the console (F12) for error messages!
