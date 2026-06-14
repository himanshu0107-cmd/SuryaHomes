# 🚀 FINAL DEPLOYMENT GUIDE - Surya Homes

## ✅ Server Status
- **IP:** 194.238.22.213 ✅ REACHABLE (Ping: 28ms)
- **Username:** root
- **Password:** K23102005ake@
- **Build:** ✅ COMPLETED

## 📦 Deployment Package Ready
File: `deploy.tar.gz` (Created and ready to upload)

---

## 🎯 DEPLOYMENT METHOD (Choose One)

### Method 1: WinSCP + PuTTY (RECOMMENDED - 15 minutes)

#### A. Download Tools
1. **WinSCP**: https://winscp.net/eng/download.php
2. **PuTTY**: https://www.putty.org/

#### B. Upload Files (WinSCP)

1. **Open WinSCP**

2. **New Site Configuration:**
   ```
   File protocol: SFTP
   Host name: 194.238.22.213
   Port number: 22
   User name: root
   Password: K23102005ake@
   ```

3. **Click "Login"**
   - If you get "Unknown server" warning, click "Yes"

4. **On Server (Right Panel):**
   - Navigate to root: `/`
   - Create folder: `var/www/surya-homes`
   - Enter folder: `/var/www/surya-homes/`

5. **On Your PC (Left Panel):**
   - Navigate to: `d:\Desktop\SuryaHomes\`
   - Select and drag these to right panel:
     - `.next` folder
     - `public` folder
     - `src` folder
     - `package.json`
     - `package-lock.json`
     - `next.config.ts`

6. **Wait for upload** (5-10 minutes depending on internet speed)

#### C. Setup Server (PuTTY)

1. **Open PuTTY**

2. **Configuration:**
   ```
   Host Name: 194.238.22.213
   Port: 22
   Connection type: SSH
   ```

3. **Click "Open"**

4. **Login:**
   ```
   login as: root
   password: K23102005ake@
   ```
   (Password won't show while typing - this is normal)

5. **Copy-paste these commands ONE BY ONE:**

```bash
# Navigate to project
cd /var/www/surya-homes

# Check Node.js
node -v
```

**If Node.js is NOT installed (shows error):**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs
node -v
```

**Continue with:**
```bash
# Install dependencies
npm install --production

# Install PM2
npm install -g pm2

# Start application
pm2 start npm --name "surya-homes" -- start

# Save configuration
pm2 save

# Auto-start on reboot
pm2 startup

# Open firewall
ufw allow 3000

# Check status
pm2 list
```

6. **Test:** Open browser → `http://194.238.22.213:3000`

---

### Method 2: cPanel/Hostinger Panel (If Available)

1. Login to your hosting control panel
2. Go to File Manager
3. Navigate to `public_html` or `www`
4. Upload `deploy.tar.gz`
5. Right-click → Extract
6. Open Terminal in cPanel
7. Run:
```bash
cd public_html
npm install --production
npm start
```

---

### Method 3: FTP Client (FileZilla)

1. Download FileZilla: https://filezilla-project.org/
2. Connect:
   - Host: `sftp://194.238.22.213`
   - Username: `root`
   - Password: `K23102005ake@`
   - Port: `22`
3. Upload files to `/var/www/surya-homes/`
4. Use PuTTY for server commands (same as Method 1C)

---

## 🌐 PRODUCTION SETUP (After Basic Deployment)

### Install Nginx (Makes site accessible without :3000)

**In PuTTY:**
```bash
# Install Nginx
apt update
apt install nginx -y

# Create configuration
nano /etc/nginx/sites-available/surya-homes
```

**Paste this (Right-click in PuTTY):**
```nginx
server {
    listen 80;
    server_name 194.238.22.213;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

**Save:** Press `Ctrl+X`, then `Y`, then `Enter`

**Enable Nginx:**
```bash
ln -s /etc/nginx/sites-available/surya-homes /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
ufw allow 80
ufw allow 443
```

**Test:** `http://194.238.22.213` (without :3000)

---

## 🔗 CONNECT GODADDY DOMAIN

### On GoDaddy:

1. Login to GoDaddy account
2. Go to: **My Products** → **Domains**
3. Click your domain → **DNS**
4. **Add/Edit A Record:**
   ```
   Type: A
   Name: @
   Value: 194.238.22.213
   TTL: 600
   ```
