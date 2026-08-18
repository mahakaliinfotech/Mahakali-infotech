# Mahakali Infotech — Next.js Website Build Prompts

Ye file me **14 alag-alag prompts** hai. Ek naye Claude chat me jaake **PART 0 se start karo**, uska reply pura aane do, phir **PART 1** paste karo, aage badhte jao. Har part previous part ke upar build hota hai, isliye order maintain karna.

Har prompt already **saari business details** (phone, email, products) ke saath hai — tumhe kuch add karne ki zarurat nahi, bas copy-paste karo.

---

## PART 0 — Master Context (Sabse pehle ye paste karo)

```
I am building a production-grade business website for an IT retail & services shop called "Mahakali Infotech". I will guide you through this project in multiple parts across this same conversation — please remember everything from each part as we go, since later parts depend on earlier ones.

BUSINESS DETAILS:
- Business name: Mahakali Infotech
- Phone numbers: 9909805313, 9925783015
- Business emails: Patelsv4413@gmail.com, mahakaliinfotech01@gmail.com
- Products/services sold:
  1. All IT products (general category)
  2. Printers (all brands)
  3. Laptops (all brands)
  4. New PCs / Gaming PCs (custom builds)
  5. CCTV Cameras (all brands) — including CCTV installation/fitting service
  6. Trolley speakers

PROJECT GOAL:
A modern, premium, realistic-looking (NOT AI-generated looking) business website with two parts:
1. Public-facing website (root domain, e.g. mahakaliinfotech.com) — a portfolio/showcase site where visitors browse products by category, view product photos, prices, and can contact the business via a Contact Us form or by calling directly.
2. A hidden admin panel at /admin — password-protected login, where the shop owner can:
   - Add/edit/delete products with photos, videos, price, description, per category
   - Upload images/videos to Cloudinary
   - Tick/mark specific products as "featured" so they show on the homepage
   - View all Contact Us enquiries submitted by visitors (also emailed to the business emails)

TECH STACK (confirm and use this exact stack throughout):
- Frontend + Backend: Next.js (App Router, latest stable version) using Route Handlers for the API (no separate Express server — everything inside the Next.js project) unless I explicitly ask for a separate Node/Express backend later
- Database: MongoDB (Mongoose ODM), hosted on MongoDB Atlas
- Media storage: Cloudinary (images + videos)
- Styling: Tailwind CSS
- Auth: JWT-based session stored in an HTTP-only cookie for the admin login (no third-party auth provider needed, single admin user)
- Email: Nodemailer using a Gmail account (app password) to send Contact Us enquiries to both business emails
- Deployment target: Vercel (frontend+API) + MongoDB Atlas + Cloudinary (all free-tier friendly)

DESIGN DIRECTION:
- Clean white theme, premium/modern but realistic — must NOT look like a generic AI-generated template. Use a real, intentional color palette (accent color of your choice that fits an IT/electronics brand — suggest one and justify it), good typography pairing (not default system fonts), proper spacing and visual hierarchy, subtle shadows/depth, real product photography style layout.
- Fully responsive: mobile phones, tablets, laptops, and large desktop displays — test all breakpoints.
- Homepage must show 2-3 featured products per category in a horizontally auto-scrolling/animated carousel that moves right-to-left continuously (marquee-style), pausable on hover.
- Every category has its own page reachable via "View More", listing ALL products in that category with filters if useful.

WORKFLOW FOR THIS PROJECT:
I will send you the remaining requirements in separate parts, one at a time, in this same chat. For each part:
1. Set up/write the actual files needed (full code, not snippets or placeholders)
2. Tell me exactly which commands to run and which files you created/edited
3. Wait for me to confirm before moving to the next part

Please confirm you understand the full scope and are ready to start with Part 1: Project Initialization & Folder Structure.
```

---

## PART 1 — Project Initialization & Folder Structure

