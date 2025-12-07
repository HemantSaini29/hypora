# Quick Deployment Checklist for hypora.in

## ✅ Pre-Deployment Checklist

- [x] Project is ready (all files updated)
- [x] Build configuration files created (vercel.json, netlify.toml)
- [x] SEO meta tags added
- [ ] Test build locally: `npm run build`
- [ ] Code pushed to GitHub

---

## 🚀 Step-by-Step: Deploy to Vercel (5 minutes)

### Step 1: Prepare Your Code
```bash
# Make sure everything is committed
git add .
git commit -m "Ready for deployment"
```

### Step 2: Push to GitHub
1. Create a new repository on GitHub (if you haven't already)
2. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/hypora-website.git
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to **https://vercel.com**
2. Click **"Sign Up"** → Use GitHub to sign in
3. Click **"Add New Project"**
4. Click **"Import"** next to your repository
5. Vercel will auto-detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **"Deploy"** (don't change any settings)
7. Wait 1-2 minutes for deployment

### Step 4: Connect Your Domain (hypora.in)

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Add your domain:
   - Type: `hypora.in` → Click Add
   - Type: `www.hypora.in` → Click Add
4. Vercel will show you DNS records to add

### Step 5: Update DNS at Your Domain Registrar

**Where did you buy hypora.in?** (GoDaddy, Namecheap, Google Domains, etc.)

1. Log into your domain registrar
2. Go to **DNS Management** or **Domain Settings**
3. Add these records:

```
Type: A
Name: @ (or leave blank)
Value: 76.76.21.21
TTL: Auto (or 3600)

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Auto (or 3600)
```

4. **Save** the DNS records
5. Wait 5-30 minutes for DNS to propagate

### Step 6: Verify

1. Check Vercel dashboard - it will show "Valid Configuration" when DNS is correct
2. Visit **https://hypora.in** (should work!)
3. Visit **https://www.hypora.in** (should redirect to hypora.in)

---

## 🎉 You're Live!

Your website is now live at **https://hypora.in**

### What Happens Next?

- ✅ Every time you push code to GitHub, Vercel automatically redeploys
- ✅ Free SSL certificate (HTTPS) is automatic
- ✅ Global CDN for fast loading worldwide
- ✅ Free tier includes everything you need

---

## 🔧 Troubleshooting

**DNS not working?**
- Wait up to 48 hours (usually 5-30 minutes)
- Check DNS propagation: https://dnschecker.org
- Make sure you removed old DNS records

**Build failing?**
- Check build logs in Vercel dashboard
- Make sure all dependencies are in package.json
- Run `npm run build` locally to test

**Need help?**
- Vercel docs: https://vercel.com/docs
- Check DEPLOYMENT.md for more details

---

## 📧 Contact Info on Site

Your contact details are already on the website:
- Email: hemant.hypora@gmail.com
- Phone: +91 9899113951

These are clickable links in the Footer and Contact sections.
