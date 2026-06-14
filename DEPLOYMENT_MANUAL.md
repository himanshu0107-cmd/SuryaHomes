# ✅ DEPLOYMENT READY - Step-by-Step Guide

## 🎯 Current Status

✅ **Build Completed Successfully**
- All 22 routes compiled and optimized
- No errors or warnings
- Production-ready package created

✅ **Local Testing Passed**
- Website running on localhost:3000
- All features working properly
- Homepage displays correctly
- Navigation functioning

📦 **Deployment Package Ready**
- File: `deploy-latest.tar.gz` (98.52 MB)
- Contains: .next, public, package.json, package-lock.json, next.config.ts, .env.production
- Location: `d:\Desktop\SuryaHomes\deploy-latest.tar.gz`

---

## 🚀 Manual Deployment Steps

### Using WinSCP (Recommended for Windows)

1. **Download WinSCP**: https://winscp.net/eng/download.php
   - Get "WinSCP Portable" or installer version

2. **Connect to Server**:
   - Host: `194.238.22.213`
   - Username: `root`
   - Password: *[Your server password]*
   - Protocol: SCP
   - Port: 22

3. **Navigate on Server**: `/var/www/surya-homes/`

4. **Upload Files**:
   - Drag and drop from Windows to server:
     - `.next/` folder
     - `public/` folder
     - `package.json`
     - `package-lock.json`
     - `next.config.ts`
     - `.env.production`

---

### Using PuTTY + Command Line (Advanced)

#### Step 1: Connect via PuTTY
1. Download PuTTY: https://www.putty.org/
2. Launch PuTTY
3. Enter:
   - Host Name: `194.238.22.213`
   - Port: `22`
   - Connection type: SSH
4. Click "Open"
5. Login as: `root`
6. Password: *[Your server password]*

#### Step 2: Prepare Server
```bash
# Navigate to deployment directory
cd /var/www/surya-homes

# Stop the current application
pm2 stop surya-homes

# Backup current deployment (optional but recommended)
mkdir -p backups
tar -czf backups/backup-$(date +%Y%m%d_%H%M%S).tar.gz .next public 2>/dev/null || true
```

#### Step 3: Upload Package via SCP (from Windows Command Prompt)
Open Windows Command Prompt or PowerShell:
```powershell
# Using pscp.exe (comes with PuTTY)
pscp.exe -P 22 "d:\Desktop\SuryaHomes\deploy-latest.tar.gz" root@194.238.22.213:/tmp/

# Or using scp if you have it installed
scp -P 22 "d:\Desktop\SuryaHomes\deploy-latest.tar.gz" root@194.238.22.213:/tmp/
```

#### Step 4: Deploy on Server (in PuTTY terminal)
```bash
cd /var/www/surya-homes

# Extract the new build
tar -xzf /tmp/deploy-latest.tar.gz

# Clean up upload
rm /tmp/deploy-latest.tar.gz

# Install dependencies (production only)
npm ci --omit=dev

# Start the application
pm2 start npm --name "surya-homes" -- start

# Save PM2 configuration
pm2 save

# Verify it's running
pm2 status

# Check logs
pm2 logs surya-homes --lines 50
```

---

## ✅ Post-Deployment Verification

### Test the Website

1. **Access your server**:
   ```
   http://194.238.22.213:3000
   ```

2. **Verify Features**:
   - [ ] Homepage loads
   - [ ] Properties display correctly
   - [ ] Navigation works
   - [ ] Blog section visible
   - [ ] Admin panel accessible (/admin/login)
   - [ ] WhatsApp button functional
   - [ ] Newsletter subscription form works

3. **Check Server Status**:
   ```bash
   # In PuTTY terminal
   pm2 status
   pm2 logs surya-homes
   ```

4. **Monitor Resources**:
   ```bash
   top
   df -h
   free -h
   ```

---

## 🌐 Domain Configuration

### For suryahomes.in

Once deployment is verified working, update DNS:

1. Go to your domain registrar (Hostinger, GoDaddy, etc.)
2. Find DNS settings for `suryahomes.in`
3. Update/Add A record:
   - Host: `@` (or root)
   - Type: `A`
   - Value: `194.238.22.213`
4. Update/Add www record:
   - Host: `www`
   - Type: `A`
   - Value: `194.238.22.213`
5. Wait 10-60 minutes for DNS propagation

---

## 🆘 Troubleshooting

### Website Not Accessible
```bash
# Check if port 3000 is open
netstat -tlnp | grep 3000

# Check firewall
sudo ufw status
sudo ufw allow 3000/tcp

# Check PM2 status
pm2 status
pm2 logs surya-homes
```

### Application Crashes
```bash
# View detailed logs
pm2 logs surya-homes --err

# Restart application
pm2 restart surya-homes

# Check Node.js version
node --version

# Check disk space
df -h
```

### Dependencies Issues
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm ci --omit=dev

# Clear npm cache
npm cache clean --force

# Restart
pm2 restart surya-homes
```

---

## 📊 Server Information

- **IP Address**: 194.238.22.213
- **User**: root
- **Application Path**: /var/www/surya-homes
- **Port**: 3000
- **Process Manager**: PM2
- **Node.js**: v20.20.2
- **Database**: None (static content + client-side)

---

## 🔄 Rollback (If Needed)

```bash
cd /var/www/surya-homes

# List backups
ls -lh backups/

# Restore from backup
tar -xzf backups/backup-20250527_120000.tar.gz

# Restart
pm2 restart surya-homes
```

---

## 📞 Support

If you encounter any issues:

1. Check the logs: `pm2 logs surya-homes`
2. Verify server connectivity: `ping 194.238.22.213`
3. Check disk space: `df -h`
4. Verify Node.js: `node --version`
5. Check port: `netstat -tlnp | grep 3000`

---

## ✨ Summary

**Your Surya Homes website is production-ready!**

- ✅ Code compiled and tested
- ✅ Build optimized for production
- ✅ Package prepared for deployment
- ✅ All features verified
- ✅ Deployment guide provided

**Next Step**: Deploy using WinSCP or command line following the steps above.

**Timeline**: 
- Upload: 5-10 minutes
- Installation: 2-5 minutes
- Total: 15 minutes to live!

🎉 **Your website will be live soon!**
