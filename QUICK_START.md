# Quick Start Guide - Deploy PDF Reader to skylerart.work

## In 5 Minutes (Vercel - Recommended)

### Prerequisites
- GitHub account with your repo
- Vercel account (free at vercel.com)
- Access to skylerart.work DNS settings

### Step 1: Push to GitHub (1 min)
```bash
git add .
git commit -m "PDF Reader ready for deployment"
git push origin main
```

### Step 2: Deploy with Vercel (2 mins)
1. Go to https://vercel.com/new
2. Select your GitHub repo
3. Click "Deploy"
4. Wait for green checkmark ✓

### Step 3: Add Custom Domain (2 mins)
1. In Vercel dashboard → Settings → Domains
2. Add domain: `pdf-reader.skylerart.work`
3. Vercel shows you CNAME to add

### Step 4: Update DNS (1 min)
Add to your DNS provider (GoDaddy/Namecheap/CloudFlare):
```
Type:  CNAME
Name:  pdf-reader
Value: cname.vercel.com
TTL:   3600
```

**Done!** Your PDF reader is live in ~15 minutes total (including DNS propagation)

Visit: https://pdf-reader.skylerart.work

---

## For Other Hosting Options

See **DEPLOYMENT_GUIDE.md** for:
- Netlify deployment (also free)
- AWS S3 + CloudFront
- Your existing host/VPS
- GitHub Actions automation

---

## Testing Checklist

After deployment, verify:
- [ ] https://pdf-reader.skylerart.work loads
- [ ] PDF displays correctly
- [ ] Zoom controls work (50-200%)
- [ ] Download button works
- [ ] Mobile responsive (try on phone)
- [ ] No red errors in browser console (F12)

---

## If Something Goes Wrong

| Problem | Solution |
|---------|----------|
| "Deployment failed" | Check build logs in Vercel dashboard |
| "Domain not working" | Wait 5-15 min for DNS, check with `nslookup pdf-reader.skylerart.work` |
| "PDF not loading" | Verify file exists: `public/Lucid_Dreaming_in_Troubled_Times.pdf` |
| "Styles broken" | Check browser cache (Ctrl+Shift+Del), reload |

---

## Next: Integration with Main Site

Once deployed, your main site can link to it:

```html
<!-- In your main website -->
<a href="https://pdf-reader.skylerart.work">
  View PDF Reader
</a>
```

Or embed in an iframe:
```html
<iframe 
  src="https://pdf-reader.skylerart.work"
  width="100%"
  height="800px"
  title="PDF Reader"
></iframe>
```

---

## Production Readiness Checklist

- [ ] Build succeeds without errors
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No linting errors (`npm run lint`)
- [ ] PDF loads correctly
- [ ] All features work (zoom, download)
- [ ] Responsive on mobile
- [ ] HTTPS enabled
- [ ] Performance acceptable (check with Lighthouse)
- [ ] Logs monitored for errors
- [ ] Backup procedure documented

---

## Local Development

To test locally before deploying:

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open browser
# http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
.
├── src/
│   ├── App.tsx              # Main PDF viewer component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/
│   └── Lucid_Dreaming_in_Troubled_Times.pdf
├── dist/                    # Built files (created by npm run build)
├── vercel.json             # Vercel deployment config
├── vite.config.ts          # Build configuration
├── tailwind.config.js      # Tailwind CSS config
├── package.json            # Dependencies
├── INTEGRATION_PLAN.md     # Detailed integration guide
├── DEPLOYMENT_GUIDE.md     # Platform-specific deployment steps
└── QUICK_START.md          # This file
```

---

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Vite Guide:** https://vitejs.dev/guide/
- **React Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com/docs
- **PDF.js:** https://mozilla.github.io/pdf.js/

---

## Environment Variables

If using Supabase (optional, not needed for basic PDF viewing):

Create `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_key_here
```

For production (in Vercel/Netlify):
Set these in the hosting platform's environment settings.

---

**Ready to deploy?** Start with Step 1 above, or read the full guides for more details!
