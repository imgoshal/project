# No-Code Handoff Guide

This website is built as a static, no-framework site so it can be shared with a client or recreated in a no-code builder without a development setup.

## Quick client preview

1. Zip these files together:
   - `index.html`
   - `academy.html`
   - `study-centre.html`
   - `advisory.html`
   - `group.html`
   - `contact.html`
   - `styles.css`
   - `script.js`
2. Upload the zip or folder to a static preview host such as Netlify Drop, Vercel, Cloudflare Pages, or GitHub Pages.
3. Share the generated preview URL with the client.

## No-code builder recreation

Use the site as the approved design and copy source for Webflow, Framer, Wix Studio, WordPress, or Squarespace.

### Global design tokens

- Charcoal: `#1c1c2e`
- Body text: `#3a3a5c`
- Background: `#ffffff`
- Border: `#d8d8e4`
- Warm surface: `#f7f5f0`
- Accent: `#8f6d3f`
- Radius: 18px cards, 28px major panels
- Font: Inter or the platform's closest modern sans-serif

### Main navigation

The Group | Practices | Track Record | Locations | Contact

Practices dropdown:

- Academy
- Study Centre
- Advisory

### Recommended build structure

1. Create the shared header and footer first.
2. Build the Home page sections: Hero, Three Practices, Ecosystem, Track Record, Institutional Partnership, Locations, Contact.
3. Build each practice page using the matching HTML page as content reference.
4. Use cards, split sections, and CTA bands consistently across every page.
5. Connect the contact form to the no-code platform's native form handling or to the client's CRM.

## Contact form note

The static version opens an email draft to `office@wayforward.co.in`. In a no-code platform, replace this with native form handling before publishing.
