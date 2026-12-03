# Easy Fix Appliance – Sanity Studio

Edits the Google Ads landing pages at `https://easyfixappliance.com/ppc/<url>`: every text,
picture and service card of the brand template (Sub-Zero & Wolf, Miele, Thermador, Viking,
GE Monogram, La Cornue), and new pages on the same template.

The website reads the **published** version of each page from Sanity, so a published change
shows within about a minute (pages are cached that long); no rebuild or deploy is needed.
Sanity decides which pages exist: unpublishing or deleting a page takes its URL offline, and
changing its URL moves it. If Sanity can't be reached, the six original pages fall back to
the content built into the website (`app/data/ppc_brand_landing.js`), and pages created only
in Sanity are unavailable until it's back.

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
   Do this **before** connecting the website (step 6), or the six pages would 404 until
   it's done. `--replace` is used, so running it again resets those six published pages to
   the built-in content. Discard any open drafts of them first, and note that their pictures
   disappear for a few seconds while the import uploads them.
5. **Publish the Studio:** this deploys it to `https://easyfix-appliance.sanity.studio`, and
   the first run asks to confirm that name:
   ```sh
   npm run deploy
   ```
   Invite editors under *Members* at sanity.io/manage.
6. **Connect the website:** set the project ID as `projectId` under `runtimeConfig.public.sanity`
   in `nuxt.config.ts` (it's not a secret) and deploy the site once. Don't add an empty
   `NUXT_PUBLIC_SANITY_PROJECT_ID` to `wrangler.toml`: its `[vars]` override that value at
   runtime.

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
