# Renovoli Media website

The sales site for Renovoli Media: Meta ads, Instagram content, web catalogues and WhatsApp follow-up for Indian wedding photographers and filmmakers.

It is a plain static site, with no build step, hosted on Vercel (`vercel.json` turns on clean URLs, so `/thank-you` serves `thank-you.html`).

## Pages

- `index.html`: the landing page. In order: hero, partner studios, video testimonials, WhatsApp proof screenshots, case studies (with pop-up details), Meta ad results, the problem, the four-system method, portfolio library, deliverables, who it's for, packages, FAQ and footer. The privacy policy and terms open as pop-ups from the footer.
- `thank-you.html`: a confirmation page with the next steps to a strategy call.

## Booking buttons

Every Apply, Book and Contact button on the landing page opens a short pop-up form. It asks one question at a time (name, WhatsApp number, company, city, Instagram ID, monthly marketing budget as ₹25k–45k, ₹45k–70k or ₹70k+), and the next question only appears once the current one is answered. The last button opens WhatsApp to **+91 96115 43012** with this message and the answers filled in below it:

> Hi, I would like to book the strategy session. What slots are available?

The same button also saves the answers as a new row in the **Instagram DMs** tab of the lead sheet (see below). The buttons on `thank-you.html` skip the form and open WhatsApp directly.

The buttons carry `data-wa-link`. To change the number or the message, find and replace the `https://wa.me/...` link in both HTML files. To change a question, edit its `lead-step` block in `index.html` (`data-label` is the name shown in the WhatsApp message).

## Saving leads to the Google Sheet

`google-apps-script/lead-to-sheet.gs` is a small script that receives the form and adds the row. It matches columns by their header names, so columns can be moved but not renamed. City and budget go in **Notes**, **Status** is set to `CREATED`, and a phone number already in the tab is not added twice.

To set it up, signed in to the Google account that can edit the sheet:

1. Go to <https://script.google.com>, create a **New project**, and replace its code with the contents of `lead-to-sheet.gs`.
2. **Deploy > New deployment > Web app**. Set **Execute as** to *Me* and **Who has access** to *Anyone*, then approve the permission prompt.
3. Copy the web app URL (it ends in `/exec`) into `LEAD_SHEET_URL` in `index.html`.

After changing the script, use **Deploy > Manage deployments > Edit > New version**, which keeps the same URL.

## Assets

- `assets/styles.css`: all styles. Bump the `?v=` number in the `<link>` tags after editing, so browsers load the new file.
- `assets/logos/`: partner studio logos
- `assets/videos/`: testimonial videos and their thumbnails
- `assets/Results/`: WhatsApp and Meta Ads result screenshots
- `assets/samples/`: portfolio videos for the Our Work section

## Running it locally

Open `index.html` through any static server, for example:

```
npx http-server . -p 5181
```
