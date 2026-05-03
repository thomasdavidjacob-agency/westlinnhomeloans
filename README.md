# West Linn Home Loans — Deployment Checklist

## Before You Deploy

1. **Replace the redirect URL in `index.html`**
   Search for `https://YOUR-PRIMARY-SITE.com` and replace with your actual primary website URL.

2. **Add your NMLS number in `index.html`**
   Search for `[YOUR-NMLS-NUMBER]` in the footer and replace with your Oregon NMLS license number.

3. **Verify your sending domain in Resend**
   Log in to [resend.com](https://resend.com) and verify the domain `westlinnhomeloans.com` so the `from:` address `leads@westlinnhomeloans.com` is authorized to send.

4. **Add the Resend API key to Vercel**
   In your Vercel project dashboard → Settings → Environment Variables, add:
   - Key: `RESEND_API_KEY`
   - Value: your Resend API key (from resend.com/api-keys)

## Deploy

```bash
npm install
npx vercel --prod
```

## After Deploy

5. **Add the custom domain in Vercel**
   In Vercel dashboard → your project → Settings → Domains, add `westlinnhomeloans.com` and follow the DNS instructions to point your domain.

## Lead Emails

Leads will be sent to `thomasdavidjacob@gmail.com` with:
- Subject: `🏡 New Lead: [Name] — [Loan Type]`
- Reply-To set to the lead's email for one-click reply
