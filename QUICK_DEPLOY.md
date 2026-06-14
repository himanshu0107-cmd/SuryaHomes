# 🚀 Quick Server Deployment - Surya Homes

## Option 1: Windows Users (EASIEST)

### Step 1: Download Tools
1. **WinSCP** (for file upload): https://winscp.net/eng/download.php
2. **PuTTY** (for SSH): https://www.putty.org/

### Step 2: Build Project
```bash
npm run build
```

### Step 3: Upload Files via WinSCP
1. Open WinSCP
2. Enter your server details:
   - **Host name:** YOUR_SERVER_IP
   - **User name:** root (or your username)
   - **Password:** YOUR_PASSWORD
   - **Port:** 22
3. Click "Login"
4. Create folder: `/var/www/surya-homes`
5. Upload these folders/files:
   - `.next/` folder
   - `public/` folder
   - `src/` folder
   - `package.json`
   - `package-lock.json`
   - `next.config.ts`

### Step 4: Connect via PuTTY
1. Open PuTTY
2. Enter your server IP
3. Click "Open"
4. Login with username and password
5. Run these commands:

```bash
# Go to project folder
cd /var/www/surya-homes

# Install Node.js (if not installed)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install dependencies
npm install --production

# Install PM2
npm install -g pm2

# Start application
pm2 start npm --name "surya-homes" -- start

# Save PM2 config
pm2 save

# Auto-start on reboot
pm2 startup

# Allow port 3000
sudo ufw allow 3000
```

### Step 5: Test
Open browser: `http://YOUR_SERVER_IP:3000`

---

## Option 2: Automated Script (Windows)

1. Edit `deploy-windows.bat`:
   - Replace `YOUR_SERVER_IP` with your server IP
   - Replace `YOUR_PASSWORD` with your password
2. Double-click `deploy-windows.bat`
3. Follow on-screen instructions

---

## Option 3: Linux/Mac Users

1. Edit `deploy.sh`:
   ```bash
   nano deploy.sh
   ```
2. Replace server details
3. Make executable:
   ```bash
   chmod +x deploy.sh
   ```
4. Run:
   ```bash
   ./deploy.sh
   ```

---

## 🌐 Setup Domain (GoDaddy)

1. Go to GoDaddy DNS Management
2. Add A Record:
   - **Type:** A
   - **Name:** @
   - **Value:** YOUR_SERVER_IP
   - **TTL:** 600
3. Add A Record for www:
   - **Type:** A
   - **Name:** www
   - **Value:** YOUR_SERVER_IP
   - **TTL:** 600
4. Wait 30-60 minutes

---

## 🔧 Setup Nginx (Production - Optional)

Connect via PuTTY and run:

```bash
# Install Nginx
sudo apt update
sudo apt install nginx -y

# Create config
sudo nano /etc/nginx/sites-available/surya-homes
```

Paste this:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/surya-homes /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
sudo ufw allow 80
sudo ufw allow 443
```

---

## 🔒 Install SSL (Free)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## ✅ Verify Deployment

Check if running:
```bash
pm2 list
pm2 logs surya-homes
```

Test in browser:
- Direct: `http://YOUR_SERVER_IP:3000`
- With Nginx: `http://YOUR_SERVER_IP`
- With Domain: `http://yourdomain.com`

---

## 🆘 Common Issues

### "npm: command not found"
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### "Port 3000 already in use"
```bash
sudo lsof -i :3000
sudo kill -9 PROCESS_ID
```

### "Permission denied"
```bash
sudo chown -R $USER:$USER /var/www/surya-homes
```

---

## 📞 Your Site Will Be Live At:

- **Development:** `http://YOUR_SERVER_IP:3000`
- **Production (Nginx):** `http://yourdomain.com`

---

## 🎯 Next Steps After Deployment:

1. ✅ Test all pages
2. ✅ Change admin password
3. ✅ Update WhatsApp number
4. ✅ Setup Google Analytics
5. ✅ Submit to Google Search Console

**Need help? Check SERVER_SETUP_GUIDE.md for detailed instructions!**
