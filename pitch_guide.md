# Simply Coffie — Freelancer's Pitch & Business Guide

Congratulations! You now have a custom-built, fully responsive, premium-styled website for a real business (**Simply Coffie** in Houston, TX). 

Because they currently link their "Website" button on Google Maps directly to their **Instagram page**, they are the perfect target for a website pitch. But even if you want to sell this to a coffee shop or cafe **in your own local neighborhood**, you can customize this template in 30 minutes and present a fully working site.

This guide outlines exactly how to deploy this site for free, find clients, and pitch them to hit your target of **$100 to $150 every month**.

---

## Part 1: How to Deploy the Site Online for FREE
To pitch a client, you need to show them a live, clickable link of their website. Doing this separates you from 99% of other freelancers who only send boring text pitches.

We recommend deploying on **Vercel** or **Netlify** because they are 100% free, take 2 minutes to set up, and handle deployment instantly.

### Option A: Drag-and-Drop Deployment on Netlify (Easiest)
1. Go to [Netlify](https://www.netlify.com/) and sign up for a free account.
2. Go to your dashboard and look for the **"Add new site"** -> **"Deploy manually"** section.
3. Drag your entire `Coffe Store` folder from your desktop and drop it into the upload box on Netlify.
4. Netlify will deploy it in 5 seconds and give you a free live URL (e.g., `https://lovely-coffee-site.netlify.app`).
5. Go to "Site Settings" and change the site name to something professional (e.g., `https://simply-coffie-concept.netlify.app`).

### Option B: Deploying via GitHub Pages
If you are familiar with git:
1. Create a free repository on GitHub called `simply-coffie`.
2. Push your `Coffe Store` files to that repository.
3. Go to the repository **Settings** -> **Pages** tab.
4. Under "Build and deployment", select the `main` branch as the source and click Save.
5. Your site will be live at `https://yourusername.github.io/simply-coffie/` within a minute.

---

## Part 2: Pitching "Simply Coffie" Directly
Since we designed this site specifically for **Simply Coffie**, you can reach out to them first. Here is a high-converting, friendly, and low-pressure template to send them via Instagram DM or their business contact email.

### Instagram DM / Email Script (Copy & Paste)
> **Subject (if emailing):** Website Concept for Simply Coffie on W 24th St
>
> "Hi Simply Coffie Team! ☕️
>
> My name is [Your Name], and I'm a local web designer. I recently visited your area and saw your gorgeous black shipping-container cafe online. I absolutely love your modern industrial aesthetic and your stellar 4.5-star Google rating!
>
> While looking you up, I noticed that your website link on Google Maps points directly to Instagram. While Instagram is amazing for photos, having a fast, dedicated home for your cafe helps search engines rank you higher and makes it easier for customers to find your menu, hours, and directions instantly.
>
> I loved your space so much that I built a custom website concept for you as a design project. It features a matte industrial-black style to match your container, an interactive food & drink menu, a stylized map, and full mobile optimization.
>
> You can view the live interactive concept here: **[INSERT YOUR NETLIFY / GITHUB URL HERE]**
>
> If you like the website and would like to use it for Simply Coffie, I'd love to hand over the files and hook up a custom domain (like simplycoffie.com) for a very reasonable, one-time price of **$150**.
>
> If not, no worries at all! Keep making some of the best specialty roasts in Houston.
>
> Warmly,
> [Your Name]
> [Your Portfolio Link / Social Link]"

---

## Part 3: Pitching Local Cafes in Your Own Area
If you want to secure clients in your own city (where you can even walk in, order a coffee, and meet the owner!), follow this simple blueprint.

### Step 1: Find the Right Prospects
1. Open Google Maps.
2. Search for: `"coffee shop near me"`, `"bakery near me"`, `"local bistro"`, or `"handyman near me"`.
3. Look for businesses that have:
   * A **4.0+ star rating** (meaning they are popular and have cash flow to spend on marketing).
   * **BUT** either have **no website**, a broken link, a basic Facebook page link, or a website that looks like it was built in 2005.

### Step 2: Customize the Code for Them in 30 Minutes
Once you find a prospective local coffee shop (e.g., "Roast & Crumble"), you can easily clone our code and adapt it:
1. **Change the Brand Name**: Open `index.html` and use a search-and-replace to change "Simply Coffie" to "Roast & Crumble". Update the operational hours, address, phone number, and Google Maps embed link.
2. **Swap the Styling Theme (30 seconds)**: Open `style.css` and modify the HSL variables at the very top. For example, if the new shop has a warm, rustic-wooden theme:
   ```css
   :root {
       /* Change colors to warm browns and warm wood tones */
       --color-dark-bg: hsl(20, 15%, 10%);     /* Very dark coffee brown */
       --color-light-bg: hsl(35, 30%, 93%);    /* Creamy almond beige */
       --color-accent: hsl(25, 60%, 50%);      /* Warm rust / terracotta accent */
       ...
   }
   ```
   *Because of our CSS design, changing these three variables instantly changes the entire website's look to match their branding perfectly!*
3. **Change the Images**: Replace `hero.png` with a nice high-resolution photo of their cafe (you can save it from their Google Maps photos, or take a picture with your phone, or use a high-quality free image from Unsplash).

### Step 3: Deploy and Send the Pitch
Once customized, upload it to a new free Netlify project (e.g., `roast-and-crumble-concept.netlify.app`) and send them the pitch script customized with their cafe name!

---

## Part 4: The Secret to Passive Income: The Subscription Model
Instead of charging a one-time fee of $150, you can offer them a **Subscription Model**. This is the absolute best way to eliminate financial stress because it builds **predictable monthly income**.

### How it works:
Instead of saying: *"Pay me $150 to buy this website,"* say:
> *"I will host, secure, and maintain this premium website for you for just **$25 per month**. This includes free updates to your menu items, pricing, or hours whenever you need them. No setup fees, no lock-in contracts."*

### Why this is a win-win:
* **For the Business**: They don't have to pay a massive upfront fee. $25/month is less than the cost of a single coffee cup a day. It is an extremely easy "Yes" for them.
* **For You**: 
  * You host the site on Netlify or Vercel for **$0/month** (it costs you nothing!).
  * You register their domain name (e.g., on Namecheap) for **$10/year**.
  * Each client brings you **$25/month in pure profit**.
  * **Just 6 clients = $150/month in recurring passive revenue.**
  * Café menus and hours rarely change, so you will only spend 15 minutes a month doing tiny text edits for them. It is highly sustainable.

---

## Next Steps
1. Deploy this code on Netlify or GitHub Pages to get your live demo link.
2. Find the Instagram page of **Simply Coffie** or a local cafe near you and send them a friendly DM containing your live link.
3. Keep this template safe. You now possess a highly professional, reusable asset that can generate hundreds of dollars of freelance income whenever you need it.
