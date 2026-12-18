# Content inventory: items pending client validation

| Item | Status on the site | Action needed |
|---|---|---|
| Photographs | Real job-site photos (Dec 2026): 72 photos from one residential water mitigation project, from the client's "Web Portfolio" PDF, in `src/assets/images/projects/water-mitigation/` and on `/our-work`. They also replace the AI image on the Water Damage, Water Extraction and Structural Drying pages and in the CTA band. Photos where the uniform logo was added digitally carry an asterisk note. The fire, mold and storm images are still AI-generated illustrations ("NOB" logos); the kitchen image is of unknown origin. The "Photos by Area" PDF only holds 200px thumbnails and was not used. | Send real fire, mold and storm job photos (originals, not thumbnails) to replace the remaining AI images. |
| Atlanta photos | 4 open-licence images from Wikimedia Commons (USGS, FEMA, CC BY 2.0), credited in the footer. | None. |
| Address | Not published. The directory address "1 Philips Dr NW" is a downtown arena. | Confirm whether there is an office address. The business is set up as a service-area business. |
| Years of experience | "25 years" (Qdexx directory) **not** published. | Confirm and add to the About page if it is accurate. |
| Certifications, licences, insurance | None published (the old site said "certified" without naming anything). The client holds a water damage technician certification and wants its logo on the site (Dec 2026). | Get the logo file (SVG or PNG with transparent background), the certifying body and the certificate type, and confirm the body's logo-use rules before publishing it. |
| Office hours | Only the 24/7 emergency line is published. Directory hours contradict each other. | Confirm. |
| Service area | "Atlanta and nearby communities". No city pages were created. | Provide the actual list of cities/counties before creating location pages. |
| Social media | Instagram @ndb.restoration.services (linked from the old site). The old Facebook link pointed only to facebook.com, so it was omitted. | Confirm both profiles. |
| Tree services and construction | Mentioned on the About and Storm pages. The old URLs redirect (301) to Storm and Residential. | Decide whether they deserve their own pages. |
| Commercial property types | Generic examples (offices, multi-unit). | Confirm the property types they actually serve. |
| Legal pages | Drafted for this implementation. | Have them reviewed by legal counsel. |
| Form / CRM | Not connected: without `PUBLIC_FORM_ENDPOINT` the form says so honestly and directs users to call. | Create the endpoint (Formspree/Web3Forms/CRM) and set it in `.env`. |
| GA4 / GTM / Ads / Search Console | Ready but no IDs (none were invented). | Set them in `.env`. Configure Ads conversions in GTM using the events below. |
