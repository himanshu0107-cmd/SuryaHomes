# 🚀 Surya Homes - Deployment to Your Server

## 📋 Server Details
- **IP Address:** 194.238.22.213
- **Username:** root
- **Password:** K23102005ake@
- **Port:** 22

---

## ⚡ QUICK START (Follow These Steps)

### Step 1: Build the Project ✅

Open Command Prompt in your project folder and run:

```bash
cd d:\Desktop\SuryaHomes
npm run build
```

Wait for build to complete (takes ~2 minutes).

---

### Step 2: Download Required Tools 📥

1. **WinSCP** (File Transfer): https://winscp.net/eng/download.php
2. **PuTTY** (SSH Terminal): https://www.putty.org/

Install both tools.

---

### Step 3: Upload Files via WinSCP 📤

1. **Open WinSCP**

2. **Enter Connection Details:**
   - File protocol: `SFTP`
   - Host name: `194.238.22.213`
   - Port number: `22`
   - User name: `root`
   - Password: `K23102005ake@`

3. **Click "Login"**

4. **On the server side (right panel):**
   - Navigate to `/var/www/`
   - Create new folder: `surya-homes`
   - Enter the folder: `/var/www/surya-homes/`

5. **On your computer side (left panel):**
   - Navigate to: `d:\Desktop\SuryaHomes\`

6. **Upload these folders/files** (drag from left to right):
   - `.next/` folder (entire folder)
   - `public/` folder (entire folder)
   - `src/` folder (entire folder)
   - `package.json`
   - `package-lock.json`
   - `next.config.ts`

7. **Wait for upload to complete** (may take 5-10 minutes)

---

### Step 4: Connect via PuTTY and Setup 🔧

1. **Open PuTTY**

2. **Enter:**
   - Host Name: `194.238.22.213`
   - Port: `22`
   - Connection type: `SSH`

3. **Click "Open"**

4. **Login:**
   - login as: `root`
   - password: `K23102005ake@` (password won't show while typing)

5. **Copy and paste these commands ONE BY ONE:**

```bash
# Navigate to project folder
cd /var/www/surya-homes

# Check if Node.js is installed
node -v
```

**If Node.js is NOT installed (shows error), run:**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Continue with these commands:**
```bash
# Install project dependencies
npm install --production

# Install PM2 (process manager)
npm install -g pm2

# Start the application
pm2 start npm --name "surya-homes" -- start

# Save PM2 configuration
pm2 save

# Setup auto-start on server reboot
pm2 startup

# Allow port 3000 through firewall
sudo ufw allow 3000

# Check if app is running
pm2 list
```

---

### Step 5: Test Your Website 🎉

Open your browser and go to:

**http://194.238.22.213:3000**

You should see your Surya Homes website!

---

## 🌐 Setup Production with Nginx (Optional but Recommended)

This will make your site accessible without `:3000` port.

**In PuTTY, run:**

```bash
# Install Nginx
sudo apt update
sudo apt install nginx -y

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/surya-homes
```

**Paste this configuration** (Right-click to paste in PuTTY):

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
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Press:** `Ctrl+X`, then `Y`, then `Enter` to save.

**Enable and start Nginx:**
```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/surya-homes /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Allow HTTP traffic
sudo ufw allow 80
sudo ufw allow 443
```

**Now test:** http://194.238.22.213 (without :3000)

---

## 🔗 Connect Your GoDaddy Domain

1. **Login to GoDaddy**
2. **Go to:** My Products → Domains → DNS
3. **Add/Edit A Record:**
   - Type: `A`
   - Name: `@`
   - Value: `194.238.22.213`
   - TTL: `600 seconds`
4. **Add/Edit A Record for www:**
   - Type: `A`
   - Name: `www`
   - Value: `194.238.22.213`
   - TTL: `600 seconds`
5. **Save** and wait 30-60 minutes for DNS propagation

---

## 🔒 Install Free SSL Certificate (After Domain Setup)

**In PuTTY, run:**

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow the prompts and your site will have HTTPS! 🔒

---

## 📊 Useful Commands

### Check if app is running:
```bash
pm2 list
```

### View logs:
```bash
pm2 logs surya-homes
```

### Restart app:
```bash
pm2 restart surya-homes
```

### Stop app:
```bash
pm2 stop surya-homes
```

### Check server resources:
```bash
htop
```
(Press `q` to quit)

---

## 🆘 Troubleshooting

### "Port 3000 already in use"
```bash
sudo lsof -i :3000
sudo kill -9 PROCESS_ID
```

### "npm: command not found"
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### "Permission denied"
```bash
sudo chown -R root:root /var/www/surya-homes
```

### Check if Nginx is running:
```bash
sudo systemctl status nginx
```

---

## ✅ Deployment Checklist

- [ ] Project built successfully (`npm run build`)
- [ ] Files uploaded via WinSCP
- [ ] Dependencies installed on server
- [ ] PM2 running the application
- [ ] Site accessible at http://194.238.22.213:3000
- [ ] Nginx configured (optional)
- [ ] Domain pointed to server IP (optional)
- [ ] SSL certificate installed (optional)

---

## 🎯 Your Site URLs

- **Direct IP with port:** http://194.238.22.213:3000
- **With Nginx:** http://194.238.22.213
- **With Domain (after DNS):** http://yourdomain.com

---

## 📞 Default Admin Login

After deployment, login to admin panel:
- **URL:** http://194.238.22.213:3000/admin/login
- **Username:** admin
- **Password:** admin123

**⚠️ Change password immediately after first login!**

---

## 🎉 Success!

Your Surya Homes website is now live on your server!

**Need help?** Check the commands above or refer to SERVER_SETUP_GUIDE.md for more details.
