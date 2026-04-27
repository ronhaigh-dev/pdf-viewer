# Deployment Checklist - PDF Reader for skylerart.work

Use this checklist to track your deployment progress.

## Pre-Deployment (Before You Start)

- [ ] Read [START_HERE.md](./START_HERE.md)
- [ ] Verify build: `npm run build` ✅ (should succeed)
- [ ] Verify TypeScript: `npm run typecheck` ✅ (should pass)
- [ ] Verify linting: `npm run lint` ✅ (should pass)
- [ ] Verify local: `npm run dev` and test in browser
- [ ] Check all documentation files exist:
  - [ ] START_HERE.md
  - [ ] QUICK_START.md
  - [ ] DEPLOYMENT_GUIDE.md
  - [ ] INTEGRATION_PLAN.md
  - [ ] TECHNICAL_ASSESSMENT_TEMPLATE.md
  - [ ] README.md

## Platform Choice

**Choose ONE platform:**
- [ ] Vercel (Recommended - easiest)
- [ ] Netlify (Also easy)
- [ ] AWS (Most control)
- [ ] Your existing host (Most integrated)

**If unsure:** Choose Vercel - see [QUICK_START.md](./QUICK_START.md)

---

## If Deploying to Vercel (Recommended Path)

### Step 1: GitHub Setup
- [ ] Code committed locally: `git status` (should be clean)
- [ ] GitHub account ready
- [ ] Repository created/accessible

### Step 2: Push to GitHub
```bash
git add .
git commit -m "PDF Reader ready for production deployment"
git push origin main
```
- [ ] Code pushed successfully

### Step 3: Vercel Deployment
- [ ] Go to https://vercel.com/new
- [ ] Click "Import Git Repository"
- [ ] Authorize Vercel to access GitHub
- [ ] Select your pdf-reader repository
- [ ] Click "Deploy"
- [ ] ✅ Deployment started

### Step 4: Configure Environment (if needed)
- [ ] Environment variables set (if using Supabase):
  - [ ] VITE_SUPABASE_URL
  - [ ] VITE_SUPABASE_ANON_KEY
- [ ] (Or skip if not using Supabase)

### Step 5: Wait for Build
- [ ] Vercel dashboard shows green checkmark ✅
- [ ] Deployment successful message
- [ ] Note the deployment URL: https://pdf-reader-xxxxx.vercel.app

### Step 6: Test Production Build
- [ ] Visit production URL
- [ ] PDF loads successfully
- [ ] Zoom controls work
- [ ] Download button works
- [ ] No errors in console (F12)
- [ ] Mobile responsive

---

## DNS Configuration

### Step 1: Prepare DNS Record
```
Type: CNAME
Name: pdf-reader
Value: cname.vercel.com (or your host's value)
TTL: 3600
```
- [ ] DNS record information ready

### Step 2: Add to DNS Provider
**Choose your provider:**
- [ ] GoDaddy
- [ ] Namecheap
- [ ] CloudFlare
- [ ] Route53
- [ ] Other: __________

**Add the record:**
- [ ] Logged into DNS provider
- [ ] Found skylerart.work domain
- [ ] Found DNS settings/Advanced DNS
- [ ] Added CNAME record
- [ ] Saved changes

### Step 3: Verify DNS
```bash
nslookup pdf-reader.skylerart.work
# Should return: cname.vercel.com
```
- [ ] DNS lookup successful
- [ ] Points to correct value
- [ ] (May take 5-15 minutes to propagate)

---

## Testing (After DNS Propagates)

### Step 1: Verify Domain
- [ ] `nslookup pdf-reader.skylerart.work` returns cname.vercel.com
- [ ] Visit https://pdf-reader.skylerart.work in browser
- [ ] Page loads (may take a moment, first time is cold start)

### Step 2: Functional Testing
- [ ] PDF displays correctly
- [ ] Page title shows "PDF Viewer"
- [ ] Zoom buttons present
- [ ] Download button present
- [ ] No 404 errors
- [ ] No CORS errors in console
- [ ] Styling loaded correctly

### Step 3: Feature Testing
- [ ] Click zoom in button (scale increases)
- [ ] Click zoom out button (scale decreases)
- [ ] Click reset button (scale returns to 100%)
- [ ] Click download button (PDF downloads)
- [ ] Test on mobile (viewport: 375px)
- [ ] Test on tablet (viewport: 768px)
- [ ] Test on desktop (viewport: 1024px+)

### Step 4: SSL/Security Testing
- [ ] HTTPS works (green lock in browser)
- [ ] Security headers present (check in browser DevTools → Network)
- [ ] No mixed content warnings
- [ ] No security errors

### Step 5: Performance Testing
```bash
# Using Lighthouse
# Option A: Browser DevTools
# 1. Open DevTools (F12)
# 2. Click "Lighthouse" tab
# 3. Click "Generate report"

# Option B: Online
# Visit https://pagespeed.web.dev/
# Enter: https://pdf-reader.skylerart.work
```
- [ ] Performance score: 80+
- [ ] Accessibility score: 80+
- [ ] Best Practices score: 80+
- [ ] SEO score: 80+