5. **Add/Edit A Record for www:**
   ```
   Type: A
   Name: www
   Value: 194.238.22.213
   TTL: 600
   ```
6. **Save** and wait 30-60 minutes

### Update Nginx for Domain:

**In PuTTY:**
```bash
nano /etc/nginx/sites-available/surya-homes
```

**Change this line:**
```nginx
server_name yourdomain.com www.yourdomain.com;
```

**Save and restart:**
```bash
systemctl restart nginx
```

---

## 🔒 INSTALL FREE SSL CERTIFICATE

**After domain is connected:**

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow prompts:
- Enter email
- Agree to terms
- Choose redirect HTTP to HTTPS: Yes

**Your site will now have HTTPS!** 🔒

---

## 📊 USEFUL COMMANDS

### Check Application Status:
```bash
pm2 list
```

### View Logs:
```bash
pm2 logs surya-homes
```

### Restart Application:
```bash
pm2 restart surya-homes
```

### Stop Application:
```bash
pm2 stop surya-homes
```

### Check Server Resources:
```bash
htop
```
(Press `q` to quit)

### Check Disk Space:
```bash
df -h
```

### Check Memory:
```bash
free -h
```

---

## 🆘 TROUBLESHOOTING

### "Port 3000 already in use"
```bash
lsof -i :3000
kill -9 PROCESS_ID
```

### "npm: command not found"
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs
```

### "Permission denied"
```bash
chown -R root:root /var/www/surya-homes
chmod -R 755 /var/www/surya-homes
```

### Application not starting:
```bash
cd /var/www/surya-homes
pm2 logs surya-homes
```

### Nginx not working:
```bash
systemctl status nginx
nginx -t
systemctl restart nginx
```

### Check if SSH port is open:
```bash
netstat -tuln | grep 22
```

---

## ✅ DEPLOYMENT CHECKLIST

- [ ] WinSCP and PuTTY downloaded
- [ ] Files uploaded to `/var/www/surya-homes/`
- [ ] Node.js installed on server
- [ ] Dependencies installed (`npm install`)
- [ ] PM2 installed and running
- [ ] Application started with PM2
- [ ] Firewall port 3000 opened
- [ ] Site accessible at http://194.238.22.213:3000
- [ ] Nginx installed (optional)
- [ ] Domain DNS configured (optional)
- [ ] SSL certificate installed (optional)

---

## 🎯 YOUR SITE URLS

### Development:
- **Direct:** http://194.238.22.213:3000

### Production (with Nginx):
- **IP:** http://194.238.22.213

### With Domain (after DNS):
- **HTTP:** http://yourdomain.com
- **HTTPS:** https://yourdomain.com (after SSL)

---

## 🔐 DEFAULT ADMIN LOGIN

- **URL:** http://194.238.22.213:3000/admin/login
- **Username:** admin
- **Password:** admin123

**⚠️ CHANGE PASSWORD IMMEDIATELY AFTER FIRST LOGIN!**

---

## 📞 SUPPORT

### If you get stuck:

1. **Check server logs:**
   ```bash
   pm2 logs surya-homes
   ```

2. **Restart application:**
   ```bash
   pm2 restart surya-homes
   ```

3. **Check if port is accessible:**
   ```bash
   curl http://localhost:3000
   ```

4. **Verify files uploaded:**
   ```bash
   ls -la /var/www/surya-homes/
   ```

---

## 🎉 SUCCESS INDICATORS

✅ PM2 shows "online" status
✅ Browser loads http://194.238.22.213:3000
✅ Homepage displays correctly
✅ Admin login page accessible
✅ No errors in `pm2 logs`

---

## ⏱️ ESTIMATED TIME

- **Basic Deployment:** 15-20 minutes
- **With Nginx:** +10 minutes
- **With Domain:** +30-60 minutes (DNS propagation)
- **With SSL:** +5 minutes

---

## 📝 NOTES

- Server is **REACHABLE** (ping successful)
- Build is **COMPLETE** (deploy.tar.gz ready)
- All files are **PREPARED** for upload
- SSH might have firewall restrictions (use WinSCP/PuTTY)

**Start with Method 1 (WinSCP + PuTTY) - It's the most reliable!**

Good luck! 🚀
