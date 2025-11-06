# 🚀 HR Chatbot Deployment Guide

## Overview

This HR Knowledge Chatbot is a **client-side only** application with no backend requirements, making deployment simple and secure for organizational use.

**What you need:**
- ✅ Web server to host static files (HTML, CSS, JS, JSON)
- ✅ Network access for users to reach the server
- ❌ No database required
- ❌ No server-side processing required
- ❌ No external API calls

---

## 🏢 Deployment Options

### Option 1: Internal Web Server (RECOMMENDED)

**Best for:** Organizations with existing IT infrastructure

#### Requirements:
- Windows Server with IIS, or Linux server with Apache/Nginx
- Accessible on internal network
- Port 80 (HTTP) or 443 (HTTPS)

#### Steps:

**A. Windows Server with IIS:**

1. **Install IIS** (if not already installed):
   - Server Manager → Add Roles and Features → Web Server (IIS)

2. **Create website:**
   ```
   - Open IIS Manager
   - Right-click "Sites" → Add Website
   - Site name: HR-Chatbot
   - Physical path: C:\inetpub\wwwroot\hr-chatbot
   - Binding: http, Port 80 or 8080
   - Host name: hr-chatbot.yourdomain.local
   ```

3. **Copy files:**
   ```
   Copy all files from "HR Chatbox" folder to:
   C:\inetpub\wwwroot\hr-chatbot\
   
   Files to copy:
   - index.html
   - style.css
   - script.js
   - data/manifest.json
   - sample_documents/ (optional)
   ```

4. **Configure MIME types** (if needed):
   - IIS Manager → MIME Types
   - Ensure `.json` = `application/json`

5. **Access:**
   ```
   http://hr-chatbot.yourdomain.local
   or
   http://your-server-ip:8080
   ```

**B. Linux Server with Apache:**

