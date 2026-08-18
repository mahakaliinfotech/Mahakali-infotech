# Deployment Guide — Mahakali Infotech

## 1. MongoDB Atlas

1. Create a free account at mongodb.com/cloud/atlas and create a free M0 cluster.
2. Database Access → Add a database user (username + password, "Read and write to any database").
3. Network Access → Add IP Address → "Allow Access From Anywhere" (0.0.0.0/0) for Vercel, since Vercel's IPs are dynamic.
4. Database → Connect → "Drivers" → copy the connection string, replace `<password>` with your user's password, and add a database name before the `?`, e.g.:
   `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/mahakali-infotech?retryWrites=true&w=majority`
5. Put that in `MONGODB_URI`.

## 2. Cloudinary

1. Create a free account at cloudinary.com.
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret** into `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
3. Free tier is fine for launch (25 credits/month, plenty for a product catalog).

## 3. Gmail App Password (for enquiry emails)

1. Enable 2-Step Verification on the Gmail account you'll send from.
2. Go to https://myaccount.google.com/apppasswords, create an app password for "Mail".
3. `EMAIL_USER` = that Gmail address, `EMAIL_APP_PASSWORD` = the generated 16-character password (not your normal password).

## 4. Local setup before first deploy

```bash
npm install
cp .env.local.example .env.local
# fill in .env.local with the values from steps 1-3, plus:
#   JWT_SECRET      -> openssl rand -base64 48
#   NEXT_PUBLIC_SITE_URL -> http://localhost:3000 for now

npm run seed:categories   # creates the 6 categories
npm run seed:admin        # creates your admin login (prompts for email/password)
npm run dev
```

Visit `/admin/login` and sign in, then add your first products from `/admin/products/new`.

## 5. Deploy to Vercel

1. Push this project to a GitHub repository.
2. On vercel.com → New Project → import the GitHub repo.
3. In the project's Environment Variables settings, add every variable from `.env.local` (MONGODB_URI, CLOUDINARY_*, JWT_SECRET, EMAIL_USER, EMAIL_APP_PASSWORD, NEXT_PUBLIC_SITE_URL — set this to your real domain once you have it).
4. Deploy. Vercel builds and hosts both the frontend and the `/api/*` route handlers — no separate backend needed.

## 6. Custom domain

1. Vercel project → Settings → Domains → add your domain (e.g. mahakaliinfotech.com).
2. At your domain registrar, add the DNS records Vercel shows you (usually an A record to `76.76.21.21` and/or a CNAME for `www`).
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel's env vars to the final domain and redeploy.

## 7. Post-deployment checklist

- [ ] `/admin/login` works with your seeded admin credentials
- [ ] Uploading a product image/video from `/admin/products/new` succeeds and shows up on Cloudinary
- [ ] Submitting the Contact form on `/contact` saves an enquiry (visible in `/admin/enquiries`) and arrives by email at both business inboxes
- [ ] All 6 category pages load and show products once added
- [ ] Run a Lighthouse / PageSpeed Insights check on the homepage and fix anything flagged (usually image sizing)
- [ ] Submit `/sitemap.xml` to Google Search Console

## 8. First-time content setup (for the shop owner)

1. Go to `yourdomain.com/admin/login` and sign in.
2. `Categories` — confirm the 6 categories look right, adjust names/order if needed.
3. `Products → Add Product` — for each product: title, category, brand, price, description, upload photos (and a video if you have one), fill in specifications, tick "Featured" for the 2-3 best items per category you want on the homepage.
4. `Enquiries` — check here regularly (or watch your email) for new Contact Us submissions and mark them Contacted/Closed as you follow up.

## Outside-the-code checklist (SEO)

- Create/verify a Google Search Console property for the domain, submit the sitemap.
- Create/claim a Google Business Profile for Mahakali Infotech at the Balasinor address so the shop shows up in Google Maps/local search.
