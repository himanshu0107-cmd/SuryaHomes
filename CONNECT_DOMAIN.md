# 🌐 Connect Your GoDaddy Domain to Deployed Website

## Current Status
✅ **Website Deployed:** http://194.238.22.213:3000
✅ **Server IP:** 194.238.22.213
✅ **Application:** Running on PM2

---

## 🎯 STEP-BY-STEP: Connect Domain

### Step 1: Setup Nginx (Required for Domain)

**Connect to your server via PuTTY:**
- Host: 194.238.22.213
- Username: root
- Password: K23102005ake@

**Run these commands:**

```bash
# Install Nginx
apt update
apt install nginx -y

# Create Nginx configuration
nano /etc/nginx/sites-available/surya-homes
```

**Paste this configuration** (Right-click in PuTTY to paste):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com 194.238.22.213;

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

**Replace `yourdomain.com` with your actual domain!**

**Save and exit:**
- Press `Ctrl + X`
- Press `Y`
- Press `Enter`

**Enable the configuration:**

```bash
# Create symbolic link
ln -s /etc/nginx/sites-available/surya-homes /etc/nginx/sites-enabled/

# Remove default site (optional)
rm /etc/nginx/sites-enabled/default

# Test configuration
nginx -t

# Restart Nginx
systemctl restart nginx

# Enable Nginx to start on boot
systemctl enable nginx

# Open firewall ports
ufw allow 80
ufw allow 443
```

**Test:** Open http://194.238.22.213 (without :3000)

---

### Step 2: Connect GoDaddy Domain

#### A. Login to GoDaddy

1. Go to: https://www.godaddy.com/
2. Click **Sign In**
3. Login with your credentials

#### B. Access DNS Management

1. Click **My Products**
2. Find your domain
3. Click **DNS** button next to your domain
4. You'll see "DNS Management" page

#### C. Add/Edit DNS Records

**Delete existing A records (if any):**
- Find any A records pointing to old IPs
- Click the pencil icon → Delete

**Add new A record for root domain:**
```
Type: A
Name: @
Value: 194.238.22.213
TTL: 600 seconds (or 1 hour)
```
Click **Save**

**Add new A record for www:**
```
Type: A
Name: www
Value: 194.238.22.213
TTL: 600 seconds (or 1 hour)
```
Click **Save**

**Your DNS records should look like this:**
```
Type    Name    Value               TTL
A       @       194.238.22.213      600
A       www     194.238.22.213      600
```

#### D. Wait for DNS Propagation

- **Time:** 10 minutes to 48 hours (usually 30-60 minutes)
- **Check status:** https://dnschecker.org/

---

### Step 3: Update Nginx with Your Domain

**After DNS propagates, update Nginx:**

```bash
# Edit Nginx config
nano /etc/nginx/sites-available/surya-homes
```

**Update the server_name line:**
```nginx
server_name yourdomain.com www.yourdomain.com 194.238.22.213;
```

**Replace `yourdomain.com` with your actual domain!**

**Save and restart:**
```bash
nginx -t
systemctl restart nginx
```

---

### Step 4: Install Free SSL Certificate

**After domain is working (http://yourdomain.com):**

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with YOUR domain)
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

**Follow the prompts:**
1. Enter your email address
2. Agree to Terms of Service (Y)
3. Share email with EFF (optional - Y or N)
4. Redirect HTTP to HTTPS? → **2** (Yes, recommended)

**Your site will now have HTTPS! 🔒**

---

## 🎯 QUICK REFERENCE

### Your Current URLs:

**Before Domain Setup:**
- Direct IP with port: http://194.238.22.213:3000
- With Nginx: http://194.238.22.213

**After Domain Setup:**
- HTTP: http://yourdomain.com
- HTTPS: https://yourdomain.com (after SSL)

---

## 📋 DNS Configuration Examples

### Example 1: Domain is suryahomes.com

**GoDaddy DNS Records:**
```
Type    Name    Value               TTL
A       @       194.238.22.213      600
A       www     194.238.22.213      600
```

