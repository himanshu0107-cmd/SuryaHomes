# Surya Homes - Deployment Guide

## ✅ Build Status: SUCCESS
Your project compiles successfully with no errors!

---

## 🚀 Option 1: Deploy to Vercel (RECOMMENDED - FREE)

### Why Vercel?
- ✅ Built specifically for Next.js
- ✅ Automatic deployments from Git
- ✅ Free SSL certificate
- ✅ Global CDN
- ✅ Zero configuration needed
- ✅ FREE for personal/commercial projects

### Steps:

#### 1. Push to GitHub
```bash
cd d:\Desktop\SuryaHomes
git init
git add .
git commit -m "Initial commit - Surya Homes"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/surya-homes.git
git push -u origin main
```

#### 2. Deploy to Vercel
1. Go to https://vercel.com/signup
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your `surya-homes` repository
5. Click "Deploy" (no configuration needed!)
6. Wait 2-3 minutes ⏱️
7. Your site is LIVE! 🎉

#### 3. Connect Your GoDaddy Domain
1. In Vercel dashboard, go to your project → Settings → Domains
2. Add your domain: `www.suryahomes.com`
3. Vercel will show you DNS records
4. Go to GoDaddy DNS settings
5. Add these records:
   - Type: `CNAME`, Name: `www`, Value: `cname.vercel-dns.com`
   - Type: `A`, Name: `@`, Value: `76.76.21.21`
6. Wait 10-60 minutes for DNS propagation
7. Done! Your site is live on your domain 🌐

---

## 🌐 Option 2: Deploy to Hostinger

### Requirements:
- Hostinger Premium or Business plan (supports Node.js)
- SSH access enabled

### Steps:

#### 1. Build Your Project Locally
```bash
npm run build
```

#### 2. Upload via FTP/SFTP
- Host: Your Hostinger server IP
- Username: Your hosting username
- Password: Your hosting password
- Upload these folders/files:
  - `.next/` folder
  - `public/` folder
  - `package.json`
  - `next.config.ts`
  - `node_modules/` (or run `npm install` on server)

#### 3. SSH into Hostinger
```bash
ssh username@your-server-ip
cd public_html
npm install --production
npm start
```

#### 4. Setup PM2 (Process Manager)
```bash
npm install -g pm2
pm2 start npm --name "surya-homes" -- start
pm2 save
pm2 startup
```

#### 5. Configure Domain
- In Hostinger panel, point your domain to the Node.js app
- Enable SSL certificate (free with Hostinger)

---

## 📋 Pre-Deployment Checklist

✅ Project builds successfully (`npm run build`)
✅ All dependencies installed
✅ Environment variables configured
✅ Images optimized
✅ No console errors
✅ Mobile responsive
✅ SEO metadata added
✅ Favicon configured

---

## 🔧 Environment Variables to Set

When deploying, add these environment variables:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

**On Vercel:** Settings → Environment Variables
**On Hostinger:** Create `.env.production` file

---

## 🎯 Recommended: Vercel + GoDaddy Domain

**Best Setup:**
1. Host website on Vercel (FREE, fast, optimized)
2. Keep domain registered on GoDaddy
3. Point GoDaddy DNS to Vercel
4. Get free SSL, CDN, and automatic deployments

**Cost:** $0/month for hosting + your domain renewal fee

---

## 📱 After Deployment

1. Test all pages and features
2. Update WhatsApp number in code if needed
3. Submit sitemap to Google Search Console
4. Setup Google Analytics (optional)
5. Monitor performance with Vercel Analytics

---

## 🆘 Need Help?

**Vercel Support:** https://vercel.com/support
**Hostinger Support:** https://www.hostinger.com/contact

---

## 🎉 Your Site Will Be Live At:

- **Vercel:** `https://surya-homes.vercel.app` (auto-generated)
- **Custom Domain:** `https://www.yourdomain.com` (after DNS setup)

**Deployment Time:** 5-10 minutes on Vercel, 30-60 minutes on Hostinger

Good luck! 🚀
