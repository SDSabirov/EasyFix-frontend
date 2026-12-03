# Easy Fix Appliance – Sanity Studio

Edits the Google Ads landing pages at `https://easyfixappliance.com/ppc/<url>`: every text,
picture and service card of the brand template (Sub-Zero & Wolf, Miele, Thermador, Viking,
GE Monogram, La Cornue), and new pages on the same template.

The website reads the **published** version of each page from Sanity when someone visits it,
so a published change is live right away; no rebuild or deploy is needed. If Sanity can't be
reached, the six original pages fall back to the content built into the website
(`app/data/ppc_brand_landing.js`); pages created only in Sanity are unavailable until it's back.

## One-time setup

1. **Create the project:** go to [sanity.io/manage](https://www.sanity.io/manage) and create a
   project (the free plan is enough) with a dataset named `production`. Keep the dataset
   **public**: the website reads it without a token, and drafts stay private.
2. **Point the Studio at it:** copy `.env.example` to `.env` in this folder and set
   `SANITY_STUDIO_PROJECT_ID`.
3. **Install and log in:**
   ```sh
   cd studio
   npm install
   npx sanity login
   ```
4. **Import the current pages:** this builds `seed/ppc-pages.tar.gz` (the six pages and their
   65 pictures) and imports it:
   ```sh
   npm run seed:import
   ```
   `--replace` is used, so running it again resets those six pages to the built-in content.
5. **Publish the Studio:** this deploys it to `https://easyfix-appliance.sanity.studio`, and
   the first run asks to confirm that name:
   ```sh
   npm run deploy
   ```
   Invite editors under *Members* at sanity.io/manage.
6. **Connect the website:** set `NUXT_PUBLIC_SANITY_PROJECT_ID` in `wrangler.toml` (or as the
   project's environment variable in Cloudflare Pages), then redeploy the site once.

## Editing

- **Pictures:** after uploading, click the picture and drag the **hotspot** onto what must stay
  visible. Phones show a wide strip around it, and tablets a tall column.
- **Service cards:**
  - Tick *Product shot on a transparent background* for cut-out product pictures.
  - The cards switch from line drawings to pictures only when every card has a picture.
  - Each card is also an option in the form's "Appliance / Brand" list.
  - *Brand* and *Appliance type* are sent with the lead.
- **Lead tag:** tags the leads and Google Tag Manager events of the page. Keep it unchanged
  once ads run, or reports split.
- **New page:** create a *PPC landing page* and fill in every tab. Its *URL* is the address
  after `/ppc/`, and it is live as soon as it's published.

`npm run dev` runs the Studio locally at http://localhost:3333.