**Nginx Configuration:**
```nginx
server_name suryahomes.com www.suryahomes.com 194.238.22.213;
```

**SSL Command:**
```bash
certbot --nginx -d suryahomes.com -d www.suryahomes.com
```

### Example 2: Domain is myrealestate.in

**GoDaddy DNS Records:**
```
Type    Name    Value               TTL
A       @       194.238.22.213      600
A       www     194.238.22.213      600
```

**Nginx Configuration:**
```nginx
server_name myrealestate.in www.myrealestate.in 194.238.22.213;
```

**SSL Command:**
```bash
certbot --nginx -d myrealestate.in -d www.myrealestate.in
```

---

## 🔍 Troubleshooting

### Domain not working after 1 hour?

**Check DNS propagation:**
```bash
# On your computer (Command Prompt)
nslookup yourdomain.com
```

Should show: `194.238.22.213`

**Check Nginx:**
```bash
# On server (PuTTY)
systemctl status nginx
nginx -t
```

**Check if port 80 is open:**
```bash
netstat -tuln | grep :80
```

### SSL certificate fails?

**Make sure:**
1. Domain is pointing to your server (check with nslookup)
2. Port 80 and 443 are open in firewall
3. Nginx is running
4. You can access http://yourdomain.com (without https)

**Then retry:**
```bash
certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Website shows Nginx default page?

**Check Nginx config:**
```bash
cat /etc/nginx/sites-enabled/surya-homes
```

**Restart Nginx:**
```bash
systemctl restart nginx
```

---

## ✅ Verification Checklist

- [ ] Nginx installed and running
- [ ] Nginx configuration created
- [ ] Site accessible at http://194.238.22.213
- [ ] GoDaddy DNS A records added
- [ ] DNS propagation complete (check dnschecker.org)
- [ ] Domain accessible at http://yourdomain.com
- [ ] SSL certificate installed
- [ ] HTTPS working at https://yourdomain.com
- [ ] Admin panel accessible
- [ ] All pages loading correctly

---

## 📞 Your Website URLs (After Setup)

### Public URLs:
- **Homepage:** https://yourdomain.com
- **About:** https://yourdomain.com/about
- **Properties:** https://yourdomain.com/#properties
- **Marketplace:** https://yourdomain.com/marketplace
- **List Property:** https://yourdomain.com/list-property

### Admin URLs:
- **Admin Login:** https://yourdomain.com/admin/login
- **Admin Dashboard:** https://yourdomain.com/admin/dashboard
- **Blog Admin:** https://yourdomain.com/admin/blog
- **Properties Admin:** https://yourdomain.com/admin/properties

### User URLs:
- **User Dashboard:** https://yourdomain.com/user/dashboard
- **User Profile:** https://yourdomain.com/user/profile

---

## 🎉 Success Indicators

✅ Domain loads your website (not Nginx default page)
✅ HTTPS padlock shows in browser
✅ All pages work correctly
✅ Admin panel accessible
✅ No SSL warnings
✅ Mobile responsive

---

## 📝 Important Notes

1. **DNS Propagation:** Can take up to 48 hours, but usually 30-60 minutes
2. **SSL Renewal:** Certbot auto-renews every 90 days
3. **Backup:** Always backup before making changes
4. **Firewall:** Keep ports 80, 443, and 3000 open

---

## 🆘 Need Help?

**Check DNS propagation:**
https://dnschecker.org/

**Check SSL status:**
https://www.ssllabs.com/ssltest/

**Test website speed:**
https://pagespeed.web.dev/

---

## 🔄 Update Domain Later

If you want to change domain later:

```bash
# Edit Nginx config
nano /etc/nginx/sites-available/surya-homes

# Update server_name line
server_name newdomain.com www.newdomain.com;

# Test and restart
nginx -t
systemctl restart nginx

# Get new SSL
certbot --nginx -d newdomain.com -d www.newdomain.com
```

---

**Your website is deployed! Just connect your domain following the steps above.** 🚀

**What's your domain name? I can give you the exact commands to use!**
