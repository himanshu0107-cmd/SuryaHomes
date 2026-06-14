# 🌐 Domain Setup Complete: suryahomes.in

## ✅ SERVER CONFIGURATION COMPLETE!

Nginx has been successfully configured on your server for **suryahomes.in**

---

## 🎯 NEXT STEP: Configure Hostinger DNS

### Step 1: Login to Hostinger

1. Go to: https://www.hostinger.com/
2. Click **Login**
3. Enter your credentials

### Step 2: Access DNS Management

1. Click **Domains** in the menu
2. Find **suryahomes.in**
3. Click **Manage** next to the domain
4. Click **DNS / Nameservers** tab

### Step 3: Add DNS Records

**Delete any existing A records for @ and www (if present)**

**Add Record 1:**
```
Type: A
Name: @
Points to: 194.238.22.213
TTL: 14400 (or leave default)
```
Click **Add Record**

**Add Record 2:**
```
Type: A
Name: www
Points to: 194.238.22.213
TTL: 14400 (or leave default)
```
Click **Add Record**

**Your DNS records should look like:**
```
Type    Name    Value               TTL
A       @       194.238.22.213      14400
A       www     194.238.22.213      14400
```

### Step 4: Save Changes

Click **Save** or **Save Changes**

---

## ⏱️ DNS PROPAGATION

**Wait Time:** 10-60 minutes (usually 15-30 minutes)

**Check DNS Propagation:**
- https://dnschecker.org/
- Enter: suryahomes.in
- Should show: 194.238.22.213

**Or check from Command Prompt:**
```cmd
nslookup suryahomes.in
```
Should return: 194.238.22.213

---

## 🧪 TEST YOUR DOMAIN

**After DNS propagates, test these URLs:**

1. http://suryahomes.in
2. http://www.suryahomes.in
3. http://194.238.22.213

All should show your Surya Homes website!

---

## 🔒 STEP 4: Install SSL Certificate (After DNS Works)

**Once your domain is working (http://suryahomes.in loads), install SSL:**

### Connect via PuTTY:
- Host: 194.238.22.213
- Username: root
- Password: K23102005ake@

### Run these commands:

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get SSL certificate
certbot --nginx -d suryahomes.in -d www.suryahomes.in
```

### Follow the prompts:

1. **Enter email address:** your-email@example.com
2. **Agree to Terms of Service:** Y
3. **Share email with EFF (optional):** Y or N
4. **Redirect HTTP to HTTPS?** → Type **2** (Yes, recommended)

**Done! Your site will have HTTPS! 🔒**

---

## 📊 CONFIGURATION SUMMARY

### Server Configuration:
```
✅ Nginx installed and configured
✅ Domain: suryahomes.in
✅ Server IP: 194.238.22.213
✅ Ports opened: 80, 443
✅ Proxy configured: localhost:3000
```

### Hostinger DNS Configuration:
```
⏳ Pending (Your action required)
   - Add A record: @ → 194.238.22.213
   - Add A record: www → 194.238.22.213
```

### SSL Certificate:
```
⏳ Pending (After DNS works)
   - Install Certbot
   - Run certbot command
```

---

## 🌐 YOUR WEBSITE URLS

### Current (Working Now):
```
http://194.238.22.213:3000  ✅ Working
http://194.238.22.213       ✅ Working (via Nginx)
```

### After DNS Setup (15-30 min):
```
http://suryahomes.in        ⏳ Pending DNS
http://www.suryahomes.in    ⏳ Pending DNS
```

### After SSL Installation:
```
https://suryahomes.in       🔒 Secure
https://www.suryahomes.in   🔒 Secure
```

---

## 📱 ALL YOUR PAGES

Once DNS is configured, these will work:

**Public Pages:**
- https://suryahomes.in
- https://suryahomes.in/marketplace
- https://suryahomes.in/list-property

**Admin Pages:**
- https://suryahomes.in/admin/login
- https://suryahomes.in/admin/dashboard
- https://suryahomes.in/admin/blog
- https://suryahomes.in/admin/properties

**User Pages:**
- https://suryahomes.in/user/dashboard
- https://suryahomes.in/user/profile

---

## 🔍 TROUBLESHOOTING

### Domain not working after 1 hour?

**Check DNS in Command Prompt:**
```cmd
nslookup suryahomes.in
```
Should show: 194.238.22.213

**If not showing correct IP:**
1. Double-check Hostinger DNS settings
2. Make sure you saved the changes
3. Wait a bit longer (can take up to 48 hours, but usually 30 min)

### SSL certificate installation fails?

**Make sure:**
1. Domain is working (http://suryahomes.in loads)
2. DNS is fully propagated
3. Ports 80 and 443 are open

**Then retry:**
```bash
certbot --nginx -d suryahomes.in -d www.suryahomes.in
```

### Website shows "Welcome to nginx" page?

**Restart Nginx:**
```bash
systemctl restart nginx
pm2 restart surya-homes
```

---

## ✅ VERIFICATION CHECKLIST

- [x] Nginx installed on server
- [x] Nginx configured for suryahomes.in
- [x] Firewall ports opened (80, 443)
- [x] Application running on PM2
- [ ] Hostinger DNS A records added
- [ ] DNS propagation complete
- [ ] Domain accessible (http://suryahomes.in)
- [ ] SSL certificate installed
- [ ] HTTPS working (https://suryahomes.in)

---

## 🎯 QUICK REFERENCE

### Hostinger DNS Settings:
```
Record 1:
Type: A
Name: @
Value: 194.238.22.213

Record 2:
Type: A
Name: www
Value: 194.238.22.213
```

### SSL Installation Command:
```bash
certbot --nginx -d suryahomes.in -d www.suryahomes.in
```

### Check Website Status:
```bash
# Via PuTTY
systemctl status nginx
pm2 list
curl http://localhost:3000
```

---

## 📞 SUPPORT LINKS

**Check DNS Propagation:**
https://dnschecker.org/

**Check SSL Status:**
https://www.ssllabs.com/ssltest/analyze.html?d=suryahomes.in

**Hostinger Support:**
https://www.hostinger.com/contact

---

## 🎉 WHAT'S DONE

✅ Your website is deployed and running
✅ Nginx is configured for suryahomes.in
✅ Server is ready for your domain
✅ Firewall is configured
✅ Everything is set up on the server side

## 🎯 WHAT YOU NEED TO DO

1. **Configure Hostinger DNS** (5 minutes)
   - Add A record: @ → 194.238.22.213
   - Add A record: www → 194.238.22.213

2. **Wait for DNS** (15-30 minutes)
   - Check: https://dnschecker.org/

3. **Install SSL** (5 minutes)
   - Run: certbot --nginx -d suryahomes.in -d www.suryahomes.in

---

## 🚀 FINAL RESULT

After completing all steps, your website will be live at:

**https://suryahomes.in** 🔒

With:
- ✅ Custom domain
- ✅ Free SSL certificate
- ✅ HTTPS security
- ✅ Professional URL
- ✅ SEO ready

---

**Go to Hostinger now and add those DNS records!** 🌐

**Need help? Just ask!**
