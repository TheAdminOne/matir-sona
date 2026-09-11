# Matir Sona (মাটির সোনা) — Live Website + SEO Launch & Maintenance Guide

**Live URL:** https://thefriendofficial.github.io/matir-sona/
**Repo:** https://github.com/TheFriendOfficial/matir-sona

---

## 1) What Was Built (deliverables)

| Item | Status |
|---|---|
| Home page (festival hero, collections, featured products, story, steps, reviews, CTA) | ✅ deployed |
| Shop page with filters: All / Durga Puja / Kali Puja / Saraswati Puja / Bengali Festive | ✅ deployed |
| 10 product pages (prices ₹189–₹549, specs, JSON-LD Product schema, related items) | ✅ deployed |
| About page (brand story + craft process) | ✅ deployed |
| Order page — form (name, phone, address, pincode, notes) → generates message → send on WhatsApp or Instagram | ✅ deployed |
| FAQ page (FAQPage structured data for rich snippets) | ✅ deployed |
| Policies (shipping, returns, care) + Contact + 404 | ✅ deployed |
| sitemap.xml, robots.txt, canonical URLs, Open Graph tags | ✅ deployed |
| Mobile-responsive, Bengali + English, festive design | ✅ deployed |

---

## 2) Your LIVE order flow (how customers order)

1. Customer opens a product → clicks **Order**
2. Order page opens with that product pre-selected (`?p=product-id`)
3. Customer fills name, phone, delivery address, pincode
4. On submit → order message preview → candidate clicks **Send on WhatsApp** (or Instagram)
5. **You** receive the message → confirm availability + payment (UPI/GPay/COD) → craft → ship

### ⚠️ ACTION REQUIRED (5 minutes) — before going live to customers
File: `js/main.js` (top of file, "BUSINESS CONFIG" section)

- `OWNER_WHATSAPP` — replace `919999999999` with **your real 10-digit number with country code** (e.g. `919876543210`). No spaces.
- `INSTAGRAM_HANDLE` — replace `matirsona.clay` with your real username.
- Update the footer + contact-page links that point to `https://www.instagram.com/` (use your real profile URL) and the `wa.me` numbers.

Then commit & push — the live site updates automatically (GitHub Pages rebuilds).

---

## 3) SEO — the 7-day ranking launch checklist

### Day 1 — Get indexed
1. Go to **Google Search Console** → Add property → URL prefix → `https://thefriendofficial.github.io/matir-sona/`
2. Verify (DNS or HTML file method — there's no guide necessary, Search Console walks you through it)
3. Submit **sitemap.xml**: `https://thefriendofficial.github.io/matir-sona/sitemap.xml`
4. Use **URL Inspection** to request indexing for: `/`, `/shop.html`, `/order.html`, and each product page
5. Repeat with **Bing Webmaster Tools**

### Day 2 — Local + Business presence
- Create a **Google Business Profile** ("Matir Sona") → category: Jewelry Store / Handicrafts. Add your West Bengal city, phone, WhatsApp, and link to `https://thefriendofficial.github.io/matir-sona/`
- Update your Instagram profile: add the website link in bio ✓ (important: Instagram now shows links in posts too)

### Day 3 — Structured data check
- Validate: https://validator.schema.org — paste your page URLs. Product + FAQ + Store schemas should pass with 0 errors.

### Day 4+ — Content & off-page (this is what actually ranks you)
- **Instagram**: post each product; write "Order at matirsona.in" in the caption (use your short link) — this builds the #1 backlink a tiny business can get.
- **Add reviews**: ask happy customers to leave a review on your Google Business Profile and tag your Instagram.
- **Consistent NAP** (Name, Address, Phone): same spelling everywhere (Instagram, Google, WhatsApp, site).
- **Freshness (Google loves it)**: every festival season, add 1–2 new products or a blog-style page (e.g. "Durga Puja jewellery trends 2026"). GitHub Pages = just push a new file.

### Keywords already targeted (long-tail = win)
`handmade clay jewellery`, `clay jewellery West Bengal`, `clay jewellery for Durga Puja`, `clay jewellery for Kali Puja`, `handmade jewellery Kolkata`, `terracotta jewellery India`, `festival jewellery for saree`, `mitti jewellery online India`

---

## 4) Monthly maintenance (repeat monthly — 15 min)

1. Check Search Console → top queries + any 404s (the 404.html page handles misses gracefully)
2. Add 1 new product or 1 fresh page (new products = new indexed URLs + sitemap update)
3. Update `sitemap.xml` `lastmod` when you change pages
4. Post 2–4 Instagram posts linking to the site
5. Reply to ALL customer messages within the hour (WhatsApp/Instagram) — good responses = repeat buyers + reviews
6. Every season, update prices/seasons on product pages (Google ranks fresh, accurate content higher)

---

## 5) Tech notes for you

- **All links are relative** → the site works at any subpath or your own domain later.
- **Images** are hotlinked from Pexels (free stock). Replace them with your real product photos in `images/products/` and update the `img src` — real photos convert far better and look unique to Google.
- To move to a **custom domain** later: buy a domain (e.g. `matirsona.in`), add a `CNAME` file with your domain in the repo root, and set it in the repo → Settings → Pages.
- To add a **second deployment** (e.g. Netlify) for redundancy: drag-and-drop the folder at https://app.netlify.com/drop (free).