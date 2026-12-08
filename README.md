# Auron Advisors website

The website for **auronadvisors.com**: plain HTML, CSS and JavaScript, with no build step. Hosted as a Render Static Site.

## What's in this folder

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services |
| `roles.html` | Hire talent (dedicated professionals) |
| `industries.html` | Industries |
| `security.html` | Security |
| `about.html` | About and FAQs |
| `insights.html` | Insights (blog articles) |
| `contact.html` | Contact form |
| `privacy.html` | Privacy policy |
| `404.html` | Page not found |
| `assets/site.css` | All styles |
| `assets/site.js` | Mobile menu and contact form |
| `render.yaml` | Render settings |
| `sitemap.xml`, `robots.txt` | For Google |

## Publish it (one time)

1. **GitHub:** create a new repository named `auron-website`. Click **uploading an existing file**, drag in *everything inside this folder* (including the `assets` folder), then click **Commit changes**.
2. **Render:** sign up at render.com with your GitHub account. Click **New +** and choose **Static Site**, then pick the `auron-website` repo.
   - Branch: `main`
   - Build command: *(leave empty)*
   - Publish directory: `.`
   - Click **Create Static Site**. In a minute or two your site is live at `something.onrender.com`.
3. **Your domain:** in Render, open the site and go to **Settings → Custom Domains**. Add `auronadvisors.com` and `www.auronadvisors.com`. Render shows you DNS records. Add them where you bought the domain (GoDaddy, Namecheap, Hostinger and so on). HTTPS turns on automatically once DNS is working.

After that, every change saved to the `main` branch on GitHub goes live by itself.

## Turn on the contact form

The form uses Web3Forms, a free service that emails each submission to you.

1. Go to https://web3forms.com and enter the email address that should receive enquiries. You'll get an **access key**.
2. In `contact.html`, find `data-key="YOUR_WEB3FORMS_ACCESS_KEY"` and paste your key in its place.
3. Commit the change. Until a key is added, the form tells visitors to email you instead.

## Check before launch

- [ ] **Email:** the site uses `hello@auronadvisors.com`. Create that mailbox, or replace it in `assets/site.js` and the pages.
- [ ] **Claims:** read every page and keep only what is true for your firm. Check especially:
  - the security controls on `security.html`
  - the software list on the home page
  - the roles, services and the "reply within one business day" promise
- [ ] **Certifications:** if you hold SOC 2 or ISO 27001, add them to `security.html`. Do not add any you do not hold.
- [ ] **Working hours:** the home-page timeline assumes a 9:30 AM–6:30 PM IST team serving US clients. Adjust it if yours differ.
- [ ] **Add if you have them:** phone number, office address, LinkedIn page, team photos and real client testimonials (with the client's permission).
- [ ] **Privacy policy:** have `privacy.html` reviewed by your legal adviser.
