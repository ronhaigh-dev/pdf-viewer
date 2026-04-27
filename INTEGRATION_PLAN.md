# PDF Reader Integration Plan for www.skylerart.work

## 1. Technical Assessment (ACTION REQUIRED - YOU MUST COMPLETE THIS)

### Current Website Analysis
Before integration, you need to document:

**1.1 Existing Website Architecture**
- [ ] What framework is www.skylerart.work built with? (Next.js, Astro, static HTML, etc.)
- [ ] What's the current Node version and package manager (npm/yarn/pnpm)?
- [ ] Are there existing build tools? (Webpack, Rollup, Vite, etc.)
- [ ] How is the site currently hosted? (Vercel, Netlify, AWS, etc.)
- [ ] Are there existing package.json conflicts with our dependencies?

**1.2 Dependency Compatibility Check**
```bash
# Run this on www.skylerart.work to check for conflicts
npm ls react react-dom pdfjs-dist
```

### Potential Issues & Solutions

| Issue | Risk | Solution |
|-------|------|----------|
| React version mismatch | High | Pin compatible versions in integration |
| Multiple Vite instances | Medium | Use single Vite config or subdomain approach |
| PDF.js worker path conflicts | Medium | Configure worker path explicitly |
| Tailwind CSS conflicts | Low | Use CSS modules or namespace classes |
| Existing icon library | Low | Coexist with Lucide or replace selectively |

---

## 2. Integration Approach Recommendation

### Option A: Subdomain (RECOMMENDED for clean separation)
```
www.skylerart.work → Main site
pdf-reader.skylerart.work → PDF Reader app
```
**Pros:** No code conflicts, independent deployments, clean separation
**Cons:** Requires subdomain setup, separate hosting consideration
**Best for:** Production environment with resource separation

### Option B: Subdirectory Integration
```
www.skylerart.work/pdf-reader/ → PDF Reader
```
**Pros:** Single domain, simpler DNS
**Cons:** Requires monorepo setup or careful build integration
**Best for:** If you want everything under one domain

### Option C: Embedded Component
```
Integrate PDF reader as a component within existing site
```
**Pros:** Full integration, single deployable
**Cons:** Highest complexity, most potential conflicts
**Best for:** If you control the existing site's codebase

---

## 3. Recommended Integration: Subdomain Approach

### 3.1 Domain Configuration (DNS)
Add to your DNS provider:

```dns
; Type: A Record
pdf-reader.skylerart.work  A  [Your_Hosting_Provider_IP]

; OR for CNAME (if using Vercel/Netlify)
pdf-reader.skylerart.work  CNAME  [your-hosting-domain].vercel.app
```

### 3.2 SSL Certificate
- **Automatic:** Use wildcard SSL from your hosting provider
- **Manual:** Install Let's Encrypt wildcard cert for `*.skylerart.work`
- **Verify:** `openssl s_client -connect pdf-reader.skylerart.work:443`

### 3.3 Directory Structure
```
skylerart.work/
├── www/                          # Main website
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
└── pdf-reader/                   # PDF Reader (this project)
    ├── public/
    ├── src/
    ├── package.json
    └── vite.config.ts
```

---

## 4. Implementation Steps

### Step 1: Verify Current Project Dependencies
```bash
cd /path/to/pdf-reader
npm list
```

**Current dependencies:**
- react@^18.3.1
- react-dom@^18.3.1
- pdfjs-dist@^5.6.205 (Already installed)
- @supabase/supabase-js@^2.57.4
- lucide-react@^0.344.0
- tailwindcss@^3.4.1
- vite@^5.4.2

### Step 2: Configure Environment Variables

Create `.env.production`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_APP_NAME=PDF Reader
VITE_API_BASE_URL=https://pdf-reader.skylerart.work
```

### Step 3: Update Vite Config for Subdomain

**vite.config.ts** (no changes needed - already correct)

### Step 4: Configure CORS for Subdomain

If you need the PDF reader to call the main website API:

```typescript
// vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://www.skylerart.work',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      }
    }
  }
})
```

### Step 5: Update Public Asset Paths

Ensure PDF path works on subdomain:

```typescript
// src/App.tsx - Already correct with relative path
<iframe
  src={`/Lucid_Dreaming_in_Troubled_Times.pdf#zoom=${scale}`}
  // This will work on subdomain as:
  // https://pdf-reader.skylerart.work/Lucid_Dreaming_in_Troubled_Times.pdf
