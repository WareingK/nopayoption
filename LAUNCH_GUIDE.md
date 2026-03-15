# SubFree Launch Guide — Complete Step-by-Step for Beginners

Everything you need to go from zero to a live, money-making website.
No coding experience required. Follow each phase in order.

---

## PHASE 1: GET YOUR ACCOUNTS READY (Do This First — All Free)

Before touching any code, sign up for these accounts. All are free.

### 1.1 — GitHub Account (stores your website code)

- Go to https://github.com/signup
- Create a free account with your email
- Remember your username and password — you'll need them

### 1.2 — Vercel Account (hosts your website for free)

- Go to https://vercel.com/signup
- Click "Continue with GitHub" and connect the GitHub account you just made
- This is where your site will live on the internet — completely free hosting

### 1.3 — Google Account (for AdSense and Analytics)

- If you already have a Gmail, you're set
- If not, create one at https://accounts.google.com/signup
- You'll use this for Google AdSense (ads) and Google Analytics (tracking visitors)

### 1.4 — Buy Your Domain Name (~$10/year)

Your domain is your website's address. Here are good options for SubFree:

**Where to buy:**
- Namecheap: https://www.namecheap.com (recommended for beginners, cheapest)
- Google Domains: https://domains.google.com
- Porkbun: https://porkbun.com (also very affordable)

