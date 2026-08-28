## J9Education

Client site for Janine Peters, who runs two service lines under one brand: Maths with Mrs P (1:1/small-group maths tutoring + online revision courses) and East Sussex Schools Careers Fairs (careers fair organising for local schools). Built freelance, hand-coded, no framework.

Live: j9education.com

## Stack

Plain HTML, CSS, and vanilla JS. No build step, no bundler, no dependencies. Deployed via GitHub Pages with a custom domain (CNAME). Open any .html file directly in a browser to preview — nothing needs compiling.

Structure
index.html      About page — Janine's bio, links into the two services below
tutoring.html   Tutoring page — tabbed: Private Tuition / Online Courses /
                Testimonials / Terms
careers.html    Careers Fair page — tabbed: Upcoming Events / Sponsor Info /
                School Info / Exhibitor Info
content.js      Editable data: pricing + online course term dates
script.js       Tab-swap logic + renders the term schedule from content.js
styles.css      All styling
assests/        Images (logo, headshot, careers logo) — folder name is a
                typo, left as-is since renaming means updating every <img>
                and <link> reference across all three pages
CNAME           GitHub Pages custom domain config (j9education.com)
Why the layout works this way

Client requirement: no scrolling to find information, but there's too much content (especially Terms) to fit one screen. Solution: each of Tutoring and Careers Fair is a single page with a row of buttons (styled from Janine's original design) that swap the content panel below them in place — no page navigation, no scroll-hunting.

The Terms panel is the one exception: it's long (payment/cancellation/ termination policy, twice over), so it scrolls inside its own contained box rather than stretching the page. Header and tab buttons stay fixed above it.

The same tab-swap function (initTabs in script.js) drives both the page-level tabs and the nested Term 1 / Term 2 toggle inside the Online Courses panel — one generic implementation, reused rather than duplicated.

Editing content
Pricing — ONLINE_COURSE_PRICE and SUMMER_TRANSITION_PRICE in content.js. Every place a price appears on the site reads from these two constants, so a price change is a one-line edit, not a find-and-replace across HTML files.
Course dates/sessions — COURSE_TERMS array in content.js. Add a new term object to add a new term; the schedule UI renders itself from this data on page load.
Everything else (bio text, testimonials, fair listings, terms text) is written directly into the relevant HTML file — there's little enough of it that a data layer isn't worth the indirection.
Known open item

SUMMER_TRANSITION_PRICE is currently null. The source content (Janine's PowerPoint) had three conflicting figures for the summer transition course price across hidden slides. Rather than guess, the site omits that price entirely until she confirms — see the comment above the constant in content.js. Set it once confirmed; the site will pick it up automatically wherever data-price="summer-transition" is used.

## Deployment

GitHub Pages, serving from main. Custom domain is set via the CNAME file — don't delete it or the custom domain routing breaks.
