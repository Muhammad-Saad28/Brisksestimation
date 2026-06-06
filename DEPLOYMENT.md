# Deployment Guide (Netlify)

## Pre-Deployment Checklist

### Images
- [ ] Add `og-image.jpg` (1200x630) to `public/`
- [ ] Verify all page images load correctly

### Email Setup
- [ ] Sign up at https://resend.com
- [ ] Get API key from Resend dashboard
- [ ] Add `RESEND_API_KEY` to Netlify environment variables
- [ ] Test contact form locally

### Build & Test
```bash
npm run lint
npm run build
npm run start
```

## Deploy to Netlify

### Option 1: GitHub + Netlify (Recommended)
1. Push your project to GitHub.
2. In Netlify, click **Add new site** -> **Import an existing project**.
3. Connect GitHub and select your repository.
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variable:
   - `RESEND_API_KEY` = your Resend key
6. Deploy.

### Option 2: Netlify CLI
```bash
npm i -g netlify-cli
netlify login
netlify init
netlify deploy --build
netlify deploy --prod
```

## Environment Variables

In Netlify:
1. Go to **Site configuration** -> **Environment variables**.
2. Add:
   - `RESEND_API_KEY` = `re_xxx...`
3. Trigger a redeploy.

## Custom Domain

1. Netlify dashboard -> **Domain management**.
2. Add `brisksestimating.com`.
3. Update DNS records at your domain provider as instructed by Netlify.
4. Enable HTTPS (Netlify provisions SSL automatically).

## Post-Deployment Verification

1. Open the live site and verify core pages:
   - `/`
   - `/services`
   - `/projects`
   - `/contact`
2. Submit contact form and verify email arrives at `info.brisksestimation@gmail.com`.
3. Confirm rate limiting and validation still work.
4. Run Lighthouse on production.

## Common Issues

### Build fails
- Ensure Node version is compatible (Netlify config sets Node 20).
- Confirm dependencies install correctly.

### Contact form not sending
- Verify `RESEND_API_KEY` in Netlify environment variables.
- Check Netlify function/build logs.
- Check Resend dashboard activity.

### Images not loading
- Verify image URLs and `next.config.ts` remote patterns.
- Confirm files exist in `public/` for local assets.

## Rollback

1. Netlify dashboard -> **Deploys**.
2. Select previous successful deploy.
3. Click **Publish deploy**.
