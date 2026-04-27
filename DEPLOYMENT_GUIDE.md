# Deployment Guide - PDF Reader to pdf-reader.skylerart.work

## Quick Start - Choose Your Platform

### Platform Comparison

| Platform | Setup Time | Monthly Cost | Difficulty | Recommendation |
|----------|-----------|--------------|-----------|---|
| **Vercel** | 5 min | Free | Very Easy | Best - Most streamlined |
| **Netlify** | 5 min | Free | Very Easy | Great alternative |
| **AWS S3 + CloudFront** | 30 min | ~$1-5 | Medium | If you're AWS-focused |
| **Existing Host** | 1 hour | Included | Hard | If hosting already set up |

---

## Option 1: Vercel Deployment (RECOMMENDED)

### 1.1 Prerequisites
- Vercel account (free at https://vercel.com)
- GitHub account with this repo pushed to it

### 1.2 Deployment Steps

**Step 1: Connect GitHub**
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Authorize Vercel to access your GitHub
4. Select the pdf-reader repository

**Step 2: Configure Project**
```
Project Name: pdf-reader
Framework: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

**Step 3: Set Environment Variables**
Click "Environment Variables" and add:
```
VITE_SUPABASE_URL = https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY = xxxxxxxxxx
```

**Step 4: Deploy**
1. Click "Deploy"
2. Wait for build to complete
3. Your app is now live at `pdf-reader-xxxxx.vercel.app`

### 1.3 Add Custom Domain

1. Go to Project Settings → Domains
2. Click "Add Domain"
3. Enter: `pdf-reader.skylerart.work`
4. Choose your domain registrar below for DNS setup

### 1.4 DNS Configuration

**For GoDaddy:**
1. Log in to GoDaddy account
2. Go to My Products → Domains
3. Click "Manage DNS" for skylerart.work
4. Add CNAME record:
   - Name: `pdf-reader`
   - Type: `CNAME`
   - Value: `cname.vercel.com`
   - TTL: 3600

**For Namecheap:**
1. Go to Dashboard → Domain List
2. Click "Manage" for skylerart.work
3. Go to Advanced DNS tab
4. Add CNAME record:
   - Host: `pdf-reader`
   - Type: `CNAME`
   - Value: `cname.vercel.com`
   - TTL: 3600

**For CloudFlare:**
1. Go to your domain's DNS settings
2. Click "Add Record"
3. Type: CNAME
4. Name: `pdf-reader`
5. Target: `cname.vercel.com`
6. Proxy: DNS only

**For AWS Route53:**
1. Go to Route53 → Hosted Zones
2. Select skylerart.work
3. Create Record:
   - Name: `pdf-reader.skylerart.work`
   - Type: CNAME
   - Value: `cname.vercel.com`

**Verify DNS (wait 5-15 minutes for propagation):**
```bash
nslookup pdf-reader.skylerart.work
# Should show: cname.vercel.com
```

### 1.5 SSL Certificate
- Automatically provisioned by Vercel
- Valid within 5 minutes of DNS setup
- Verifies at: https://pdf-reader.skylerart.work

### 1.6 Automatic Deployments
```bash
# Push to GitHub and Vercel automatically deploys
git add .
git commit -m "Update PDF reader"
git push origin main
```

---

## Option 2: Netlify Deployment

### 2.1 Prerequisites
- Netlify account (free at https://netlify.com)
- GitHub account

### 2.2 Deployment Steps

**Step 1: Connect GitHub**
1. Go to https://app.netlify.com
2. Click "New site from Git"
3. Select GitHub
4. Authorize and choose the pdf-reader repo

**Step 2: Build Settings**
```
Build command: npm run build
Publish directory: dist
```

**Step 3: Environment Variables**
Go to Site Settings → Build & Deploy → Environment
```
VITE_SUPABASE_URL = https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY = xxxxxxxxxx
```

**Step 4: Deploy**
Click Deploy and wait for build to complete

### 2.3 Add Custom Domain
1. Go to Site Settings → Domain Management
2. Click "Add custom domain"
3. Enter: `pdf-reader.skylerart.work`
4. Follow same DNS steps as Vercel above (use Netlify's nameservers)

---

## Option 3: AWS S3 + CloudFront

### 3.1 Prerequisites
- AWS account
- AWS CLI installed: `brew install awscli` (macOS) or `choco install awscliv2` (Windows)

### 3.2 Setup Steps

**Step 1: Create S3 Bucket**
```bash
aws s3api create-bucket \
  --bucket pdf-reader-skylerart-work \
  --region us-east-1
```

**Step 2: Build Project**
```bash
npm run build
```

**Step 3: Upload to S3**
```bash
aws s3 sync dist/ s3://pdf-reader-skylerart-work/ \
  --delete \
  --cache-control "public, max-age=3600"
```

**Step 4: Create CloudFront Distribution**
1. Go to AWS CloudFront Console
2. Click "Create distribution"
3. Origin: `pdf-reader-skylerart-work.s3.amazonaws.com`
4. Default Root Object: `index.html`
5. Create distribution

**Step 5: Configure Custom Domain**
1. In CloudFront distribution settings
2. Alternate domain names: `pdf-reader.skylerart.work`
3. Use same DNS setup as Vercel

**Step 6: Set Up Continuous Deployment**
```bash
# Create deploy script: deploy.sh
#!/bin/bash
npm run build
aws s3 sync dist/ s3://pdf-reader-skylerart-work/ --delete
aws cloudfront create-invalidation --distribution-id E1234EXAMPLE --paths "/*"
```

Make it executable:
```bash
chmod +x deploy.sh
./deploy.sh  # Run to deploy
```

---

## Option 4: Your Existing Host

### 4.1 If Using cPanel/Shared Hosting

**Step 1: Upload Files**
1. FTP into your hosting account
2. Create directory: `/public_html/pdf-reader/`
3. Upload files from `dist/` folder

**Step 2: Create Subdomain**
1. Go to cPanel → Addon Domains or Subdomains
2. Create subdomain: `pdf-reader` for `skylerart.work`
3. Set root directory to `/public_html/pdf-reader/`

**Step 3: .htaccess Configuration**
Create `/public_html/pdf-reader/.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 1 hour"
  ExpiresByType application/pdf "access plus 24 hours"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
</IfModule>
```

### 4.2 If Using Dedicated Server

**Step 1: Build on Server**
```bash
ssh user@your-server.com
cd /var/www/skylerart.work
mkdir pdf-reader
cd pdf-reader
git clone https://github.com/yourusername/pdf-reader.git .
npm install
npm run build
```

**Step 2: Configure Nginx**
Create `/etc/nginx/sites-available/pdf-reader.conf`:
```nginx
server {
    listen 443 ssl http2;
    server_name pdf-reader.skylerart.work;

    ssl_certificate /etc/letsencrypt/live/skylerart.work/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/skylerart.work/privkey.pem;

    root /var/www/skylerart.work/pdf-reader/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(pdf)$ {
        expires 24h;
        add_header Cache-Control "public, immutable";
    }

    location ~* \.(js|css|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    error_page 404 /index.html;
}

server {
    listen 80;
    server_name pdf-reader.skylerart.work;
    return 301 https://$server_name$request_uri;
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/pdf-reader.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

**Step 3: SSL Certificate**
```bash
sudo certbot certonly -d pdf-reader.skylerart.work \
  --webroot \
  -w /var/www/skylerart.work/pdf-reader/dist
```

---

## Post-Deployment Verification

### 1. Test in Browser
```bash
# Open in browser
https://pdf-reader.skylerart.work

# Verify:
- Page loads without errors
- PDF displays correctly
- Zoom controls work
- Download button functions
- Mobile responsive
```

### 2. Check Performance
```bash
# Use Google PageSpeed Insights
https://pagespeed.web.dev/

# Run Lighthouse locally
npm install -g lighthouse
lighthouse https://pdf-reader.skylerart.work
```

### 3. Verify HTTPS
```bash
# Check SSL certificate
echo | openssl s_client -servername pdf-reader.skylerart.work -connect pdf-reader.skylerart.work:443 2>/dev/null | openssl x509 -noout -dates

# Should show valid dates
notBefore=...
notAfter=...
```

### 4. Check Browser Console
1. Open https://pdf-reader.skylerart.work
2. Press F12 to open DevTools
3. Check Console tab for errors
4. Check Network tab for failed requests

### 5. Monitor Logs (Vercel/Netlify)
- Vercel: https://vercel.com/dashboard → pdf-reader → Deployments
- Netlify: https://app.netlify.com → pdf-reader → Deploys

---

## Continuous Deployment Setup

### GitHub Actions (for any host)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      
      - name: Deploy to Vercel
        uses: BetaHuhn/deploy-to-vercel-action@v1
        with:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
          VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
          VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Troubleshooting Deployments

### "Build failed"
```bash
# Check locally
npm run build
npm run typecheck
npm run lint
```

### "PDF not found"
- Verify file in `public/Lucid_Dreaming_in_Troubled_Times.pdf`
- Check case sensitivity (Linux is case-sensitive)
- Verify deployment uploaded `public/` folder

### "Styles not loading"
- Check that `dist/assets/` has CSS files
- Verify no build errors in deployment logs
- Clear browser cache: Ctrl+Shift+Del

### "Domain not working"
```bash
# Check DNS propagation
nslookup pdf-reader.skylerart.work
dig pdf-reader.skylerart.work

# Should return IP of your hosting provider
```

---

## Rollback Procedure

### If Something Goes Wrong

**Vercel:**
1. Go to Deployments tab
2. Click on previous working deployment
3. Click "Promote to Production"

**Netlify:**
1. Go to Deploys tab
2. Find previous working build
3. Click "Publish deploy"

**Git Rollback:**
```bash
git log --oneline  # Find previous commit
git revert <commit-hash>
git push origin main  # Auto-deploys
```

---

## Next Steps

1. **Choose a platform** from the options above
2. **Follow the deployment steps** for your chosen platform
3. **Verify the deployment** using the verification checklist
4. **Monitor for 48 hours** for any issues
5. **Set up automatic updates** if applicable

Need help? Check the platform-specific documentation or contact their support.