/>
```

---

## 5. Deployment Considerations

### 5.1 Hosting Recommendations

| Platform | Approach | Cost | Setup Time |
|----------|----------|------|-----------|
| **Vercel** | Deploy as separate project | Free tier available | 5 mins |
| **Netlify** | Deploy as separate project | Free tier available | 5 mins |
| **Your existing host** | Subdomain pointing to separate instance | Varies | 30 mins |
| **AWS S3 + CloudFront** | Static hosting + CDN | $1-5/month | 1 hour |

### 5.2 Vercel Deployment (Easiest)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel --prod

# 3. Configure custom domain in Vercel dashboard
# Add domain: pdf-reader.skylerart.work
# Vercel will show you CNAME records to add
```

### 5.3 Performance Optimization

```typescript
// vite.config.ts - Add for production
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'pdf': ['pdfjs-dist', 'react-pdf'],
          'ui': ['lucide-react'],
        }
      }
    },
    // Enable gzip compression
    chunkSizeWarningLimit: 1000,
  }
})
```

### 5.4 CDN for PDF Files

For large PDFs, serve from CloudFlare or Bunny CDN:

```typescript
// Update PDF source
const PDFUrl = import.meta.env.PROD 
  ? 'https://cdn.skylerart.work/pdfs/Lucid_Dreaming.pdf'
  : '/Lucid_Dreaming_in_Troubled_Times.pdf'
```

---

## 6. Testing Checklist

### 6.1 Pre-Integration Testing
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run typecheck`
- [ ] No ESLint errors: `npm run lint`
- [ ] PDF loads locally: `npm run dev`
- [ ] Zoom controls work
- [ ] Download functionality works
- [ ] Mobile responsive (test at 320px, 768px, 1024px)

### 6.2 Integration Testing
- [ ] Subdomain DNS resolves: `nslookup pdf-reader.skylerart.work`
- [ ] SSL certificate valid: Visit in browser
- [ ] PDF loads on production subdomain
- [ ] No CORS errors in console
- [ ] All icons render correctly
- [ ] Tailwind styles load correctly
- [ ] Performance: Lighthouse score >90

### 6.3 Cross-Domain Testing
- [ ] Main site still works
- [ ] No cookie/session conflicts
- [ ] Analytics tracking works
- [ ] No content security policy violations

### 6.4 Security Testing
- [ ] XSS vulnerabilities: Use OWASP ZAP
- [ ] HTTPS enforced
- [ ] Headers configured correctly
- [ ] No sensitive data in error messages

---

## 7. Header Security Configuration

Add to your hosting platform headers (Vercel example):

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=31536000; includeSubDomains"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

---

## 8. Maintenance & Monitoring

### 8.1 Regular Tasks
- [ ] Monitor PDF.js updates monthly
- [ ] Check for React security patches
- [ ] Review Supabase updates
- [ ] Test PDF loading weekly
- [ ] Monitor error logs

### 8.2 Backup Procedure
```bash
# Backup before deployment
git tag backup-$(date +%Y%m%d)
git push origin backup-$(date +%Y%m%d)
```

### 8.3 Rollback Procedure
```bash
# If deployment fails
git revert HEAD
npm run build
vercel --prod
```

---

## 9. Troubleshooting Guide

### PDF Won't Load
```javascript
// Check console for errors
// Common causes:
1. Wrong PDF path - ensure relative path works on subdomain
2. CORS issues - verify PDF is being served with correct headers
3. PDF.js worker not found - check worker initialization

// Solution:
const pdfPath = `${window.location.origin}/Lucid_Dreaming_in_Troubled_Times.pdf`
```

### Styles Not Loading
```javascript
// Check if Tailwind CSS is building correctly
npm run build

// Verify CSS file is in dist/
// Check browser DevTools for CSS file HTTP status (200 vs 404)
```

### Performance Issues
```bash
# Analyze bundle
npm install -g webpack-bundle-analyzer

# Check what's taking space
npm run build -- --analyze
```

---

## 10. Next Steps

1. **Confirm your choices:**
   - Which integration approach (subdomain/subdirectory/embedded)?
   - Which hosting platform?
   - Do you have Supabase configured?

2. **Prepare your environment:**
   - Access to DNS for www.skylerart.work
   - Hosting account credentials
   - Supabase project (if needed for analytics/logging)

3. **Test locally:**
   - Run `npm run dev` on your machine
   - Verify all features work
   - Test on mobile devices

4. **Deploy:**
   - Configure subdomain
   - Deploy to production
   - Run full integration tests
   - Monitor for errors (48 hours)

---

## Contact & Support

- PDF.js Documentation: https://mozilla.github.io/pdf.js/
- Vite Deployment: https://vitejs.dev/guide/static-deploy.html
- Vercel Subdomain Setup: https://vercel.com/docs/projects/domains/add-a-domain
