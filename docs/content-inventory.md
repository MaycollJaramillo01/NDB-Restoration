# Content inventory: items pending client validation

| Item | Status on the site | Action needed |
|---|---|---|
| Photographs | The original site's images (water, fire, mold, storm) are AI-generated: one carries a Gemini watermark (cropped out), and the logos on the suits are distorted ("NOB"). They are used as illustrations only, never as project photos. The spray and kitchen images are of unknown origin. | Replace with real job-site photos (crew, equipment, before/after). Then add the Projects / Our Work page (not published for now). |
| Atlanta photos | 4 open-licence images from Wikimedia Commons (USGS, FEMA, CC BY 2.0), credited in the footer. | None. |
| Address | Not published. The directory address "1 Philips Dr NW" is a downtown arena. | Confirm whether there is an office address. The business is set up as a service-area business. |
| Years of experience | "25 years" (Qdexx directory) **not** published. | Confirm and add to the About page if it is accurate. |
| Certifications, licences, insurance | None published (the old site said "certified" without naming anything). | Provide IICRC or state licence numbers if they exist. |
| Office hours | Only the 24/7 emergency line is published. Directory hours contradict each other. | Confirm. |
| Service area | "Atlanta and nearby communities". No city pages were created. | Provide the actual list of cities/counties before creating location pages. |
| Social media | Instagram @ndb.restoration.services (linked from the old site). The old Facebook link pointed only to facebook.com, so it was omitted. | Confirm both profiles. |
| Tree services and construction | Mentioned on the About and Storm pages. The old URLs redirect (301) to Storm and Residential. | Decide whether they deserve their own pages. |
| Commercial property types | Generic examples (offices, multi-unit). | Confirm the property types they actually serve. |
| Legal pages | Drafted for this implementation. | Have them reviewed by legal counsel. |
| Form / CRM | Not connected: without `PUBLIC_FORM_ENDPOINT` the form says so honestly and directs users to call. | Create the endpoint (Formspree/Web3Forms/CRM) and set it in `.env`. |
| GA4 / GTM / Ads / Search Console | Ready but no IDs (none were invented). | Set them in `.env`. Configure Ads conversions in GTM using the events below. |