```
PART 1: Project Initialization & Folder Structure

Set up the base Next.js project for Mahakali Infotech:

1. Give me the exact terminal commands to scaffold a new Next.js app (App Router, TypeScript optional — use plain JavaScript unless you recommend otherwise, Tailwind CSS enabled, ESLint enabled).
2. Install and list all required dependencies for this project: mongoose, cloudinary, jsonwebtoken, bcryptjs, nodemailer, react-hook-form (or similar), framer-motion (for animations), and anything else needed for this stack.
3. Create a clean, scalable folder structure inside the Next.js app for:
   - /app (public routes: home, category pages, product detail, contact, about)
   - /app/admin (admin routes: login, dashboard, product management, enquiries)
   - /app/api (route handlers: auth, products, categories, enquiries, upload)
   - /components (reusable UI components)
   - /lib (db connection, cloudinary config, auth helpers, email helper)
   - /models (Mongoose schemas)
   - /public (static assets)
4. Create the MongoDB connection utility (lib/db.js) with proper connection caching for Next.js (avoid multiple connections in dev).
5. Create a .env.local.example file listing all environment variables we'll need (MONGODB_URI, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH, EMAIL_USER, EMAIL_APP_PASSWORD, NEXT_PUBLIC_SITE_URL).
6. Show me the final folder tree.

Create every file as real, complete files — no placeholders.
```

---

## PART 2 — Design System & Tailwind Theme Setup

```
PART 2: Design System & Tailwind Theme Setup

Before building pages, set up the design system so the whole site looks consistent, premium, and realistic (not AI-generated default look):

1. Update tailwind.config.js with:
   - A custom color palette (primary/accent, neutral grays, white background, success/error states) suited to an IT & electronics retail brand — explain your color choice briefly
   - Custom font families (pick 2 Google Fonts — one for headings, one for body — that feel modern and trustworthy, not default) and wire them up via next/font
   - Custom spacing/shadow/border-radius tokens if useful
2. Create a global CSS file with base resets and typography defaults.
3. Build these reusable components in /components:
   - Button (primary, secondary, outline variants)
   - Card (for product cards — image, title, price, category tag)
   - Navbar (logo, nav links: Home, Printers, Laptops, Gaming PCs, CCTV Cameras, Trolley Speakers, Contact Us; mobile hamburger menu)
   - Footer (business name, phone numbers 9909805313 / 9925783015, emails Patelsv4413@gmail.com and mahakaliinfotech01@gmail.com, quick links, social icons placeholders)
   - Section wrapper component for consistent page padding/max-width
   - Badge/Tag component (e.g. "Featured", "In Stock")
4. Make sure every component is responsive by default (mobile-first).

Show me the full code for each file.
```

---

## PART 3 — Database Models (MongoDB Schemas)

```
PART 3: Database Models (Mongoose Schemas)

Create the following Mongoose models in /models, each in its own file:

1. Category.js — fields: name, slug, description, icon/image, displayOrder
2. Product.js — fields: title, slug, category (ref Category), brand, price, description, images (array of Cloudinary URLs + public_id), videos (array of Cloudinary URLs + public_id), isFeatured (boolean), inStock (boolean), specifications (flexible key-value array), createdAt/updatedAt
3. Enquiry.js — fields: name, phone, email, message, productInterest (optional, ref Product), status (new/contacted/closed), createdAt
4. Admin.js — fields: email, passwordHash

Seed the Category collection with these 6 categories (give me a seed script I can run once):
1. All IT Products
2. Printers
3. Laptops
4. Gaming PCs
5. CCTV Cameras
6. Trolley Speakers

Also give me the exact command to run the seed script, and show me the full model files.
```

---

## PART 4 — Cloudinary Upload & Auth Helpers

```
PART 4: Cloudinary Upload Utility + JWT Auth Helpers

1. Create lib/cloudinary.js — configure the Cloudinary SDK using env vars, and export a helper function to upload a file buffer (image or video) to a specific folder (e.g. "mahakali-infotech/products") and return { url, public_id }. Also export a delete helper.
2. Create lib/auth.js with:
   - Function to hash a password (bcryptjs)
   - Function to compare a password
   - Function to sign a JWT for the admin session
   - Function to verify a JWT from the request cookie
3. Create a script (scripts/create-admin.js) I can run once to create the single admin user with a hashed password, using ADMIN_EMAIL and a plain password I provide via CLI prompt or env var.
4. Explain how to set up a Cloudinary account (free tier) and where to find the CLOUD_NAME, API_KEY, API_SECRET to put in .env.local.

Show me full code for all files.
```

---

## PART 5 — Admin Login (/admin) + Protected Middleware

