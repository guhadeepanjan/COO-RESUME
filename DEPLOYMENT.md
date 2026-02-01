# Deployment Guide

Complete instructions for deploying your professional portfolio website.

## Table of Contents
1. [GitHub Pages Deployment](#github-pages-deployment)
2. [Custom Domain Setup](#custom-domain-setup)
3. [Alternative Hosting Options](#alternative-hosting-options)
4. [Pre-Deployment Checklist](#pre-deployment-checklist)

---

## GitHub Pages Deployment

GitHub Pages is the recommended hosting solution - it's free, reliable, and easy to set up.

### Step 1: Create GitHub Account
If you don't have one:
1. Go to [github.com](https://github.com)
2. Click "Sign Up"
3. Follow the registration process

### Step 2: Create New Repository

1. Click the "+" icon in top-right corner
2. Select "New repository"
3. Repository settings:
   - **Name**: `your-name-portfolio` (or any name you prefer)
   - **Description**: "Professional portfolio website"
   - **Public**: Select "Public" (required for free GitHub Pages)
   - **Initialize**: Do NOT check "Add a README file"
4. Click "Create repository"

### Step 3: Upload Your Files

#### Option A: Via GitHub Web Interface (Easiest)

1. On your repository page, click "uploading an existing file"
2. Drag and drop ALL your website files:
   - `index.html`
   - `css/` folder with `style.css`
   - `js/` folder with `main.js`
   - `assets/` folder with your photos and resume
   - `README.md`
3. Add commit message: "Initial website deployment"
4. Click "Commit changes"

#### Option B: Via Git Command Line

```bash
# Navigate to your website folder
cd /path/to/your/website

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial website deployment"

# Add remote repository (replace with your URL)
git remote add origin https://github.com/yourusername/your-repo-name.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section (in left sidebar under "Code and automation")
4. Under "Source":
   - Select "Deploy from a branch"
   - Branch: `main`
   - Folder: `/ (root)`
5. Click "Save"

### Step 5: Wait for Deployment

- GitHub will build your site (takes 1-5 minutes)
- Refresh the Settings > Pages section
- You'll see: "Your site is live at https://yourusername.github.io/your-repo-name/"
- Click the link to view your website!

### Step 6: Update DNS (If Using Custom Domain)

See [Custom Domain Setup](#custom-domain-setup) below.

---

## Custom Domain Setup

To use your own domain (e.g., `www.deepanjanguha.com`):

### Step 1: Configure GitHub Pages

1. In repository Settings > Pages
2. Under "Custom domain", enter your domain: `www.deepanjanguha.com`
3. Click "Save"
4. Check "Enforce HTTPS" (after DNS propagates)

### Step 2: Configure DNS at Your Domain Provider

Add these DNS records at your domain registrar (GoDaddy, Namecheap, etc.):

#### For www subdomain (Recommended):
```
Type: CNAME
Name: www
Value: yourusername.github.io
TTL: 3600
```

#### For apex domain (optional):
```
Type: A
Name: @
Value: 185.199.108.153
TTL: 3600

Type: A
Name: @
Value: 185.199.109.153
TTL: 3600

Type: A
Name: @
Value: 185.199.110.153
TTL: 3600

Type: A
Name: @
Value: 185.199.111.153
TTL: 3600
```

### Step 3: Wait for DNS Propagation

- DNS changes take 1-48 hours to propagate
- Check status at: [whatsmydns.net](https://www.whatsmydns.net/)
- Enter your domain to see if DNS has propagated globally

### Step 4: Enable HTTPS

Once DNS propagates:
1. Go back to Settings > Pages
2. Check "Enforce HTTPS"
3. Your site will now use HTTPS

---

## Alternative Hosting Options

### Option 1: Netlify (Recommended Alternative)

**Pros**: Free, automatic HTTPS, continuous deployment, custom domains

1. Go to [netlify.com](https://www.netlify.com)
2. Sign up (can use GitHub account)
3. Click "Add new site" > "Deploy manually"
4. Drag your website folder to upload
5. Your site is live instantly!
6. For custom domain:
   - Go to Domain settings
   - Add custom domain
   - Follow DNS configuration instructions

**Automatic GitHub Deployment**:
1. Connect your GitHub repository
2. Select your repository
3. Click "Deploy site"
4. Netlify auto-deploys on every push to main branch

### Option 2: Vercel

**Pros**: Free, very fast CDN, automatic HTTPS

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Your site is live!

### Option 3: AWS S3 + CloudFront

**Pros**: Highly scalable, AWS infrastructure

**Steps**:
1. Create S3 bucket
2. Enable static website hosting
3. Upload files
4. Configure CloudFront for HTTPS
5. Point domain to CloudFront distribution

**Cost**: ~$1-5/month depending on traffic

### Option 4: Traditional Web Hosting

Any shared hosting provider works:
- **Bluehost**, **HostGator**, **SiteGround**, etc.
- Upload files via FTP to `public_html/` folder
- Your domain is automatically configured

---

## Pre-Deployment Checklist

Before deploying, ensure:

### Content
- [ ] All personal information is correct
- [ ] Email address is accurate
- [ ] Phone number is current
- [ ] LinkedIn URL is correct
- [ ] Professional photo is high quality
- [ ] Resume PDF is latest version

### Testing
- [ ] Test all navigation links
- [ ] Test all external links (LinkedIn, email, etc.)
- [ ] Check on desktop browser
- [ ] Check on mobile device
- [ ] Test all buttons and interactions
- [ ] Verify images load correctly
- [ ] Check for typos and grammar

### Files
- [ ] `index.html` is in root directory
- [ ] `css/style.css` exists
- [ ] `js/main.js` exists
- [ ] `assets/headshot.jpg` or `.png` exists
- [ ] `assets/resume.pdf` exists (optional)
- [ ] All file names are correct (case-sensitive)

### SEO & Meta
- [ ] Page title is professional
- [ ] Meta description is compelling
- [ ] All images have alt text
- [ ] Social media meta tags (optional)

### Performance
- [ ] Images are optimized (not too large)
- [ ] Resume PDF is under 5MB
- [ ] Test page load speed

---

## Post-Deployment Actions

### 1. Test Your Website
- Visit your live URL
- Test on multiple devices:
  - Desktop (Windows, Mac)
  - Mobile (iOS, Android)
  - Tablet
- Test in multiple browsers:
  - Chrome
  - Firefox
  - Safari
  - Edge

### 2. Share Your Website

Add your URL to:
- [ ] LinkedIn profile (Website section)
- [ ] Email signature
- [ ] Business cards
- [ ] Resume (as website link)
- [ ] Cover letters

### 3. Monitor and Update

Set reminders to:
- Update content regularly (quarterly)
- Add new achievements
- Refresh certifications
- Update resume PDF
- Check for broken links

---

## Troubleshooting

### Website Not Loading
1. Wait 5-10 minutes after deployment
2. Clear browser cache (Ctrl+Shift+Delete / Cmd+Shift+Delete)
3. Try incognito/private browsing mode
4. Check GitHub Pages status in Settings

### Images Not Showing
1. Verify file exists in `assets/` folder
2. Check file name matches exactly (case-sensitive)
3. Check file extension (`.jpg` vs `.JPG`)
4. Try re-uploading the image

### Custom Domain Not Working
1. Verify DNS records are correct
2. Wait 24-48 hours for DNS propagation
3. Check DNS propagation status
4. Ensure CNAME file exists in repository
5. Try clearing DNS cache on your computer

### Style Not Loading
1. Check file path in HTML: `<link rel="stylesheet" href="css/style.css">`
2. Verify `style.css` is in `css/` folder
3. Check for CSS syntax errors
4. Clear browser cache

### JavaScript Not Working
1. Check browser console for errors (F12)
2. Verify `main.js` is in `js/` folder
3. Check script tag in HTML: `<script src="js/main.js"></script>`
4. Ensure JavaScript is enabled in browser

---

## Updating Your Website

### Via GitHub Web Interface
1. Navigate to the file you want to edit
2. Click the pencil icon (Edit)
3. Make your changes
4. Click "Commit changes"
5. Wait 1-2 minutes for deployment

### Via Git Command Line
```bash
# Make your changes to files
# Then commit and push:

git add .
git commit -m "Description of changes"
git push
```

Website updates automatically after each push!

---

## Security Best Practices

1. **Never commit sensitive information**:
   - Don't include personal documents
   - Don't share passwords or API keys
   - Keep `.env` files out of repository

2. **Keep dependencies updated**:
   - Periodically review and update code
   - Check for security advisories

3. **Use HTTPS**:
   - Always enable HTTPS (free with GitHub Pages)
   - Enforce HTTPS in settings

4. **Monitor your site**:
   - Check for uptime issues
   - Monitor for unauthorized changes

---

## Getting Help

### Resources
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Netlify Documentation](https://docs.netlify.com/)
- [Web.dev - Performance](https://web.dev/performance/)

### Support
- GitHub Community: [github.community](https://github.community)
- Stack Overflow: Tag questions with `github-pages`

---

## Success Metrics

Track your website's impact:

- [ ] Website loads in under 3 seconds
- [ ] Mobile-friendly (test with Google Mobile-Friendly Test)
- [ ] Professional appearance on all devices
- [ ] All links working correctly
- [ ] Receiving recruiter inquiries
- [ ] Positive feedback from contacts

---

**Congratulations on deploying your professional portfolio!** 🎉

Your website is now live and ready to impress recruiters and potential employers.
