# BrisksEstimating Website - Setup Guide

## Email Configuration (Resend)

### Step 1: Get Resend API Key
1. Go to https://resend.com
2. Sign up for free (includes 100 emails/day for testing)
3. Navigate to API Keys section
4. Create new API key
5. Copy the key (starts with `re_`)

### Step 2: Update .env.local
Edit `.env.local` in your project root and replace:
```
RESEND_API_KEY=re_YOUR_RESEND_API_KEY_HERE
```

With your actual key:
```
RESEND_API_KEY=re_abc123xyz...
```

### Step 3: Configure Email Sender Domain (Optional)
- For production: Add your domain verification in Resend dashboard
- For testing: Default `onboarding@resend.dev` works (up to 100/day)

### Step 4: Update Recipient Email (Optional)
Current: `info.brisksestimation@gmail.com`

To change, edit `app/api/contact/route.ts`:
```typescript
to: "your-email@example.com", // Change this line
```

---

## Testing the Contact Form

1. **Local Testing** (http://localhost:3000)
   - Fill contact form
   - Submit
   - Check console for logs
   - Check email inbox in 30 seconds

2. **Production Testing** (after deployment)
   - Use live form
   - Verify emails arrive at destination
   - Test rate limiting (5 emails/hour per IP)

---

## Contact API Details

**Endpoint:** `POST /api/contact`

**Validation:**
- Name: minimum 2 characters
- Email: valid email format
- Subject: minimum 3 characters
- Message: minimum 10 characters

**Rate Limiting:**
- 5 requests per hour per IP address
- Returns 429 status if exceeded

**Response:**
```json
{
  "success": true,
  "message": "Your message has been sent successfully!"
}
```

---

## Deployment Checklist

- [ ] Resend API key set in environment variables
- [ ] Recipient email address verified
- [ ] Contact form tested locally
- [ ] Rate limiting working
- [ ] Error handling working
- [ ] Email template looks good
- [ ] Deploy to Netlify/hosting
- [ ] Test live form submission

---

## Environment Variables for Deployment

When deploying to Netlify or other hosting:

1. Add to environment variables:
   ```
   RESEND_API_KEY=re_xxx...
   ```

2. In Netlify:
   - Site configuration -> Environment variables
   - Add `RESEND_API_KEY` with your Resend API key
   - Redeploy

---

## Troubleshooting

**Emails not sending:**
- Check Resend API key is correct
- Verify key starts with `re_`
- Check Resend dashboard activity log
- Ensure environment variable is loaded

**Form validation errors:**
- Check browser console for error messages
- Verify all required fields are filled
- Email must be valid format

**Rate limit errors:**
- User has exceeded 5 requests/hour
- Advise to try again later

---

## Files Modified

- `app/api/contact/route.ts` - Email sending with Resend
- `.env.local` - Resend API key configuration
- `components/ContactSection.tsx` - Form with validation
- `app/page.tsx` - Imports ContactSection 