```
PART 5: Admin Authentication — Login Page & Route Protection

1. Build the API route handler POST /app/api/auth/login/route.js — validates email+password against the Admin model, sets an HTTP-only JWT cookie on success.
2. Build POST /app/api/auth/logout/route.js — clears the cookie.
3. Build the login page at /app/admin/login/page.js — clean centered white-theme login card with email + password fields, validation, error states, loading state, matching our design system from Part 2.
4. Create middleware.js at the project root that protects all /admin/* routes (except /admin/login) — redirects to /admin/login if no valid JWT cookie is present.
5. Make sure the admin area has its own minimal layout (app/admin/layout.js) with a sidebar (Dashboard, Products, Categories, Enquiries, Logout) separate from the public site's navbar/footer.

Show me full code for all files, and the exact folder paths.
```

---

## PART 6 — Admin Panel: Product Management

```
PART 6: Admin Panel — Product CRUD (Add/Edit/Delete, Photos, Price, Featured Tick)

1. Build API route handlers under /app/api/products/:
   - GET (list, with optional category/search query params)
   - POST (create — accepts multipart form data: title, category, brand, price, description, specifications, images, videos; uploads media to Cloudinary via our helper from Part 4)
   - GET /[id] (single product)
   - PUT /[id] (update, including replacing/adding images)
   - DELETE /[id] (also deletes media from Cloudinary)
   - PATCH /[id]/feature (toggle isFeatured boolean — this is the "tick to highlight on homepage" action)
2. Build the admin Products page (/app/admin/products/page.js) — table/grid listing all products with thumbnail, title, category, price, featured toggle switch, edit and delete buttons, and a search/filter bar by category.
3. Build the Add/Edit Product form page (/app/admin/products/new/page.js and /app/admin/products/[id]/edit/page.js) with fields: title, category dropdown, brand, price, description, specifications (dynamic key-value pairs add/remove), multiple image upload with preview, video upload with preview, in-stock toggle, featured toggle.
4. Handle image/video upload progress and error states properly.

Show me full code for all files.
```

---

## PART 7 — Admin Panel: Categories & Enquiries

```
PART 7: Admin Panel — Category Management & Enquiries Inbox

1. Build API route handlers under /app/api/categories/ for GET/POST/PUT/DELETE (in case the owner wants to rename or reorder categories or add a new one later).
2. Build the admin Categories page (/app/admin/categories/page.js) — simple list with edit name/image/display order.
3. Build API route GET /app/api/enquiries/route.js and PATCH /app/api/enquiries/[id]/route.js (to mark status as contacted/closed).
4. Build the admin Enquiries page (/app/admin/enquiries/page.js) — table of all Contact Us submissions (name, phone, email, message, product interest if any, date, status badge), newest first, with a status dropdown per row and a way to view full message in a modal.
5. Add a simple admin Dashboard page (/app/admin/page.js) — summary cards: total products, total categories, new enquiries count, quick links.

Show me full code for all files.
```

---

## PART 8 — Public Homepage

```
PART 8: Public Homepage

Build the homepage at /app/page.js using our design system components:

1. Hero section — business name "Mahakali Infotech", a strong tagline, call-to-action buttons ("Browse Products", "Contact Us" / "Call Now" with tel: link to 9909805313), a clean hero image/illustration area.
2. Featured Products by Category — for EACH of the 6 categories, fetch products where isFeatured is true (max 2-3 per category) and display them in a horizontally auto-scrolling marquee/carousel that continuously moves right-to-left, pauses on hover, built with Framer Motion (or CSS animation) — smooth and performant, not janky. Each category section has a heading + a "View More" button linking to that category's page.
3. Why Choose Us section — 3-4 short trust points (all brands available, genuine products, CCTV installation service, quick support) with icons.
4. Services highlight strip — mention CCTV installation/fitting service specifically since it's a service not just a product.
5. Contact strip / CTA section near the bottom — phone numbers, emails, and a "Get in Touch" button linking to /contact.
6. Make sure this whole page is fully responsive and fetches data server-side (Next.js Server Component) for good SEO.

Show me full code.
```

---

## PART 9 — Category Pages & Product Detail Page

```
PART 9: Dynamic Category Pages & Product Detail Page

1. Build /app/[category]/page.js (dynamic route using category slug) — fetches and displays ALL products in that category in a responsive grid, with a filter/sort bar (by brand, price low-high/high-low), category banner/heading at top, and empty state if no products yet.
2. Build /app/[category]/[productSlug]/page.js — product detail page: image/video gallery (with lightbox/zoom), title, brand, price, full description, specifications table, "Enquire About This Product" button that pre-fills the Contact form with this product name, and related products from the same category at the bottom.
3. Add generateMetadata() functions to both pages for SEO (dynamic title/description based on category/product).
4. Add generateStaticParams() where appropriate for the category pages.

Show me full code.
```

