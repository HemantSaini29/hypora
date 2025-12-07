# Deployment Guide for Hypora Website

## Quick Start - Recommended: Vercel (Easiest & Free)

### Option 1: Deploy to Vercel (Recommended)

**Steps:**

1. **Build your project locally first (to test):**
   ```bash
   npm run build
   ```

2. **Push your code to GitHub:**
   - Create a GitHub repository
   - Push your code:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git remote add origin https://github.com/YOUR_USERNAME/hypora-website.git
     git push -u origin main
     ```

3. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

4. **Connect your domain (hypora.in):**
   - In Vercel dashboard, go to your project → Settings → Domains
   - Add your domain: `hypora.in` and `www.hypora.in`
   - Vercel will provide DNS records to add:
     - Type: A record → Value: 76.76.21.21
     - Type: CNAME for www → Value: cname.vercel-dns.com
   - Add these DNS records in your domain registrar (where you bought hypora.in)
   - Wait for DNS propagation (5-30 minutes)

---

### Option 2: Deploy to Netlify (Also Easy & Free)

**Steps:**

1. **Build your project:**
   ```bash
   npm run build
   ```

2. **Push to GitHub** (same as above)

3. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Build settings (auto-detected):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

4. **Connect your domain:**
   - Go to Site settings → Domain management
   - Add custom domain: `hypora.in`
   - Netlify will provide DNS records:
     - Type: A record → Value: 75.2.60.5
     - Type: CNAME for www → Value: your-site.netlify.app
   - Add these in your domain registrar
   - Wait for DNS propagation

---

### Option 3: Deploy to Cloudflare Pages (Free & Fast)

**Steps:**

1. **Push to GitHub** (same as above)

2. **Deploy to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to Pages → Create a project
   - Connect your GitHub repository
   - Build settings:
     - Framework preset: Vite
     - Build command: `npm run build`
     - Build output directory: `dist`
   - Click "Save and Deploy"

3. **Connect your domain:**
   - In Pages project → Custom domains
   - Add `hypora.in` and `www.hypora.in`
   - Cloudflare will automatically configure DNS if your domain is on Cloudflare

---

## Domain Configuration

### If your domain is registered with:
- **GoDaddy, Namecheap, Google Domains, etc.:**
  - Go to your domain registrar's DNS settings
  - Add the DNS records provided by your hosting platform (Vercel/Netlify/Cloudflare)
  - Wait 5-30 minutes for DNS propagation

### DNS Records to Add:

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Netlify:**
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site-name.netlify.app
```

---

## Testing Your Build Locally

Before deploying, test your production build:

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

Visit `http://localhost:4173` to see how it will look in production.

---

## Important Notes

1. **Base URL:** Your site should work fine with the default settings. If you need a custom base path, update `vite.config.js`.

2. **Environment Variables:** If you add any API keys or environment variables later, add them in your hosting platform's dashboard.

3. **HTTPS:** All recommended platforms (Vercel, Netlify, Cloudflare) provide free SSL certificates automatically.

4. **Custom 404 Page:** You can add a `404.html` in your `public` folder if needed.

---

## Recommended: Vercel

**Why Vercel?**
- ✅ Easiest setup
- ✅ Automatic deployments on git push
- ✅ Free SSL certificate
- ✅ Fast global CDN
- ✅ Great for React/Vite projects
- ✅ Free tier is generous

---

## Need Help?

If you encounter any issues:
1. Check the build logs in your hosting platform
2. Make sure all dependencies are in `package.json`
3. Verify your `vite.config.js` is correct
4. Check that `dist` folder is being generated after `npm run build`
