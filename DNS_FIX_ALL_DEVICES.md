# DNS Cache Fix Guide for All Devices

## Problem
Some devices still see old IP (2.57.91.91) instead of new IP (194.238.22.213)

## Quick Fix - Use www subdomain (Works on ALL devices NOW)
**http://www.suryahomes.in** ✓

---

## Fix DNS Cache by Device:

### Android Phones
1. **Turn Airplane Mode ON** → Wait 10 seconds → **Turn OFF**
2. Or: Settings → Apps → Chrome/Browser → Clear Cache
3. Or: Settings → Network → Private DNS → Use `dns.google` or `one.one.one.one`

### iPhone/iPad
1. **Turn Airplane Mode ON** → Wait 10 seconds → **Turn OFF**
2. Or: Settings → Safari → Clear History and Website Data
3. Or: Settings → Wi-Fi → Tap (i) → Configure DNS → Manual → Add `1.1.1.1`

### Windows PC
```bash
ipconfig /flushdns
```

### Mac
```bash
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

### Linux
```bash
sudo systemd-resolve --flush-caches
```

### Router (Affects all devices on WiFi)
1. Restart your WiFi router
2. Or: Router settings → DNS → Change to `8.8.8.8` and `1.1.1.1`

---

## Why This Happens
- DNS TTL was 600 seconds (10 minutes)
- ISPs and mobile carriers cache DNS aggressively (2-24 hours)
- Each device has its own DNS cache

## Timeline
- ✓ **Now**: www.suryahomes.in works everywhere
- ⏱ **2-4 hours**: Most devices will auto-update
- ⏱ **24 hours**: 100% global propagation

## Verify DNS Resolution
```bash
nslookup suryahomes.in 8.8.8.8
```
Should show: **194.238.22.213**

---

## Temporary Solution (Works NOW on all devices)
Use: **http://www.suryahomes.in**