---

## PART 10 — Contact Us Page + Enquiry Email + Database Save

```
PART 10: Contact Us Page — Form, Save to DB, and Send Email

1. Build the API route handler POST /app/api/enquiries/route.js (public POST, separate from the admin GET) — validates input, saves the enquiry to MongoDB, and sends an email notification using Nodemailer to BOTH Patelsv4413@gmail.com and mahakaliinfotech01@gmail.com with the enquiry details in a clean HTML email template.
2. Build lib/email.js — the Nodemailer transporter setup using Gmail (EMAIL_USER + EMAIL_APP_PASSWORD from env) and a sendEnquiryNotification(enquiry) function. Explain how to generate a Gmail App Password (since normal Gmail password won't work with Nodemailer).
3. Build the public Contact Us page at /app/contact/page.js — form fields: name, phone, email, message, optional "product interested in" (auto-filled if coming from a product page), plus the business's own phone numbers (click-to-call links) and emails displayed alongside the form, and an embedded Google Map placeholder for the shop location (ask me for the actual address to embed, or leave a placeholder).
4. Add success/error toast or inline confirmation after form submission.

Show me full code.
```

---

## PART 11 — SEO Optimization

```
PART 11: SEO Optimization

1. Set up app/layout.js root metadata (title template, description, Open Graph tags, favicon, theme-color) for "Mahakali Infotech".
2. Add generateMetadata() to any remaining pages missing it (About, Contact) with relevant keywords for "IT products [city]", "printer shop", "laptop shop", "CCTV camera dealer", "gaming pc [city]" style local SEO (ask me for the shop's city/area to include).
3. Create app/sitemap.js (dynamic sitemap including all category and product pages) and app/robots.js.
4. Add JSON-LD structured data (LocalBusiness / Organization schema) with the business name, phone numbers, and emails, plus Product schema on product detail pages.
5. Add an alt text strategy note — make sure all product images use meaningful alt text (e.g. "{product title} - {brand} - Mahakali Infotech").
6. Give me a quick checklist of things I should do outside the code too (Google Search Console, Google Business Profile) — just a short list, not full code.

Show me full code for the code parts.
```

---

## PART 12 — Animations & Responsive Polish

```
PART 12: Final Animation & Responsiveness Polish Pass

1. Review and refine the homepage marquee/carousel animation — make sure the right-to-left movement is smooth, GPU-friendly (transform, not layout-shifting properties), and pauses correctly on hover/touch.
2. Add subtle scroll-reveal animations (fade-up on scroll) to section headings and product cards across the site using Framer Motion, kept tasteful and fast (not excessive).
3. Do a full responsive audit: go through every page we've built (home, category, product detail, contact, admin login, admin dashboard, admin products, admin enquiries) and list/fix any layout issues at these breakpoints: 375px (mobile), 768px (tablet), 1024px (laptop), 1440px+ (desktop). Give me the corrected Tailwind classes for anything that needs fixing.
4. Make sure the admin panel tables/forms are usable on tablet at minimum (mobile admin use is a bonus, not required).

Show me the corrected code for whatever needs changes.
```

---

## PART 13 — Deployment Guide

```
PART 13: Deployment

Give me a complete, step-by-step deployment guide to get this live:

1. MongoDB Atlas — creating a free cluster, getting the connection string, whitelisting IPs.
2. Cloudinary — confirming production-ready settings.
3. Setting up all environment variables on Vercel.
4. Deploying the Next.js project to Vercel (via GitHub) — exact steps.
5. Connecting a custom domain to the Vercel deployment.
6. Post-deployment checklist: test admin login, test image upload, test contact form email delivery, test all category pages, run a Lighthouse/PageSpeed check.
7. How I (the shop owner) should log in and start adding real products/categories/images for the first time after launch.

Give me this as a clear numbered guide.
```

---

### Tips
- Ek chat me hi sab parts sequentially bhejo (naya chat sirf ek baar shuru karo, PART 0 se).
- Agar kisi part ka reply adhura kate ya error aaye, usi part ko dubara paste kar sakte ho, purane context ke saath Claude usse continue kar dega.
- Part 6 aur 7 (admin panel) sabse zyada important hai kyuki wahi se owner khud products/photos/price manage karega — in parts ko dhyan se check karna.
