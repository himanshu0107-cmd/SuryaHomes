# Surya Homes - Server Deployment Guide

## 📋 Prerequisites

### What You Need:
- ✅ Server IP Address
- ✅ Server Password (root or sudo user)
- ✅ SSH access to server
- ✅ Server running Ubuntu/Debian/CentOS

---

## 🚀 Quick Deployment (3 Methods)

### Method 1: Automated Script (Linux/Mac)

```bash
# 1. Edit deploy.sh and add your server details
nano deploy.sh

# 2. Make it executable
chmod +x deploy.sh

# 3. Run deployment
./deploy.sh
```

### Method 2: Manual Deployment (Windows - RECOMMENDED)

#### Step 1: Build Project
```bash
npm run build
```

#### Step 2: Upload Files via WinSCP/FileZilla
1. Download WinSCP: https://winscp.net/
2. Connect to your server:
   - Host: YOUR_SERVER_IP
   - Username: root (or your username)
   - Password: YOUR_PASSWORD
3. Upload these folders/files to `/var/www/surya-homes/`:
   - `.next/` folder
   - `public/` folder
   - `src/` folder
   - `package.json`
   - `package-lock.json`
   - `next.config.ts`

#### Step 3: SSH into Server (PuTTY)
1. Download PuTTY: https://www.putty.org/
2. Connect to your server
3. Run these commands:

```bash
# Navigate to project directory
cd /var/www/surya-homes

# Install Node.js (if not installed)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install dependencies
npm install --production

# Install PM2 (process manager)
npm install -g pm2

# Start the application
pm2 start npm --name "surya-homes" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

#### Step 4: Configure Firewall
```bash
# Allow port 3000
sudo ufw allow 3000

# Or allow port 80 for production
sudo ufw allow 80
sudo ufw allow 443
```

### Method 3: Using cPanel/Hostinger Panel

If your server has cPanel or Hostinger panel:

1. Go to File Manager
2. Upload `deploy.tar.gz` to `public_html/`
3. Extract the archive
4. Open Terminal in cPanel
5. Run:
```bash
cd public_html
npm install --production
npm start
```

---

## 🌐 Configure Nginx (Production Setup)

### Install Nginx
```bash
sudo apt update
sudo apt install nginx -y
```

### Create Nginx Configuration
```bash
sudo nano /etc/nginx/sites-available/surya-homes
```

Add this configuration:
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
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Enable Configuration
```bash
sudo ln -s /etc/nginx/sites-available/surya-homes /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Install SSL Certificate (Free)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 🔧 Server Requirements

### Minimum:
- **CPU:** 1 core
- **RAM:** 1 GB
- **Storage:** 10 GB
- **OS:** Ubuntu 20.04+ / Debian 10+ / CentOS 7+
- **Node.js:** v18.0.0 or higher

### Recommended:
- **CPU:** 2 cores
- **RAM:** 2 GB
- **Storage:** 20 GB

---

## 📝 Useful PM2 Commands

```bash
# View running apps
pm2 list

# View logs
pm2 logs surya-homes

# Restart app
pm2 restart surya-homes

# Stop app
pm2 stop surya-homes

# Delete app
pm2 delete surya-homes

# Monitor resources
pm2 monit
```

---

## 🔍 Troubleshooting

### Port 3000 Already in Use
```bash
# Find process using port 3000
sudo lsof -i :3000

# Kill the process
sudo kill -9 PROCESS_ID
```

### Permission Denied
```bash
# Fix permissions
sudo chown -R $USER:$USER /var/www/surya-homes
```

### Node.js Not Found
```bash
# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Cannot Connect to Server
- Check if server IP is correct
- Verify SSH port (default: 22)
- Check firewall rules
- Ensure SSH service is running: `sudo systemctl status ssh`

---

## 🎯 Connect Domain to Server

### On GoDaddy:
1. Go to DNS Management
2. Add/Edit A Record:
   - Type: `A`
   - Name: `@`
   - Value: `YOUR_SERVER_IP`
   - TTL: `600`
3. Add/Edit A Record for www:
   - Type: `A`
   - Name: `www`
   - Value: `YOUR_SERVER_IP`
   - TTL: `600`
4. Wait 10-60 minutes for DNS propagation

### On Hostinger:
1. Go to Domains → DNS/Nameservers
2. Point A record to your server IP
3. Save changes

---

## ✅ Deployment Checklist

- [ ] Server has Node.js installed
- [ ] Files uploaded to server
- [ ] Dependencies installed (`npm install`)
- [ ] PM2 installed and running
- [ ] Firewall configured (port 3000 or 80)
- [ ] Nginx configured (optional but recommended)
- [ ] SSL certificate installed (optional)
- [ ] Domain DNS pointed to server IP
- [ ] Application accessible via browser

---

## 🆘 Quick Help

**Check if app is running:**
```bash
curl http://localhost:3000
```

**Check server IP:**
```bash
curl ifconfig.me
```

**View system resources:**
```bash
htop
```

**Check disk space:**
```bash
df -h
```

---

## 📞 After Deployment

Your site will be accessible at:
- **Direct IP:** `http://YOUR_SERVER_IP:3000`
- **With Nginx:** `http://YOUR_SERVER_IP`
- **With Domain:** `http://yourdomain.com`

---

## 🎉 Success!

Once deployed, test these pages:
- Homepage: `/`
- Admin Login: `/admin/login`
- User Dashboard: `/user/dashboard`
- Blog Admin: `/admin/blog`

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

**Change these immediately after first login!**