---

## Integration with Main Site

### Step 1: Link from Main Site
Add to your main website (www.skylerart.work):

**Option A: Simple Link**
```html
<a href="https://pdf-reader.skylerart.work">View PDF Reader</a>
```
- [ ] Link added to main site

**Option B: Navigation Menu**
```html
<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="https://pdf-reader.skylerart.work">PDF Reader</a>
</nav>
```
- [ ] Navigation updated

**Option C: Embedded Iframe**
```html
<iframe 
  src="https://pdf-reader.skylerart.work"
  width="100%"
  height="800px"
/>
```
- [ ] Iframe embedded

### Step 2: Test Integration
- [ ] Visit main site www.skylerart.work
- [ ] Click link/view embedded iframe
- [ ] PDF reader loads in new tab or inline
- [ ] Both sites work independently
- [ ] No cross-domain security warnings

### Step 3: Cross-Domain Testing
- [ ] Open main site in one tab
- [ ] Open PDF reader in another tab
- [ ] Switch between tabs - both work
- [ ] Check for any console errors
- [ ] Verify analytics work (if enabled)

---

## Monitoring & Maintenance

### Week 1 (After Launch)
- [ ] Monitor error logs daily (Vercel dashboard)
- [ ] Check for any user-reported issues
- [ ] Test on different browsers
- [ ] Test on different devices
- [ ] Monitor performance metrics

### Month 1
- [ ] Check weekly error reports
- [ ] Monitor for security advisories
- [ ] Review user analytics (if enabled)
- [ ] Test PDF rendering across different browsers
- [ ] Verify SSL certificate validity

### Ongoing
- [ ] Monitor npm package updates
- [ ] Review security bulletins monthly
- [ ] Test after any major browser updates
- [ ] Keep deployment logs archived
- [ ] Document any issues and resolutions

---

## Rollback Procedure (If Issues Occur)

### Option 1: Vercel Rollback
1. Go to Vercel dashboard
2. Click "Deployments"
3. Find previous working deployment
4. Click "Promote to Production"
5. Test at https://pdf-reader.skylerart.work

### Option 2: Git Rollback
```bash
git log --oneline  # Find previous working commit
git revert <commit-hash>
git push origin main  # Vercel auto-deploys
```

---

## Troubleshooting During Deployment

| Issue | Solution |
|-------|----------|
| Build fails on Vercel | Check build logs, verify `npm run build` works locally |
| PDF won't load | Verify file path in App.tsx, check public folder |
| DNS not resolving | Wait 15 minutes, verify CNAME record, test with `nslookup` |
| Styles look broken | Clear browser cache (Ctrl+Shift+Del), do hard refresh (Ctrl+F5) |
| No green checkmark on Vercel | Check Vercel dashboard for error messages |
| CORS errors | Verify cors.vercel.com allowed, check headers |
| Performance slow | Check PDF file size, consider CDN, run Lighthouse |

---

## Completion Status

### Deployment Checklist
- [ ] Pre-deployment checks passed
- [ ] Platform chosen and account created
- [ ] Code pushed to GitHub
- [ ] Deployment initiated
- [ ] Build successful
- [ ] DNS configured
- [ ] DNS propagated (wait 5-15 min)
- [ ] Domain accessible
- [ ] Functional tests passed
- [ ] Security tests passed
- [ ] Performance adequate
- [ ] Integrated with main site
- [ ] Cross-domain testing complete
- [ ] Monitoring set up
- [ ] Documentation completed

### Final Verification
- [ ] https://pdf-reader.skylerart.work works
- [ ] All features functioning
- [ ] Mobile responsive
- [ ] No console errors
- [ ] HTTPS secure
- [ ] Performance acceptable
- [ ] Linked from main site
- [ ] Ready for production use

---

## Success Criteria

✅ **You're done when:**
1. https://pdf-reader.skylerart.work loads without errors
2. PDF displays and all controls work
3. Domain uses HTTPS (secure)
4. Mobile responsive (tested on real device)
5. Linked from main website
6. Error logs show no critical issues
7. Lighthouse scores 80+
8. All team members briefed
9. Rollback procedure documented
10. Monitoring configured

---

## Post-Launch Tasks

- [ ] Update team on new feature
- [ ] Document access details
- [ ] Set up monitoring alerts
- [ ] Plan regular reviews
- [ ] Document any customizations
- [ ] Create support documentation
- [ ] Archive deployment information
- [ ] Schedule maintenance reviews

---

## Contact & Support

- **Vercel Help:** https://vercel.com/support
- **DNS Help:** Contact your DNS provider support
- **General Help:** See [README.md](./README.md#troubleshooting)

---

**FINAL STEP:** Check all boxes above to confirm deployment complete! ✅