1. **Install Apache:**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install apache2
   
   # CentOS/RHEL
   sudo yum install httpd
   ```

2. **Copy files:**
   ```bash
   sudo mkdir -p /var/www/html/hr-chatbot
   sudo cp -r /path/to/HR\ Chatbox/* /var/www/html/hr-chatbot/
   sudo chown -R www-data:www-data /var/www/html/hr-chatbot
   ```

3. **Configure virtual host** (optional):
   ```bash
   sudo nano /etc/apache2/sites-available/hr-chatbot.conf
   ```
   
   ```apache
   <VirtualHost *:80>
       ServerName hr-chatbot.yourdomain.local
       DocumentRoot /var/www/html/hr-chatbot
       
       <Directory /var/www/html/hr-chatbot>
           Options -Indexes +FollowSymLinks
           AllowOverride None
           Require all granted
       </Directory>
   </VirtualHost>
   ```
   
   ```bash
   sudo a2ensite hr-chatbot
   sudo systemctl reload apache2
   ```

4. **Access:**
   ```
   http://hr-chatbot.yourdomain.local
   ```

**C. Linux Server with Nginx:**

1. **Install Nginx:**
   ```bash
   sudo apt install nginx
   ```

2. **Copy files:**
   ```bash
   sudo mkdir -p /var/www/hr-chatbot
   sudo cp -r /path/to/HR\ Chatbox/* /var/www/hr-chatbot/
   ```

3. **Configure Nginx:**
   ```bash
   sudo nano /etc/nginx/sites-available/hr-chatbot
   ```
   
   ```nginx
   server {
       listen 80;
       server_name hr-chatbot.yourdomain.local;
       root /var/www/hr-chatbot;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
       
       location ~ \.json$ {
           add_header Content-Type application/json;
       }
   }
   ```
   
   ```bash
   sudo ln -s /etc/nginx/sites-available/hr-chatbot /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

---

### Option 2: SharePoint (Microsoft 365)

**Best for:** Organizations already using Microsoft 365

#### Steps:

1. **Create SharePoint site:**
   - Go to SharePoint Admin Center
   - Create new site: "HR Knowledge Base"

2. **Upload files:**
   - Create document library
   - Upload all files maintaining folder structure
   - Upload index.html to site pages

3. **Embed in SharePoint page:**
   ```html
   <iframe src="https://yoursite.sharepoint.com/sites/HR/SitePages/hr-chatbot.aspx" 
           width="100%" height="800px" frameborder="0">
   </iframe>
   ```

4. **Set permissions:**
   - Restrict access to HR staff only
   - Use SharePoint groups for access control

---

### Option 3: Cloud Hosting (Public or Private)

**Best for:** Organizations without on-premise servers or need external access

#### A. AWS S3 + CloudFront (Static Website)

1. **Create S3 bucket:**
   ```bash
   aws s3 mb s3://hr-chatbot-yourdomain
   ```

2. **Enable static website hosting:**
   - S3 Console → Bucket → Properties → Static website hosting
   - Index document: index.html

3. **Upload files:**
   ```bash
   aws s3 sync . s3://hr-chatbot-yourdomain/
   ```

4. **Configure CloudFront** (optional, for HTTPS):
   - Create CloudFront distribution
   - Origin: Your S3 bucket
   - SSL certificate (optional)

5. **Restrict access:**
   - Use AWS WAF rules
   - IP allowlist for your organization
   - Or use CloudFront signed URLs

**Cost:** ~$1-5/month depending on usage

#### B. Azure Static Web Apps

1. **Create Static Web App:**
   - Azure Portal → Create Resource → Static Web App
   - Choose "Custom" deployment

2. **Upload files:**
   ```bash
   # Using Azure CLI
   az staticwebapp deploy --name hr-chatbot --source .
   ```

3. **Configure authentication:**
   - Enable Azure AD authentication
   - Restrict to your organization's tenant

**Cost:** Free tier available, ~$0-10/month

#### C. Google Cloud Storage + Load Balancer

1. **Create bucket:**
   ```bash
   gsutil mb gs://hr-chatbot-yourdomain
   ```

2. **Upload files:**
   ```bash
   gsutil -m cp -r * gs://hr-chatbot-yourdomain/
   ```

3. **Make bucket public (with restrictions):**
   ```bash
   gsutil iam ch allUsers:objectViewer gs://hr-chatbot-yourdomain
   ```

4. **Set up Cloud Identity-Aware Proxy** for access control

**Cost:** ~$0.50-5/month

---

### Option 4: Network File Share (Simplest)

**Best for:** Very small organizations, temporary deployment

#### Steps:

1. **Create network share:**
   ```
   \\fileserver\HR\Chatbot
   ```

2. **Copy all files to share**

3. **Users access via:**
   ```
   file://fileserver/HR/Chatbot/index.html
   ```

**Limitations:**
- ⚠️ Browser security may block local file:// access
- ⚠️ CORS issues with manifest.json loading
- ⚠️ Not recommended for production use
- ✅ Works for testing/demo purposes only

---

### Option 5: Docker Container (Advanced)

**Best for:** Organizations using containerized infrastructure

#### Dockerfile:

```dockerfile
FROM nginx:alpine

# Copy application files
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/
COPY data/ /usr/share/nginx/html/data/
COPY sample_documents/ /usr/share/nginx/html/sample_documents/

# Configure nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
```

#### nginx.conf:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~ \.json$ {
        add_header Content-Type application/json;
    }
}
```

#### Build and run:

```bash
docker build -t hr-chatbot .
docker run -d -p 8080:80 --name hr-chatbot hr-chatbot
```

#### Access:
```
http://localhost:8080
or
http://your-server:8080
```

---

## 🔒 Security Considerations

### 1. Access Control

**Network-level:**
- Deploy on internal network only (no public internet access)
- Use firewall rules to restrict access to HR staff IPs
- VPN required for remote access

**Authentication:**
- Integrate with Active Directory / Azure AD
- Use reverse proxy with authentication (e.g., nginx + LDAP)
- SSO integration via your identity provider

**Example nginx with Basic Auth:**
```nginx
location / {
    auth_basic "HR Staff Only";
    auth_basic_user_file /etc/nginx/.htpasswd;
    try_files $uri $uri/ /index.html;
}
```

### 2. HTTPS (Recommended)

**Why:** Protects data in transit, especially if accessing over network

**How:**
- Use internal CA certificate
- Or use Let's Encrypt for public domains
- Configure web server with SSL/TLS

**Example Apache HTTPS:**
```apache
<VirtualHost *:443>
    ServerName hr-chatbot.yourdomain.local
    DocumentRoot /var/www/html/hr-chatbot
    
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/key.pem
</VirtualHost>
```

### 3. Content Security

**Protect sensitive data:**
- Don't include SSNs, salaries, or PII in manifest.json
- Keep full documents in `sample_documents/` folder with proper permissions
- Regular security audits of content

**File permissions (Linux):**
```bash
# Read-only for web server
sudo chown -R www-data:www-data /var/www/hr-chatbot
sudo chmod -R 644 /var/www/hr-chatbot/*
sudo chmod 755 /var/www/hr-chatbot
sudo chmod 755 /var/www/hr-chatbot/data
sudo chmod 755 /var/www/hr-chatbot/sample_documents
```

---

## 📝 Content Updates

### How to Update HR Documents:

**Option A: Update manifest.json directly (Quick)**

1. Edit `data/manifest.json` on server
2. Add/update content fields
3. Refresh browser (users get updates immediately)

**Option B: Admin Panel (Future Enhancement)**

Current chatbot includes basic admin panel for:
- Uploading new documents
- Editing metadata
- Testing search

**To enable for production:**
- Add authentication to admin panel
- Restrict to HR administrators only

### Update Workflow:

```
1. HR updates policy document
2. Admin edits manifest.json (or uses admin panel)
3. Test search functionality
4. Deploy updated manifest.json to server
5. Users refresh browser - see new content immediately
```

### Version Control (Recommended):

```bash
# Keep manifest.json in Git
git add data/manifest.json
git commit -m "Updated FMLA policy per 2025 changes"
git push

# Deploy to server
ssh user@server
cd /var/www/hr-chatbot
git pull
```

---

## 👥 User Access

### Internal Users:

**Option 1: Bookmark**
```
Instruct users to bookmark:
http://hr-chatbot.yourdomain.local
```

**Option 2: Intranet Link**
```
Add link to company intranet portal
```

**Option 3: Desktop Shortcut**
```
Create .url shortcut file:
[InternetShortcut]
URL=http://hr-chatbot.yourdomain.local
IconFile=C:\path\to\icon.ico
IconIndex=0
```

**Option 4: Email Announcement**
```
To: All HR Staff
Subject: New HR Knowledge Chatbot Available

Access at: http://hr-chatbot.yourdomain.local

Ask questions about:
- Leave policies (sick, vacation, FMLA)
- Benefits (insurance, retirement)
- MOUs and contracts
- HR procedures
```

### External/Remote Users:

**Option 1: VPN**
- Require VPN connection to access internal server

**Option 2: Cloud with Authentication**
- Deploy to cloud (AWS, Azure, Google)
- Require Azure AD / SSO login

---

## 📊 Monitoring & Analytics

### Usage Tracking (Optional)

Add Google Analytics or internal analytics:

```javascript
// Add to script.js
function trackSearch(question) {
  // Send to your analytics platform
  if (window.gtag) {
    gtag('event', 'search', {
      'search_term': question
    });
  }
}
```

### Server Logs

Monitor web server logs for:
- Access patterns (who's using it?)
- Popular search terms (what are users asking?)
- Errors (are files loading correctly?)

**Apache log analysis:**
```bash
# View top accessed pages
sudo awk '{print $7}' /var/log/apache2/access.log | sort | uniq -c | sort -rn | head -10
```

---

## 🔧 Maintenance

### Regular Tasks:

**Monthly:**
- Review and update manifest.json with new policies
- Check for broken links
- Test search functionality

**Quarterly:**
- Update MOU/contract content as agreements change
- Review user feedback
- Check browser compatibility

**Annually:**
- Security audit
- Performance review
- Consider new features

### Backup:

```bash
# Backup entire chatbot directory
tar -czf hr-chatbot-backup-$(date +%Y%m%d).tar.gz /var/www/hr-chatbot/

# Or backup just the data
cp data/manifest.json data/manifest.json.backup.$(date +%Y%m%d)
```

---

## 📋 Deployment Checklist

### Pre-Deployment:

- [ ] Test locally with sample data
- [ ] Update manifest.json with real HR content
- [ ] Remove or secure sample_documents folder
- [ ] Review all content for accuracy
- [ ] Test on multiple browsers (Chrome, Edge, Firefox, Safari)
- [ ] Test on mobile devices

### Deployment:

- [ ] Choose deployment method (internal server recommended)
- [ ] Set up web server (IIS, Apache, Nginx)
- [ ] Copy files to server
- [ ] Configure firewall rules
- [ ] Set up HTTPS (if needed)
- [ ] Configure authentication (if needed)
- [ ] Test access from user workstation

### Post-Deployment:

- [ ] Announce to HR staff
- [ ] Provide user training/guide
- [ ] Monitor initial usage
- [ ] Collect feedback
- [ ] Document update process
- [ ] Schedule regular content reviews

---

## 🆘 Troubleshooting

### Issue: Users can't access

**Check:**
- Firewall rules allow port 80/443
- DNS entry exists for hr-chatbot.yourdomain.local
- Web server is running
- Files have correct permissions

### Issue: "Not found" errors

**Check:**
- manifest.json is in data/ folder
- File permissions allow read access
- MIME type configured for .json files

### Issue: Slow loading

**Check:**
- Server resources (CPU, memory)
- Network bandwidth
- Browser cache settings
- Consider enabling compression (gzip)

### Issue: Search not working

**Check:**
- Browser console for JavaScript errors (F12)
- CDN libraries loading (pdf.js, mammoth.js, fuse.js)
- Internet access for CDN (or host libraries locally)

---

## 💰 Cost Comparison

| Option | Setup Time | Monthly Cost | Maintenance | Best For |
|--------|-----------|--------------|-------------|----------|
| **Internal IIS/Apache** | 2-4 hours | $0 | Low | Most orgs |
| **SharePoint** | 1-2 hours | Included in M365 | Very Low | M365 users |
| **AWS S3** | 1-2 hours | $1-5 | Low | Cloud-first orgs |
| **Azure Static** | 1-2 hours | $0-10 | Low | Azure users |
| **Docker** | 3-5 hours | $0 | Medium | Container orgs |
| **Network Share** | 15 minutes | $0 | None | Testing only |

---

## 📞 Recommended Deployment

### For Most Organizations:

```
1. Deploy to internal Windows/Linux web server
2. Use HTTPS with internal certificate
3. Restrict access to internal network only
4. Use Active Directory for authentication (if needed)
5. Bookmark link on intranet portal
6. Update manifest.json monthly via Git workflow
```

**Why this works:**
- ✅ No recurring cloud costs
- ✅ Uses existing infrastructure
- ✅ Easy to maintain
- ✅ Secure (internal only)
- ✅ Fast performance
- ✅ Simple updates

---

## 🎓 User Training

Create a quick guide for HR staff:

```markdown
# HR Chatbot Quick Start

## Access:
http://hr-chatbot.yourdomain.local

## How to use:
1. Type your question in plain English
2. Example: "How much vacation do firefighters get?"
3. Review the answer and sources
4. Click citations to see full policy text

## Tips:
- Be specific: "IAFF overtime" instead of just "overtime"
- Use keywords: FMLA, sick leave, retirement, benefits
- Check the document type filter if searching specific MOUs
- Upload full HR documents for even better results

## Questions? Contact HR at x1234
```

---

**Last Updated:** November 6, 2025  
**For Support:** Contact your IT department or the chatbot administrator  
**Documentation:** See README.md and HOW-TO-RUN.md for additional details