**Suggested domain names (check what's available):**
- subfree.app
- subfree.io
- subfree.co
- getsubfree.com
- subfreetools.com
- nosubscription.app

**How to buy on Namecheap:**
1. Go to namecheap.com
2. Search for your desired domain name
3. Add to cart and checkout (~$8-12/year)
4. Turn ON "Auto-Renew" so you don't lose your domain

---

## PHASE 2: SIGN UP FOR AFFILIATE PROGRAMS (How You Make Money)

These are the programs where companies pay YOU when someone clicks
your link and signs up for their paid plan. Each takes 5-10 minutes to apply.

**Apply to ALL of these — the more you have, the more you earn:**

### HIGH PRIORITY (Best Commissions)

| Program | Commission | Apply Here |
|---------|-----------|------------|
| Notion | 50% of year 1 revenue | https://www.notion.com/affiliates |
| LanguageTool | 50% per sale | https://www.shareasale.com/join/LanguageTool |
| pCloud | 20-30% per sale | https://www.pcloud.com/affiliate.html |
| ProWritingAid | 25% recurring | https://prowritingaid.com/en/Home/Affiliates |
| Bitwarden | Partner program | https://bitwarden.com/partners/become-a-partner/ |

### MEDIUM PRIORITY

| Program | Commission | Apply Here |
|---------|-----------|------------|
| Mega | Affiliate program | https://mega.nz/pro/aff |
| Brevo (Sendinblue) | Per sale | Check their website affiliate page |
| MailerLite | 30% recurring | https://www.mailerlite.com/affiliate-program |
| Pixlr | Via Impact.com | https://app.impact.com (search "Pixlr") |
| Lunacy / Icons8 | Affiliate program | https://icons8.com/affiliates |

### TIPS FOR GETTING APPROVED

- When they ask "How will you promote?" say: "I run a software review and comparison website called SubFree that helps users find free alternatives to paid subscriptions."
- When they ask for your website URL, put your domain (even if it's not live yet, many approve based on your application)
- Some programs approve instantly, others take 1-3 business days
- Once approved, you'll get a unique link for each program — save these!

### WHAT TO DO WITH YOUR AFFILIATE LINKS

Once approved, you'll receive links that look something like:
- `https://www.pcloud.com/?ref=abc123`
- `https://notion.so/?r=your-code`

Open the file `src/App.jsx` and find the AFFILIATE LINK CONFIG section
at the top. Replace each tool's `url` with your affiliate link. Example:

**Before:**
```
{ name: "pCloud", url: "https://www.pcloud.com", ...
```

**After:**
```
{ name: "pCloud", url: "https://www.pcloud.com/?ref=YOUR_ID", ...
```

Only replace URLs for tools where you have an affiliate link.
Tools without affiliate links (like GIMP, Blender, etc.) stay as-is — they're
there to build trust and provide real value to visitors.

---

## PHASE 3: SET UP YOUR NEWSLETTER (Revenue Stream #2)

Your newsletter collects emails so you can send weekly free-tool recommendations.
Companies will pay you $50-500 to feature their tool in your newsletter.

### Recommended: Buttondown (simplest, free for first 100 subscribers)

1. Go to https://buttondown.com
2. Sign up for free
3. You'll get a subscriber form/embed code
4. Later, you'll connect this to the newsletter signup on your site

### Alternative: MailerLite (free for 1,000 subscribers)

1. Go to https://www.mailerlite.com
2. Sign up and verify your email
3. Create a "Group" called "SubFree Subscribers"
4. Get your form embed code from the Forms section

---

## PHASE 4: DEPLOY YOUR WEBSITE (Getting It Live on the Internet)

### Step 1: Install Node.js on your computer

Node.js is what runs your website code. Download and install it:

1. Go to https://nodejs.org
2. Download the LTS (Long Term Support) version
3. Run the installer — click Next through everything, keep all defaults
4. To verify it worked, open Terminal (Mac) or Command Prompt (Windows)
5. Type: `node --version` and press Enter
6. You should see something like `v20.x.x`

### Step 2: Install Git

Git lets you upload code to GitHub.

- **Mac:** Open Terminal and type `git --version` — it may already be installed. If not, it will prompt you to install it.
- **Windows:** Download from https://git-scm.com/download/win and install with defaults.

### Step 3: Upload the project to GitHub

**Option A — Using GitHub.com (easier for beginners):**

1. Go to https://github.com/new
2. Name your repository: `subfree`
3. Set it to "Public"
4. Click "Create repository"
5. On your computer, open Terminal/Command Prompt
6. Navigate to where the SubFree project folder is
7. Run these commands one at a time:

```bash
cd subfree
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/subfree.git
git push -u origin main
```

Replace YOUR_USERNAME with your actual GitHub username.

### Step 4: Connect to Vercel (makes it live)

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. It will show your GitHub repositories — select "subfree"
4. Framework Preset: Select "Vite"
5. Click "Deploy"
6. Wait 1-2 minutes — Vercel builds and deploys your site
7. You'll get a URL like `subfree.vercel.app` — your site is now live!

### Step 5: Connect your custom domain

1. In Vercel, go to your project → Settings → Domains
2. Type in the domain you bought (e.g., `subfree.app`)
3. Vercel will show you DNS records to add
4. Go to your domain registrar (Namecheap, etc.)
5. Find "DNS Settings" or "Advanced DNS"
6. Add the records Vercel tells you to (usually an A record and CNAME)
7. Wait 5-30 minutes for it to propagate
8. Your site is now live at your custom domain!

---

## PHASE 5: SET UP ADS (Revenue Stream #3)

### Google AdSense (recommended to start)

1. Go to https://adsense.google.com
2. Sign in with your Google account
3. Add your website URL
4. Google will review your site (can take 1-14 days)
5. **Important:** Your site needs some traffic and content before Google approves it.
   It's OK to apply right away but don't worry if it takes time.
6. Once approved, you'll get a publisher ID (looks like `ca-pub-1234567890123456`)
7. Open `index.html` in your project
8. Find the AdSense comment block and uncomment it, replacing the publisher ID

### BuySellAds / Carbon Ads (premium tech ads — apply later)

Once your site gets 10,000+ monthly pageviews:
1. Apply at https://www.buysellads.com/publishers
2. Or apply for Carbon Ads at https://www.carbonads.net
3. These pay significantly more than AdSense for tech audiences

---

## PHASE 6: GET TRAFFIC (The Most Important Part)

Your site won't make money without visitors. Here's how to get them:

### Week 1: Launch Buzz

1. **Product Hunt** — Submit at https://www.producthunt.com/posts/new
   - Best to launch on a Tuesday or Wednesday
   - Write a compelling tagline like: "Find free alternatives to every paid app"
   
2. **Reddit** — Post in these subreddits:
   - r/InternetIsBeautiful
   - r/SideProject
   - r/webdev
   - r/software
   - r/freesoftware
   - r/degoogle
   
3. **Hacker News** — Submit as "Show HN: SubFree — Free alternatives to every paid app"
   - https://news.ycombinator.com/submit

4. **Twitter/X** — Post about it with hashtags:
   - #buildinpublic #sideproject #freesoftware #opensource

### Ongoing: SEO (Search Engine Optimization) — This Is Your Gold Mine

The phrase "free alternative to [X]" gets searched millions of times per month.
This is how you get free, ongoing traffic from Google.

**Write blog posts targeting these keywords:**
- "Best free alternative to Photoshop 2026"
- "Free Slack alternatives for teams"
- "Cancel your Adobe subscription — use these instead"
- "10 free alternatives to expensive software"
- "Best open source productivity tools"

**Where to add a blog:**
- Add a `/blog` section to your site (I can help build this)
- Or use a free platform like Hashnode (https://hashnode.com) or Ghost

**SEO basics for beginners:**
1. Each blog post should target ONE main keyword
2. Put the keyword in the title, first paragraph, and a few subheadings
3. Make posts at least 1,000 words
4. Link back to your main SubFree directory
5. Google takes 2-6 months to start ranking your content — be patient

---

## PHASE 7: ONGOING MAINTENANCE (Keep It Growing)

### Weekly (30 minutes):
- Add 1-2 new tool comparisons to the directory
- Send a newsletter to your subscribers with the week's best finds

### Monthly (1 hour):
- Write 1-2 SEO blog posts targeting "free alternative to X" keywords
- Check your analytics to see which pages get the most traffic
- Update any broken links or outdated tool information
- Check affiliate program dashboards for earnings

### Quarterly:
- Add new categories based on what people are searching for
- Look for new affiliate programs to join
- Consider adding a "Submit a Tool" form so users contribute content for you

---

## REVENUE EXPECTATIONS (Being Realistic)

**Month 1-3:** $0-50
- Building traffic, getting indexed by Google
- A few affiliate clicks starting to come in

**Month 3-6:** $50-300/month
- SEO starting to rank, more organic traffic
- Affiliate commissions accumulating
- AdSense generating small but steady revenue

**Month 6-12:** $300-2,000/month
- Strong SEO rankings for multiple keywords
- Newsletter growing, sponsored features possible
- Affiliate income compounding

**Year 2+:** $1,000-5,000+/month
- Established authority site
- Multiple SEO-ranked blog posts driving traffic
- Diversified revenue: affiliates + ads + sponsored newsletter + sponsored listings

These numbers are based on similar directory sites. Actual results depend on
how consistently you add content and promote the site.

---

## YOUR PROJECT FILES — WHAT EVERYTHING DOES

```
subfree/
├── index.html          ← Main HTML file (SEO meta tags, AdSense code goes here)
├── package.json        ← Project dependencies
├── vite.config.js      ← Build tool configuration
├── public/
│   ├── favicon.svg     ← Browser tab icon
│   └── robots.txt      ← Tells Google how to crawl your site
└── src/
    ├── main.jsx        ← React entry point (don't need to edit)
    ├── index.css       ← All the styling
    └── App.jsx         ← MAIN FILE — all your tools, links, and content
```

**The file you'll edit most is `src/App.jsx`** — this is where you:
- Add/remove tools and alternatives
- Replace URLs with your affiliate links
- Update descriptions and ratings
- Add new categories

---

## QUICK REFERENCE: ALL IMPORTANT LINKS

| What | Link |
|------|------|
| GitHub | https://github.com |
| Vercel (hosting) | https://vercel.com |
| Node.js | https://nodejs.org |
| Google AdSense | https://adsense.google.com |
| Google Analytics | https://analytics.google.com |
| Namecheap (domains) | https://namecheap.com |
| Product Hunt | https://producthunt.com |
| Notion Affiliates | https://notion.com/affiliates |
| LanguageTool Affiliates | https://shareasale.com/join/LanguageTool |
| pCloud Affiliates | https://pcloud.com/affiliate.html |
| ProWritingAid Affiliates | https://prowritingaid.com/en/Home/Affiliates |
| Bitwarden Partners | https://bitwarden.com/partners/become-a-partner/ |
| Buttondown (newsletter) | https://buttondown.com |
| MailerLite (newsletter) | https://mailerlite.com |
| Google Search Console | https://search.google.com/search-console |

---

## NEED HELP?

Come back to this conversation anytime and ask me to:
- Add more tools to the directory
- Build a blog section
- Create social media graphics for launch
- Write SEO blog post drafts
- Fix any issues you run into
- Add new features to the site

Good luck! The most important thing is to START and be consistent.
Even 30 minutes a week of adding content will compound over time.
