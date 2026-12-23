# Blue Banana homepage

A working build of `20260709_bb_homepage_template.xd` (Web 1920 artboards), with the menu structure from bluebanana.com/en_GB.

## Viewing it

- Open the hosted preview (GitHub Pages), or
- download this folder and double-click `index.html`.

The design source files (XD, PSDs) aren't in this repository, only the finished website.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Page markup: header and mega menus, banners, product rows, Summer blocks, newsletter, footer, cart drawer |
| `cart.html` | Cart page: same header and footer as the homepage, cart lines, order summary, "You May Also Like" |
| `taxon.html` | Taxon (product list) page for Alternative Clothing: same header, footer and cart drawer as the homepage |
| `style-inspo.html` | Style Gallery page: the live style-inspo gallery rebuilt in the new style, with a Shop The Look panel |
| `outfit-builder.html` | Outfit Builder: pick an aesthetic, then mix and match five product carousels, with Randomise and Add Outfit To Cart (see [Outfit Builder](#outfit-builder-outfit-builderhtml)) |
| `css/outfit-builder.css` | Outfit Builder styles. Loads after `gallery.css`, which gives it the breadcrumbs, title, style tiles and Get Featured block |
| `js/outfit-builder.js` | Outfit Builder: aesthetic picker, carousels, Randomise, sizes, total and Add Outfit To Cart |
| `new-in.html` | New In page: new arrivals as a timeline of drops, with category and brand filters and "New Since Your Visit" |
| `blog.html` | Main Blog Page: the live blog index rebuilt in the new style, with topic filters and Load More (see [Main Blog Page](#main-blog-page-bloghtml)) |
| `css/blog.css` | Main Blog Page styles, built on the tokens and components in `styles.css` (breadcrumbs and Load More copied from `gallery.css`, the topic pills placed as the taxon page's sub taxon pills) |
| `js/blog.js` | Main Blog Page: topic filters (kept in the address), Load More, Older Posts and the topic links |
| `blog-post.html` | Blog Post: the Xmas 2026 Gift Guide post rebuilt in the new style, with the Style Gallery's Featured Looks block and Shop The Look (see [Blog Post](#blog-post-blog-posthtml)) |
| `blog-<slug>.html` | The other 39 posts on the Main Blog Page, rebuilt the same way, one page each, named after the live post's URL (see [The other blog posts](#the-other-blog-posts-blog-slughtml)) |
| `css/blog-post.css` | Styles for every blog post page: the title block, the article text (plain editor elements and the editor's extras), sale box, Featured Products, tags and Related Posts. Loads after `gallery.css`, which gives it the breadcrumbs, Featured Looks and Shop The Look |
| `new-order-leaflet.html` | The A7 trifold piercing leaflet, outside and inside, scaled to fill the window. It's the leaflet's HTML export as supplied, with a fit-to-window script, the `noindex` tag and a "Back to Homepage" text link (same style as the till display page) added. Linked from Key Pages as "New Order Leaflet" |
| `inner-circle-till-display.html` | The Inner Circle till display graphic (`images/display/inner-circle-till-display.jpg`, 1920 x 1080) shown as large as it fits on a white page, with a plain "Back to Homepage" text link above it. `noindex`. Linked from Key Pages as "Inner Circle Till Display", under Inner Circle Landing Page |
| `sale-email.html` | The Sale email (selected clothing and accessories, plus the 2 for £65 band hoodies offer) in the new site style: a 600px table-based email with inline styles, so it can be pasted into Keap. Header image in `images/email/`. In this copy the Blue Banana logo links to the project homepage; the copy that gets sent should link to bluebanana.com. `noindex`. Linked from Key Pages as "Sale Email", under New Order Leaflet. Hand-off notes for sending are in the comment at the top of the file |
| `product.html` | Product page for a piercing product: gallery, sizes, Add to Cart with an "Added to Cart" panel, pop-ups, accordions, reviews, range block |
| `css/styles.css` | All styles. Brand colours from the XD document library are variables at the top |
| `checkout.html` | One Step checkout: one page (after the Disturbia checkout) with express buttons, contact, delivery address, delivery method, payment, billing address and the order confirmation (see [Checkout page](#checkout-page-checkouthtml)) |
| `css/cart.css` | Cart page styles, built on the tokens and components in `styles.css` |
| `css/checkout.css` | Checkout styles, shared by both checkout versions. The pages also load `cart.css` for the order summary, discount drawers, express buttons and notices |
| `checkout-steps.html` | Multi-step checkout: the live checkout's four steps (Address, Shipping, Payment, Complete) with the full shop header (see [Multi-step checkout](#multi-step-checkout-checkout-stepshtml)) |
| `login.html` | Login page, rebuilt from bluebanana.com/en_GB/login (copied 10 December 2026): Registered Customers sign-in (email, password with Show/Hide, Remember Me, Forgot Password?), New Customers (Create An Account, Login With Facebook / Google / Amazon), the Phone Lines box, account benefits and Account FAQs. Same header, footer and cart drawer as the homepage. Linked from Key Pages as "Login Page", under Checkout (Multi-step) (see [Login page](#login-page-loginhtml)) |
| `css/checkout-steps.css` | Multi-step checkout styles: steps bar, step panels, switches, delivery and payment options, order review |
| `account.html`, `account-profile.html`, `account-password.html`, `account-addresses.html`, `account-orders.html`, `account-gift-cards.html` | The six My Account pages (Dashboard, Personal Information, Change Password, Address Book, Order History, Gift Cards), rebuilt from the live account pages in the new site style. Same header, footer and cart drawer as the login page, with the header's Sign In swapped for My Account. Linked from Key Pages as "My Account Pages" (see [My Account pages](#my-account-pages-accounthtml)) |
| `css/account.css` | My Account page styles, built on the tokens and components in `styles.css` (fields and Phone Lines box copied from `login.css`, undo toast from `cart.css`) |
| `js/account.js` | My Account pages: form checks, Show/Hide password, address book add / edit / delete / default with Undo, order filters and details, gift card Copy Code, Phone Lines Open / Closed, and the preview state switch |
| `css/login.css` | Login page styles, built on the tokens and components in `styles.css` (fields copied from `checkout.css`) |
| `js/checkout-core.js` | Shared by both checkouts: delivery methods and dates, free delivery rule, county lists, demo cart and details, address finder, field checks, phone lines status |
| `js/checkout-steps.js` | Multi-step checkout: steps and their web addresses, address forms, delivery methods, Sagepay / Mollie / PayPal, order review, confirmation |
| `js/checkout.js` | One Step checkout: address finder, delivery methods and dates, checks, payment options, discount code, order summary toggle, phone lines status, confirmation |
| `js/login.js` | Login page: email and password checks, Show/Hide password, Phone Lines Open / Closed |
| `css/taxon.css` | Taxon page styles, built on the tokens and components in `styles.css` |
| `css/gallery.css` | Style Gallery styles, built on the tokens and components in `styles.css` |
| `css/product.css` | Product page styles. The page also loads `taxon.css` for the Customer Reviews, Related Posts, Instagram and SEO blocks |
| `css/new-in.css` | New In styles. The page also loads `taxon.css` for the product tiles, badges, pills, tool buttons and dropdown menu |
| `js/main.js` | Mega menu, mobile menu, Online / In-store tabs, In-Store side panel, search bar, scrollers, cart drawer, newsletter check, footer accordion |
| `js/cart.js` | Cart page: quantities, remove/undo, free delivery meter, discount code, totals, mobile checkout bar |
| `js/taxon.js` | Taxon page: filters drawer, filter chips, Sort By and View menus, Load More, SEO Read More |
| `js/gallery.js` | Style Gallery: Shop The Look panel, Load More |
| `js/product.js` | Product page: gallery and full-screen image viewer, colour swatches, size checks and stock badge, quantity, Klarna message, Add to Cart, "Added to Cart" panel, pop-ups, sticky bar and size sheet, delivery countdown and Shipping Options |
| `js/new-in.js` | New In: category, brand and "since your visit" filters, Show All, the drop list, last-visit memory |
| `booking/` | Online Piercing Booking prototype: five steps and a confirmation page (see [Online Piercing Booking](#online-piercing-booking-booking)) |
| `booking/assets/booking.css` | Booking styles, built on the tokens, buttons and footer in `css/styles.css` |
| `booking/assets/booking.js` | Booking logic for all six booking pages: studios, slots, age checks, validation, slot hold, summary, calendar file |
| `images/` | Web-sized copies of the artwork. The `Assets` folder is untouched |

## How it behaves

- **1180px and wider:** desktop header with hover mega menus. Keyboard users can Tab to the small arrow after a category, press Enter to open it, and press Esc to close it.
- **Below 1180px:** burger menu with accordions.
- **Below 900px:** product rows stack.
- **Below 768px:** the Summer blocks stack and the footer becomes an accordion.
- **Below 600px:** banners switch to the square `_480` crops.
- **Product rows:** they scroll sideways, with arrows on desktop and swiping on touch screens.
- **Menus, footer and product cards:** they use the live site's URLs. Product names and prices were taken from the live site on 17 Sept 2026.

## Online / In-store menu

The menu has two versions: **Online** (the shop categories) and **In-store** (the piercing studios). On phones and tablets they're tabs in the burger menu; on desktop the in-store menu opens in a side panel. Every page has it: homepage, cart, product, taxon, style gallery, New In, and the loyalty pages (Inner Circle and the three name concepts), which use the same markup with the styles and script in `loyalty/assets/site-navigation.css` and `.js`.

- **Phones and tablets (below 1180px):** the burger menu follows iPhone 14 Pro Max – 7 and 8 in the XD.
  - The menu opens with Login at the top, then two tabs, Online and In-store. The chosen tab is black with a small pointer under it.
  - In-store lists Piercing Info, Store Locator, Aftercare Info, Medi-Daith Info and Piercing Gallery as plain links. Under them are the Book Online banner (`images/menu/menu-piercing-booking-wide.jpg`, the XD's `20260909_menu_large_piercing_booking_mobile.jpg`), the Join Inner Circle banner (`images/menu/menu-loyalty-gift-bag-wide.jpg`, the gift bag hero photo from the Inner Circle page with the original "1 point per £1" panel and "Join the Inner Circle" bar laid over it, same 340 x 180 size, links to the Inner Circle page) and the Piercing Studio Reviews block.
  - The menu footer now starts with "Stay In The Loop, Sign Up": an email field, a yellow arrow button and an opt-in tick box.
- **Desktop (1180px and wider):** follows the "Blue Banana Homepage Changes" Word document (13 Nov 2026).
  - An In-Store Services button sits at the left of the menu bar. It's dark, like the site's other buttons, with the shop icon from the XD assets.
  - It opens an In-Store panel from the left, built to the screenshot in the document. The panel has the same links, Book Online and Join Inner Circle banners and Piercing Studio Reviews block as the mobile In-store tab, then the mobile menu's "Stay In The Loop, Sign Up" form on an ink strip at the bottom (it uses the same newsletter check and hand-off as the other sign-up forms). The heading, links, Book Online label and reviews title are in capitals. Close it with the cross, the dark backdrop or Esc.
  - At 1920 the categories stay centred, as in the XD. Between 1180 and 1399px the button and the category text are a little smaller so everything fits.
- **Remembering the choice (phones and tablets):** the tab choice lasts for the visit (`sessionStorage`, key `bb-menu-mode`), so the next page opens on the same menu. A small script in each page's `<head>` applies it before the page appears, so the menu doesn't flash. A new visit starts on Online.
- **Without JavaScript:** only the Online menu shows. Get Pierced has the same links.

Changes from the XD:
- "Aftercare info" reads "Aftercare Info", to match the other links.
- In the menu, Login and Sign In / Register both go to the login page. The XD shows both.
- The menu sign-up asks people to tick the opt-in box before it sends them on.

## Loyalty link

The yellow Loyalty button has gone from the header (as asked in the Word document). Loyalty Scheme is now a link at the bottom of the footer's Online Order Help column, on every page with the homepage footer. The yellow Loyalty Scheme button in the mobile menu is still there. Both open the Inner Circle sign-up page (`loyalty/inner-circle.html`); the three name concepts are still at `loyalty/`.

## Key Pages menu (preview only)

"Key Pages" is the last item in the top menu on every page with the shop header (homepage, cart, taxon, product, style gallery, New In, and the four loyalty pages). It's a dropdown like the others, with the key page types grouped under headings: **Shop** (Homepage, New In, Category Page (Clothing), Product Page), **Basket & Checkout** (Cart Page, Checkout (One Step), Checkout (Multi-step)), **Customer Account** (Login Page, My Account Pages), **Style Galleries** (Style Gallery, Style Gallery (Witchy), Brand Profiles, Outfit Builder), **Blog** (Main Blog Page, Blog Post), **Inner Circle** (Inner Circle Landing Page, Inner Circle Till Display), **Piercing** (Piercing Booking, New Order Leaflet) and **Email Marketing** (Sale Email). (The earlier loyalty name concepts are left out; they're still at `loyalty/`.)

On phones it's an accordion in the burger menu. `loyalty/index.html` has no shop menu, so it has a small Key Pages dropdown in its header instead. Between 1180px and 1300px wide the category text drops to 11px so the extra item fits.

It's there so the pages are easy to show in meetings. **Remove it before any of these pages go live** (search for `KEY PAGES` / `mega-key-pages` and the `keys` block in `loyalty/index.html`).

## Login page (`login.html`)

Rebuilt from the live login page (bluebanana.com/en_GB/login, copied 10 December 2026) with the same fields, links and copy, in the new site style.

- **Layout:** the taxon page's column (up to 1240px wide, 20px each side), with no breadcrumbs or visible page title (the h1 is kept for screen readers only). Registered Customers (the sign-in form) on the left, New Customers on a grey block on the right. On phones the sign-in form comes first, as most people on this page already have an account. Then Your Account Benefits (the live page's four benefits) and FAQs, styled exactly like the Inner Circle page's FAQs block (960px wide, grey rules, light chevron).
- **Sign-in form:** Email address and Password with floating labels (the checkout's fields), a Show / Hide password button, Remember Me and Forgot Password?. Empty or badly typed fields get a red message under the field when you leave it or press Login.
- **New Customers:** Create An Account, then Login With Facebook, Google and Amazon (square outline buttons with the partners' own logo colours), then the Phone Lines box, which shows Open or Closed from the opening times like the checkout.
- **Sign In links:** every Sign In / Register link in the project (header, mobile menu, menu footer and the checkout's Contact "Sign In") opens `login.html`. At go-live, point them back at the real login page.
- **Before go-live (hand-off):**
  - The form posts to `/en_GB/login-check` with `_username`, `_password` and `_remember_me`, like the live form. Render the `_csrf_shop_security_token` value server-side and add Google reCAPTCHA back in (the reCAPTCHA notice is already under the Login button).
  - Delete the PREVIEW ONLY block in `js/login.js`, which stops the form being sent and shows a note instead.
  - Show the server's "wrong email or password" and "verify your account" messages in the `data-login-alert` box (add `login-alert--error` for errors).
  - The Facebook, Google and Amazon buttons use the live `/oauth/connect/...` links.

## My Account pages (`account.html`)

Rebuilt from the live account pages (screenshots of /en_GB/account supplied 11 December 2026) with the same sections and fields, in the new site style. **The customer, addresses, orders and gift cards are demo data** (customer "Alex Morgan", alex.morgan@example.com). Product names and prices are copied from the live site (10 December 2026), as in the cart.

- **Layout:** the login page's 1240px column, with no breadcrumbs or visible page title (each page keeps an h1 for screen readers only). The account menu sits on the left (current page in ink) with the Phone Lines box under it; the live site's big Phone Lines box on every page is now this smaller box, still showing Open / Closed from the opening times. Under 900px the menu becomes a sideways-scrolling strip above the page and the Phone Lines box moves to the bottom.
- **Dashboard (`account.html`):** Latest Order first, full width (with Track My Order and View Order, which opens that order on Order History), then Personal Information (with the live page's Prices Shown / Newsletter / Verified details), Default Address, Gift Cards balance, a Newsletter sign-up prompt, then Book A Piercing and Join The Inner Circle tiles (images in `images/account/`, 448 x 290). Hovering zooms the image inside its box, like the product images on the Category page. The unverified view shows a yellow notice with Resend Verification Email (the live FAQ says orders and details unlock once verified).
- **Personal Information (`account-profile.html`):** First name, Last name, Email, Phone number, Preferred language and the newsletter switch (a square on / off switch over a real checkbox). Checks each field and shows "Your details have been saved."
- **Change Password (`account-password.html`):** Current, New and Confirm, each with Show / Hide. The new password must be at least 8 characters, different from the current one, and the two must match; the tips tick off as you type. Forgotten it? links to the live reset page.
- **Address Book (`account-addresses.html`):** default address first (ink border, Default chip), then saved addresses. Add Address and Edit open the form on the page (the checkout's address fields); Delete has an Undo toast like the cart; Set As Default swaps them over. Deleting the default makes the next address the default. `?add=1` opens the form straight away (the dashboard's Add Address button).
- **Order History (`account-orders.html`):** filter by status or search by order number / product, then each order with its status, thumbnails, Track Order (open orders) and View Details (items, delivery address and method, payment and totals; Return An Item on delivered orders). The live page's only filter, "Rx check state", comes from a prescription-check plugin and means nothing to shoppers, so it's swapped for these. `?order=<number>` opens that order.
- **Gift Cards (`account-gift-cards.html`):** each card with its balance, original value, expiry or used date, and a Copy Code button for checkout, then How Gift Cards Work.
- **Preview states:** a dashed Preview bar on the Dashboard, Address Book, Order History and Gift Cards switches to the Not Verified / empty views (`?state=unverified` or `?state=empty`). **PREVIEW ONLY**: remove the bars and the state block at the top of `js/account.js`.

### Before the My Account pages go live

1. Render the signed-in customer's real details, addresses, orders and gift cards server-side, and remove the demo data.
2. Each form has a `Hand-off:` comment with the live Sylius route and field names (`/en_GB/account/profile/edit`, `/en_GB/account/change-password`, `/en_GB/account/address-book/...`). Render the CSRF `_token` values, check the preferred language field name, and delete the PREVIEW ONLY blocks in `js/account.js` so the forms post.
3. Set the password `data-minlength` (and its tip) to the server's minimum length, and show the server's "wrong current password" message in the form's alert box.
4. Address book: send add / edit / delete / set default to the routes listed in `js/account.js`. Without JavaScript the buttons already go to (or post to) those routes.
5. Order History: filter server-side for the no-JS `?status=&q=` form. Point Track Order at each order's tracking link.
6. Logout and Resend Verification Email are marked `data-todo-url`: point Logout at `/en_GB/logout` (it goes to the login page in the preview) and the resend link at the live route.
7. The header's My Account link could show the customer's first name, as the live header does.

## Secret dark mode (easter egg, not a feature)

**Developers: this is just us messing around. Please don't build it into the live site, don't add a theme switch, and don't spend time on it.** The site is light for everyone, whatever their computer or phone is set to, and there's no dark mode button.

For fun, typing **up, up, down, down, left, right** on the arrow keys on any of the six shop pages (homepage, cart, taxon, product, style gallery and New In) flips the page to dark; the same again flips it back. It's remembered in the browser (`localStorage`, key `bb-theme`) until someone types the code again. It doesn't fire while typing in a form field. The loyalty pages don't have it.

Where it lives, all marked **EASTER EGG** in comments, so it's easy to delete before go-live:
- the `bb-theme` script in each page's `<head>`
- the easter egg block near the top of `js/main.js`
- the `:root[data-theme="dark"]` block near the top of `css/styles.css`, and the `[data-theme="dark"]` rules at the end of `cart.css`, `taxon.css`, `gallery.css` and `product.css`

The colour variables it relies on (`--bb-paper` for backgrounds, `--bb-ink` for text, `--bb-band` for the footer and other dark blocks) are harmless on their own and can stay.

## Before this goes live

1. **Cart drawer:** it runs on demo data (`DEMO_CART` / `DEMO_UPSELL` in `js/main.js`) and needs connecting to the basket API. "Checkout" (in the drawer and on the cart page) opens the preview's checkout: the One Step `checkout.html`, or `checkout-steps.html` if the Multi-step version was the last one viewed (see [Two checkout versions](#two-checkout-versions-preview-only)); on the live site point it at the real checkout URL (`/en_GB/checkout/` is the Sylius default).
2. **Newsletter forms:** the homepage block, the Inner Circle page's "Unlock Member Exclusive Offers" block, the desktop In-Store panel's sign-up and the menu's "Stay In The Loop" sign-up all check the email address, then send people to `/en_GB/form/mailing-list-signup`. The menu form also needs its opt-in box ticked; it's sent as `marketing_consent`. Both need connecting to the real mailing-list service.
3. **Piercing Studio Reviews:** the figures (4.96 average, 71,282 reviews, 18 studios) are copied from the XD. They appear in the mobile In-store menu and the desktop In-Store panel, so they need to come from the studios' review source. The block doesn't link anywhere yet. Point it at a reviews page if there is one.
4. **Get Pierced links:** six of them have no page on the live site yet. They're marked `data-todo-url` in Get Pierced and point at the closest existing page for now:
   - Inserting & Changing Jewellery
   - Jewellery Size Guides
   - Piercing Care Solution
   - Re-Piercing FAQs
   - UK Piercing Laws
   - Existing Migraine Research
5. **Favicon:** it loads from the live CDN.
6. **Search engines:** the preview has a `noindex` tag in `index.html` so it stays out of Google. Remove it when this goes into the live site.
7. **Online Piercing Booking:** see [the booking hand-offs](#before-the-booking-goes-live).
8. **Checkout:** see [the checkout hand-offs](#before-the-checkout-goes-live).
9. **Secret dark mode:** delete it. It's an easter egg we added for fun, not a feature (see [Secret dark mode](#secret-dark-mode-easter-egg-not-a-feature)).

## Online Piercing Booking (`booking/`)

A prototype of the updated "Online Piercing Booking" app (the one at piercing.bluebanana.com today). It follows the "Blue Banana Mobile Booking Redesign" canvas for the steps, layout and behaviour, and the shop's colours, type and square corners. So customers feel they haven't left the website, the booking pages use the shop's own header (copied from `cart.html`, with its mega menus, burger menu, In-Store panel and search, run by `js/main.js`), with the piercing menu from the current app (Visits, My Data, Book Online, and so on) underneath, and the shop footer. The page is white, with boxed blocks on the light grey `#f6f6f6`, like the cart page.

If the shop header changes, copy the new one into the booking pages too, with paths starting `../`.

Every "Book Online" link now opens it: the Get Pierced mega menu promo, the In-store menu and In-Store panel banners on every page, the Inner Circle "Book A Piercing" button, and the Inner Circle store finder's "Book Now" links (which preselect that studio with `?store=<code>`). The product page's "Book a Consultation" link opens it with Consultation picked (`?visit=consult`). It's also in the Key Pages menu.

| Page | Step | What it does |
| --- | --- | --- |
| `booking/index.html` | 1. Piercing | New Piercing Or Changeover / Consultation options (neither picked at first; the chosen one's description shows underneath), body area and part, New Piercing / Jewellery Change, a numbered selection with age chips for each piercing, the full age table (rows you've picked are highlighted), and the ID tick box |
| `booking/studio.html` | 2. Studio & Time | Studio card with a searchable list of the 18 studios and "Find your nearest studio" (asks for location), a week of days with free-slot counts, morning and afternoon slot grids. Today is walk-in only |
| `booking/details.html` | 3. Your Details | About You, postcode finder, address, Stay In The Loop (nothing ticked by default). Checks each field, and checks the date of birth against the piercings on the appointment date: it asks for a parent or guardian where needed and stops piercings that can't be done at that age (tongue is 18+ at the Welsh studios) |
| `booking/health.html` | 4. Health Check | The 17 questions from the current form as Yes / No pairs with a progress bar; a "Yes" shows a note. All 17 must be answered |
| `booking/summary.html` | 5. Review & Pay | Appointment ticket, piercings, details and health with Change / Edit links, Before You Pay points, the full terms, and the deposit card with Confirm & Pay |
| `booking/confirmed.html` | Done | Visit ID, Add To Calendar (downloads an .ics file), Get Directions, What Happens Next |

How it behaves:
- **Phones:** one column, with the Continue button at the end of each step (it doesn't stick to the screen). It says what's missing ("Tick the age restrictions box to continue") and, if pressed anyway, shows the errors and moves to the first one.
- **1000px and wider:** a "Your Booking" summary sits on the right and fills in as you go. On step 5 that column is the deposit and pay card.
- **Progress:** the dark band shows the step, the title and five bars; from 760px the bars have labels, and finished steps are links back.
- **Slot hold:** your time is held for 10 minutes from step 2 (as now). Steps 3 to 5 show the countdown; at 2 minutes left screen readers hear a warning, and when it runs out a notice offers Hold It Again or Choose Another Time.
- **Memory:** the booking is kept in `sessionStorage` (key `bb-booking`) so moving between steps keeps everything, and closing the tab clears it.
- **Meeting demo:** Your Details fills itself in with demo details the first time it opens in a browser tab, so the steps can be shown quickly. Anything typed over them stays.
- **Skipping ahead:** opening a later step directly shows "You've Skipped A Step" with a link back and a **Fill In A Demo Booking** button, so any step can be shown on its own in a meeting.
- **Without JavaScript:** a notice says booking needs JavaScript and points to walk-ins and the studio contacts.

### Before the booking goes live

1. **Slots:** times are made up per studio and day (10:00 to 17:30, Sundays 11:00 to 16:00, with walk-in-only blocks). Connect the booking app's real availability and slot hold (`daySlots` in `booking.js`).
2. **Studios:** the 18 studios and their map positions come from the Inner Circle store finder. Connect them to the studio list the booking app uses.
3. **Address lookup:** Find fills the postcode only. Connect the UK address lookup the current app uses.
4. **Payment:** Confirm & Pay goes straight to the confirmation page. No payment is taken. Connect the payment provider, then show the confirmation after payment.
5. **Sign-in and Visits:** the prototype doesn't sign anyone in. Visits and My Data point at the current app (`data-todo-url`). Prefill Your Details for signed-in customers.
6. **Terms:** the first 15 paragraphs match the current form; the rest needs carrying over.
7. **Deposit:** £5.00 a booking (£4.17 + £0.83 VAT), as on the current form. Confirm it's one deposit per booking, not per piercing.
8. **Remove the meeting demo:** the "Fill In A Demo Booking" button and the Your Details prefill (`DEMO_DETAILS`, `fillDemo` and the prefill in `step3()` in `booking.js`, all marked MEETING DEMO), and the `noindex` tag on each booking page.

## Cart page (`cart.html`)

There's no cart artboard in the XD files, so the page is built from the homepage build's components and patterns in the product page XD: the grey promo bars, dark 50px buttons, the quantity stepper, the PayPal / Apple Pay pair, the next-day delivery countdown and the Trustpilot block. The drawer's "Go to Cart" button now opens it.

Changes from the live cart page:
- A basket notice at the top of the page for things like Christmas delivery dates or courier problems.
- A free delivery meter that shows how much more to spend. It replaces the static orange banner.
- Under the meter, "Want to see offers you've missed?" opens a list of teasers: offers the cart hasn't unlocked yet.
- Quantity changes update the totals straight away, so there's no "Update Cart" button.
- Removing an item, or clearing the cart, can be undone from a toast.
- The order summary shows sale savings and the applied discount. On phones and tablets it sits between the free delivery meter and the cart items, so the total and checkout come first. On desktop it sits to the right of the items and stays in view while you scroll.
- The discount code and gift card fields fold away under the summary.
- Apple Pay and PayPal are stacked above "Checkout Securely", at the same width.
- The PayPal delivery-country help from the live page is a short disclosure under the PayPal button.
- Recommendations have "Add to Cart" buttons.
- Phones get a sticky Total + Checkout bar whenever the summary's checkout button is off screen. It shows the sale savings next to the total. Its Checkout button slides up a full-width Express Checkout panel from the bottom of the screen, with Apple Pay, PayPal and Checkout Securely.
- The empty cart keeps the live page's Homepage / Contact Us help.

### Before the cart page goes live

1. **Basket data:** it runs on demo data (`DEMO_CART` in `js/cart.js`, the same items as the drawer). Quantity, remove, clear and add need connecting to the basket API.
2. **Discount codes and gift cards:** `DEMO_CODES` only knows `DRMARTENS10` (from the product page XD), and every gift card is rejected. Connect both to the platform's coupon and gift card endpoints.
3. **Delivery rules:** the free delivery threshold (£50, footwear excluded, from the live cart page) and the 2pm weekday next-day cut-off are settings at the top of `js/cart.js`. Confirm them. The countdown doesn't know about bank holidays. The homepage promo bar says £70, so one of the two needs changing.
4. **Express checkout:** the PayPal and Apple Pay buttons, in both the order summary and the Express Checkout pop-up, are styled links to checkout. Swap them for the SDK buttons, and only show Apple Pay where `ApplePaySession` exists.
5. **Trustpilot:** the rating block is static (5,706 reviews, from the live page). Swap it for the Trustpilot widget.
6. **Basket notice:** the Christmas delivery dates are example text in `cart.html`. Set the notice from the CMS, and leave it out when there's nothing to say.
7. **Teasers:** the three offers are made-up examples in `cart.html`. Fill the list from the Teasers functionality, update the count, and leave the dropdown out when the cart hasn't missed any offers.

## Two checkout versions (preview only)

There are two checkouts to compare: the **One Step** checkout (`checkout.html`) and the **Multi-step** checkout (`checkout-steps.html`), which works like the live site's. Both are in the Key Pages menu, as Checkout (One Step) and Checkout (Multi-step).

- **Switching:** a "Preview: One Step | Multi-step" switch at the top of both checkouts jumps between them.
- **Which one the cart opens:** each checkout remembers that it was the last one viewed (`localStorage`, key `bb-checkout-version`). The Checkout buttons on the cart page and in the cart drawer (marked `data-checkout-link`) then open that version; a few lines in `js/main.js` swap the link. One Step is the default.
- **Shared code:** delivery methods, prices and dates, the free delivery rule, the demo cart, demo customer and address finder, and the field checks are in `js/checkout-core.js`, so both versions always agree. The fields, radios, Phone Lines box and confirmation share `css/checkout.css`.
- **Before go-live:** pick one version. Delete the switch (`co-version` in both pages), the `bb-checkout-version` block in `js/main.js` and `rememberVersion` in `js/checkout-core.js`, the other version's files, and its Key Pages entry. Point the Checkout buttons at the real checkout.

## Checkout page (`checkout.html`)

The live checkout is four steps on separate pages (Address, Shipping, Payment, Complete). The One Step checkout puts everything on **one page**, after the Disturbia checkout, so people can see the whole thing at once and finish in one go. Everything the live steps do is still there, in the shop's colours, type and square corners.

Layout:
- **Desktop (1000px and wider):** the form on the left on white, the order summary on the right on the light grey `#f6f6f6`, which always reaches down to the footer (even while only Contact is showing), with the summary staying in view while you scroll (Disturbia's split, with no dividing line). Both sit in the header's centred 1200px column, so the form lines up under Back to Cart and the summary under Secure Checkout.
- **Look (from "Checkout Page Template Changes", Dec 2026):** the header has the homepage's scrolled-header shadow instead of a black line. Product thumbnails have no outline and the shop's 10% grey wash. The card, PayPal and Klarna information boxes and the Phone Lines box have no outline. Unselected payment options are light grey with no outline; the selected one has a thick ink outline. The small floating labels (Country / Region and every other field once it's filled in) sit 6px lower, for more room under the top edge.
- **Phones and tablets:** one column. The order summary folds away under a "Show Order Summary" bar with the total, at the top. Subtotal, delivery and total are repeated right above the pay button.
- **Header and footer:** a focused checkout header (Back to Cart, logo, Secure Checkout) and a slim footer with the help and policy links. There are no menus, so nothing pulls people away while they pay. The logo still goes to the homepage. There's no Key Pages menu on this page; use Back to Cart or the logo.

From top to bottom:
1. **Express Checkout:** Apple Pay, Google Pay and PayPal (the live Mollie "Card + Apple & Google Pay" option becomes the wallet buttons).
2. **Contact:** email, a Sign In link, and an unticked opt-in for offers and Inner Circle news.
3. **Delivery:** country, first and last name, address with the address finder built in (the live "Lookup Address"), apartment, company (folded away under "Add a company name"), town, county, postcode and phone. The county, postcode and their rules change with the country (State and ZIP code for the US, Eircode for Ireland).
4. **Delivery Method:** shows once the delivery address is complete. Nothing is chosen at first; the customer picks one. Royal Mail 48 Tracked (£4.99), Royal Mail 24 Tracked (£5.99) and Royal Mail Special Next Day Delivery by 1pm (£19.99), with expected delivery dates worked out from today (2pm weekday dispatch cut-off; Saturday deliveries for the Tracked services). Royal Mail 48 goes free when the cart's non-footwear items reach £50, the rule from the cart page; otherwise a line says how much more to spend. The Christmas delivery notice from the cart page sits above the options.
5. **Payment:** shows once a delivery method is chosen. Card, PayPal or Klarna as tiles, with Card chosen at first. All three are paid on the provider's own page, so there are no card fields: Card shows the accepted cards and, like PayPal and Klarna, a box saying what happens next (Klarna shows the Pay in 3 amount). The PayPal delivery-country help from the cart page is under PayPal. Billing is the delivery address unless you untick it, which shows a billing address form (the live "Use different address for shipping?", turned round so delivery comes first).
6. **Place order:** shows with Payment. The Terms & Conditions tick box (required, as on the live page), then the button, which reads "Continue to Secure Payment", "Continue to PayPal" or "Continue to Klarna".

The order summary has the items with their quantity, sale prices and the footwear note, the discount code and gift card drawers from the cart page, subtotal, sale savings, discount, delivery and the total with VAT. Under it is the live checkout's "Phone Lines Open" box: it shows whether the phone lines are open right now (Monday to Friday, 08:30 to 16:30, UK time), with the opening times folded away.

How it behaves:
- **Step by step:** only Express Checkout and Contact show at first. Each section fades in once the one before it is filled in correctly: a valid email brings up Delivery, a complete address brings up Delivery Method, and choosing a method brings up Payment and Place Order. A screen reader hears which section has appeared. Once a section has appeared it stays, so nothing disappears while someone goes back to change an earlier answer; Place Order checks everything again. Fill In Demo Details shows every section and picks Royal Mail 48.
- **Checking:** each field is checked when you leave it and again as you fix it. Place Order shows every problem at once, says how many there are, and moves to the first one.
- **Confirmation:** after Place Order the page shows a filled green circle with a white tick (the same as the "Booking Confirmed" page), the order number, delivery address, delivery method and date, how it was paid, a Create An Account prompt and Continue Shopping. The header's Back to Cart becomes Continue Shopping.
- **Cart:** the cart page saves the basket for this tab (`sessionStorage`, key `bb-cart`), so removing an item or adding a code there shows up in checkout. Opening checkout directly uses the same demo items as the cart page.
- **Meeting demo:** "Fill In Demo Details" at the top fills in a demo customer (the Blue Banana head office address). In the address finder, type `PL14` to see a match.
- **Without JavaScript:** a notice says checkout needs JavaScript and gives the phone number for ordering by phone.

### Before the checkout goes live

1. **Payment:** no payment is taken; Place Order goes straight to the confirmation. Card is paid off site: after Place Order, create the order and send people to the card payment provider's hosted payment page, then show the confirmation when they come back. Do the same for PayPal and Klarna. The confirmation says "Card"; the provider can send back the card type and last 4 digits to show instead.
2. **Express checkout:** the Apple Pay, Google Pay and PayPal buttons only show a message. Swap them for the SDK buttons, and only show Apple Pay where `ApplePaySession` exists and Google Pay where the Google Pay API says it's ready.
3. **Delivery methods:** the UK methods and prices are from the live checkout (3 Dec 2026). The international method and its prices (£12.99 Europe, £16.99 rest of world) are made up for the demo. Take every method, price and date from the platform's shipping rules (`SHIPPING` in `js/checkout-core.js`). Dates don't know about bank holidays.
4. **Address finder:** it only knows the Blue Banana head office (`DEMO_ADDRESSES`). Connect the UK address lookup the live checkout uses.
5. **Tax:** the VAT line is a sixth of the total for every country. Take tax from the platform, especially for orders going outside the UK.
6. **Sign In and accounts:** prefill the form for signed-in customers, and connect Create An Account on the confirmation to registration for guest orders.
7. **Discount codes and gift cards:** the same demo rules as the cart page (`DEMO_CODES`; gift cards are always rejected).
8. **Christmas notice:** example text, set from the CMS like the cart page's notice.
9. **Remove the meeting demo:** the "Fill In Demo Details" strip (`co-demo` in `checkout.html`, `DEMO_DETAILS` in `js/checkout-core.js`, marked MEETING DEMO), the One Step / Multi-step switch and the `noindex` tag.

## Multi-step checkout (`checkout-steps.html`)

The live checkout's four steps, with the same fields, options and order as the live pages (checked against screenshots from 3 Dec 2026), in the new site's colours, type and square corners. The steps are on one page and only one shows at a time. Each has its own web address (`#address`, `#shipping`, `#payment`, `#complete`), so the browser's Back button goes back a step.

Layout:
- **Header and footer:** the full shop header (menus, In-Store Services, search, Key Pages) and footer, like the live checkout. They're copied from `cart.html`; keep them in step with the other pages.
- **Steps bar:** Address, Shipping, Payment and Complete, each with the live subtitle. The current step is white with an ink bar under it; finished steps get a green tick and a green bar, and you can click them to go back. Later steps can't be opened until the ones before them are done. All four boxes are the same height, whatever the length of their subtitles. On tablets the subtitles hide; on phones the four steps are small tiles.
- **Back links:** the way back on each step (Back To Store, Change Address, Change Shipping Method) is styled like the Booking pages' "Back": a plain bold link with a chevron, no box, underlined on hover. It sits to the left of Next; on phones it sits centred under Next.
- **Desktop (1024px and wider):** the step on the left, and on the right the Summary box and the Phone Lines box, which stay in view while you scroll. Phones and tablets: one column, with the summary under the step.

The steps:
1. **Address:** "Billing Address" with email, first and last name, Lookup Address (the address finder: type a postcode or street and pick an address to fill in the fields below it), company, street address, line 2, country, county (a required list), city, postcode and phone. The county list follows the country: UK counties grouped by England, Scotland, Wales and Northern Ireland; Irish counties; US states; Canadian provinces; Australian states. Other countries get a free-text Region. The "Use different address for shipping?" switch shows a second address form for shipping. Buttons: Back To Store and Next.
2. **Shipping:** "Shipment" with Royal Mail 48 Tracked (£4.99), Royal Mail 24 Tracked (£5.99) and Royal Mail Special Next Day Delivery by 1pm (£19.99), with the expected delivery dates written as on the live site ("12 December 2026 - 14 December 2026"). As on the live site, nothing is chosen at first and you have to pick one. The options follow the shipping country. A line says whether the order qualifies for free standard delivery, or how much more to spend. Buttons: Change Address and Next.
3. **Payment:** Sagepay ("Accepts all major credit and debit cards.", chosen at first), Mollie with its two choices (Card + Apple & Google Pay, and Pay with Klarna; choosing Mollie picks Card) and PayPal. There are no card fields here: as on the live site, people pay on the provider's page after Place Order. Buttons: Change Shipping Method and Next.
4. **Complete:** "Summary Of Your Order" with the billing and shipping addresses, the items table (item with picture, unit price with the old price struck through, quantity, total), subtotal, discount, shipping, the free standard delivery discount, and "Total (Sagepay):" (or Mollie or PayPal). Then the Terms & Conditions switch (required), the mailing list switch, the "Subscribe To Our Mailing List" box, the "Spend £50 And Get Free Standard Delivery" box and the full-width Place Order button.

How it behaves:
- **Summary:** Cart Total, the discount code from the cart page if there is one, "Estimated shipping cost" once a delivery method is chosen, and the Order Total. Free standard delivery (Royal Mail 48 on £50 or more of non-footwear items, UK only) is taken off at the Complete step, as the live site says: "Discounted at the final checkout step".
- **Phone Lines box:** the live text and phone number, whether the lines are open right now (UK time), and the opening times for every day.
- **Checking:** each field is checked when you leave it. Next checks the whole step, says how many fields need fixing and moves to the first one.
- **Keeping your place:** what you've typed and the step you're on are kept for this tab (`sessionStorage`, key `bb-checkout-steps`), so reloading the page doesn't lose them. They're cleared when the order is placed.
- **Confirmation:** after Place Order the page shows the same order confirmation as the One Step checkout, and every step gets a tick.
- **Cart and demo:** the basket comes from the cart page (`bb-cart`) or the demo items, as on the One Step page. "Fill In Demo Details" fills in the Address step with the demo customer.

### Before the Multi-step checkout goes live

1. **Payment:** no payment is taken. After Place Order, create the order and send people to Sagepay (Opayo), Mollie or PayPal, then show the confirmation when they come back.
2. **County lists:** the lists are in `PROVINCES` in `js/checkout-core.js`. Use the platform's own province list so the values match Sylius, and add the countries the shop delivers to.
3. **Address finder, delivery methods, tax, accounts, discount codes:** the same hand-offs as the One Step checkout (2 to 7 above). Lookup Address only shows for the UK in the demo.
4. **Mailing list:** send the opt-in with the order.
5. **Remove the meeting demo:** the preview strip (`co-demo`, with the version switch and Fill In Demo Details) and the `noindex` tag.

## Taxon page (`taxon.html`)

A build of `20260508_bb_taxon_page_template.xd`: the Web 1920, iPad Pro and iPhone 14 Pro Max artboards, filled with the Alternative Clothing taxon from the live site. On every page, the header's Clothing link, "Shop All Clothing" and the two clothing "View All" links open it.

From top to bottom:
- Breadcrumbs, the taxon title and its short description. The breadcrumbs use the product page's style (14px, with `|` dividers, on one line that scrolls sideways on phones) but stay centred like the title.
- The sub-taxon buttons. They sit inside the page column, lined up with the product grid. (The XD runs them off the right of the screen; they were brought in so there is room to scroll on wide screens.) They scroll sideways at every width: swipe, trackpad, or drag with the mouse. They don't scroll on their own.
- A product count, then Sort By, View 24 and Filters. Phones hide View, as in the iPhone artboards.
- Applied filters as chips with a Reset chip (Web 1920 – 5).
- The product grid: three 400px tiles at 1920, three on tablets, two on phones. Each tile can show a Selling Fast!, Promo Code or Back Print badge.
- The promotion tile (a red-tinted photo with "Sale up to 90% off") keeps the 5th place in the grid, whatever the sort or filters. That puts it in row 2 on desktop and row 3 on phones, as in the XD. Its image is the same height as the product images, and two lines of promo text sit under it in the product name and price styles ("Sale: Up to 90% Off Sitewide" / "Shop the Sale"). On phones it spans both columns, so it's full width but no taller than a product image.
- "Viewing 24 of 386 Products", a progress line and Load More. Load More adds the next chunk of products at the size chosen in the View menu (24, 48 or 120). The progress line under the text is filled to the share of the taxon's products shown on the page.
- Customer Reviews, Related Posts, Styled By Us Worn By You, and the SEO Text Block.
  - Related Posts and Styled By Us scroll with the XD's arrow buttons: 55px black squares with a thin white chevron, 20px outside the first and last card and vertically centred on the cards. Both arrows always show, and the one with nowhere to go is dimmed. Each carousel repeats its four items once, so there's something to scroll through.
  - The SEO text is left aligned, in a box the height of the image (284px; 320px on phones) that scrolls. Its scrollbar follows the XD: a 10px `#e5e5e5` track and a `#c3c3c3` thumb with rounded ends, 30px from the text.

The Filters button opens a 400px drawer from the right (Web 1920 – 2/3/4). It has one accordion per live filter group (Brand, Product Type, Clothing Size, Colour, Main Style, Band, Range, Bottoms Size, Dress Size), with the live options and counts. Ticked values show as chips at the top of the drawer. Filters apply when you press See Results or close the drawer. The page URL keeps the live site's parameters (`brand[brand][]=50`, `order_by_sort=price-asc`, `limit=48`), so a filtered or sorted view can be shared or reloaded.

Changes from the XD:
- The breadcrumb reads Home | Alternative Clothing, styled like the product page's breadcrumb (`|` dividers, 14px) instead of the XD's `>` style, and still centred. The XD had placeholder text ("Alternative Clothing › Coats & Jackets").
- The description and SEO copy are the live taxon's own text instead of lorem ipsum and the store/piercing text. It's trimmed a little, and the live "We're been" typo is fixed.
- The product count is the live one (386). The XD showed both 379 and 418.
- Sort By and View open menus with the live options. The chosen sort shows on the button.
- The Filters button shows how many filters are applied.
- See Results stays pinned to the bottom of the drawer, so it's in reach when a long group like Band is open. Groups that already have ticked values open automatically.
- Filter counts are a darker grey than the XD's `#b9b9b9`, so they're easier to read.
- Load More has a thin progress line under "Viewing X of Y".
- If filters rule out every product, the page says so and offers Reset Filters.
- The XD's alternative portrait tiles (Web 1920 – 7) are one class away: add `taxon-grid--portrait` to the grid.

### Before the taxon page goes live

1. **Products and paging:** the first 24 tiles are the XD's products, written into `taxon.html`. Load More, sorting and filtering are a demo that runs in the browser over those 24 plus the 35 in `DEMO_MORE` in `js/taxon.js`. After those, Load More repeats the 35 (marked `data-demo-repeat`) so it can run to all 386 and fill the progress line; filtered results leave the repeats out. Connect them to the taxon's product listing (the live page pages with `?page=2`). The filters drawer is already a GET form that uses the live field names and values. `data-match` and the `data-brand`, `data-type`, etc. attributes on the tiles exist only for the demo.
2. **Product links:** five of the XD products weren't found on the live site, so they link to their brand page and are marked `data-todo-url`: Hell Bunny X Care Bear Cheer Bear Pleated Mini Skirt, Hell Bunny X Care Bear Love-A-Lot, Jawbreaker Oversized Cat Knit Top, Jawbreaker Ruched Lace Mini Skirt and Jawbreaker Embroidered Collar Mini Dress.
3. **Badges:** Selling Fast!, Promo Code: £10 OFF and Back Print are set by hand in `taxon.html`. Drive them from product data: a stock or sales-velocity flag, an active promotion, and a back-print attribute.
4. **Filter counts:** the counts and options are from the live page on 10 Nov 2026. They need to come from the search index, and update as filters are applied.
5. **Promotion tile:** make it a CMS slot (image, overlay text, the two lines under it, link). The XD uses Gobold, which isn't available as a web font here, so the tile uses Anton from Google Fonts. Swap in a licensed Gobold web font if you have one.
6. **Trustpilot:** the review cards and "6,168 reviews" are static. The first four are copied from the XD. The last four (Sophie, Dan, Amy and Rhys) are made-up placeholders, added so the carousel scrolls; they aren't real customers. Swap the whole list for the Trustpilot carousel widget. The cart page says 5,706 reviews, so check which figure is current.
7. **Related Posts:** fill this from the blog. The second four posts repeat the first four. Two of the XD's posts have no live URL ("Gothic Gift Guide" and "Black Friday is Here Early!"). They point at the blog index and are marked `data-todo-url`.
8. **Instagram:** the photos are static copies from the XD; the second four repeat the first four. Connect the block to the Instagram feed.
9. **Search engines:** the page has the same `noindex` tag as the other pages, plus a canonical link to the live taxon URL.

## Style Gallery page (`style-inspo.html`)

A rebuild of [bluebanana.com/en_GB/gallery/style-inspo](https://www.bluebanana.com/en_GB/gallery/style-inspo) using the homepage components. There's no XD for this page. The looks, brands and "Products Used" lists were copied from the live page on 10 Nov 2026. On every page, the header's Style Gallery link, "Explore The Style Gallery" and the Browse By Aesthetic "View All" link open it.

From top to bottom:
- Breadcrumbs, the title and a short intro.
- Browse The Styles: the eight style sub-galleries (Witchy, Gothic, Vintage, Alt Festival, Band Merch, Pop Culture, Dr Martens, New Rock) as square tiles. All eight fit on desktop; phones swipe them.
- Featured Looks: the homepage feature block. The square banner is the Band Merch Festival look and the other 12 featured looks sit in the two-row scroller.
- Latest Additions: the 20 latest looks, 12 at a time with Load More.
- Style Inspo Videos: a product row of the 12 newest videos, with a Watch On TikTok button.
- Brand Profiles: the live banner, then a button for each brand in the gallery.
- A short SEO text block.
- Get Featured: the newsletter block over a wall of gallery photos, with Work With Us, Follow On Instagram and the social links.

Every look opens **Shop The Look**: a panel with the photo, the brand, the products used (each links to its product page) and More From [Brand]. Arrows, or the arrow keys, move through the looks in the same section. The address changes to `#look-<id>`, so a look can be shared. On phones the panel is full screen. Without JavaScript, the looks link to the full-size photo, as on the live page.

Changes from the live page:
- Each look opens Shop The Look, with its brand and products, instead of linking to the full-size photo.
- In the live page's HTML, the 50 Style Inspo Videos cards have placeholder thumbnails and `#` links. Here the 12 newest are dark title cards (date, title, views and likes) that link to TikTok.
- The intro and SEO copy are new and shorter. The Want To Be Part Of The Team? text is now the Get Featured block.
- The brand banner is joined by buttons for the 13 brands used in the gallery.

### Before the style gallery goes live

1. **Gallery data:** the 33 looks are written into `style-inspo.html`, and their details are the JSON in `#looks-data`. Feed both from the gallery CMS. Load More runs in the browser; page it from the server instead.
2. **Untagged looks:** four looks have no products (Third Identity Rosalie Jumper, both Bleeding Heart dresses and the Hell Bunny Love-A-Lot Skirt). Their panel says so and points at the brand instead. Tag the products in the CMS.
3. **Brands without a profile:** H&R London and Twilight have no brand profile on the live site, so their panels show the name without a link.
4. **Videos:** the cards link to the TikTok profile and are marked `data-todo-url`. Connect the row to the TikTok or Instagram feed, with real thumbnails and video links. The dates have no year because the live page doesn't give one.
5. **Images:** `images/gallery` has web-sized copies (480 / 840, plus 1000 for the banner) of the live CDN photos. The style tiles are only 250px on the live site, so ask for larger originals.
6. **Prices:** the live gallery shows no prices, so neither does this. Add price and stock from the product API to the Products Used list if you want them.
7. **Search engines:** the page has the same `noindex` tag as the other pages, plus a canonical link to the live gallery URL.

Product photos: eight of the shots in `images/products` had a thin light-grey frame baked in from the live site (both sizes of each): the Banned Morena dress and Heartbreaker top, the Ragged Priest jeans and jorts, the Pierce The Veil and System Of A Down BYOB tees, and two hinged segment rings. The frame has been trimmed off the image files (cropped 2px, 3px on the 840 copies, and scaled back to size), so the homepage cards lose it too. Photos fetched from the live CDN may still have it.

## Outfit Builder (`outfit-builder.html`)

A new feature, from the team's Canva mockup (December 2026), laid out like the Style Gallery. Linked from Key Pages as "Outfit Builder", under Style Galleries. The shop menus don't link to it yet.

- **Aesthetic:** Gothic, Witchy, Punk, Grunge, Kawaii or Band Merch, from the picture tiles or the mockup's Choose Your Aesthetic dropdown (phones only have the dropdown). The choice goes in the address, so `outfit-builder.html?style=punk` opens on Punk.
- **Carousels:** Tops, Bottoms, Footwear, Jewellery and Accessories. Each only holds products from the chosen aesthetic. Use the arrows, swipe, or the left / right keys on a product. They loop round.
- **Randomise:** changes all five to a different product, always within the chosen aesthetic.
- **Lock:** the button on each photo locks that product in. It then stays put through Randomise and a change of aesthetic, and its carousel can't be moved until it's unlocked. A piece kept from another aesthetic goes first in its carousel once unlocked, but Randomise still only picks from the chosen aesthetic. Locks aren't kept after a refresh.
- **Your Outfit:** sizes, prices and the total. Untick a piece to leave it out. Add Outfit To Cart asks for any missing sizes, then opens the cart drawer (demo cart).
- **Klarna, Apple Pay and Google Pay:** under Add Outfit To Cart. The Klarna line gives the 3-payment amount from £30, the product page's minimum; below that it says the minimum. The wallet buttons ask for missing sizes, then go to checkout.
- **Get Inspired:** looks from the Style Gallery, each opening its Shop The Look panel there. Then the gallery's Get Featured block.

- **Two versions of the block (PREVIEW ONLY switch):** Themed gives each aesthetic a soft pastel background, with a matching icon top left and bottom right (Gothic bat, Witchy moon, Punk safety pin, Grunge daisy, Kawaii sparkle, Band Merch lightning bolt), and puts products on white cards so names and sale prices stay readable. Original is the plain grey block. The Preview bar above the block switches between them, and `?version=original` opens the original. The theme colours are at the end of `css/outfit-builder.css`; they're all new, so they need adding to the Design Bible if this version is chosen.

Changes from the mockup: the neutral Design Bible look (square corners, no gradients, glows or stars) replaces the pink and purple. On desktop the clothing is in a row, so the whole outfit fits on one screen; phones keep the mockup's two columns.

### Before the Outfit Builder goes live

0. **Version:** choose Original or Themed, then remove the Preview bar and the PREVIEW ONLY code.
1. **Products:** the 125 products are the JSON in `#outfit-data`. Names, prices, sizes and stock were copied from the live site on 23 December 2026. Feed them from the catalogue, in-stock products and sizes only.
2. **Aesthetics:** products were sorted into aesthetics by eye, from products already photographed in this project. The team should check them, then tag products in the catalogue so the lists fill themselves.
3. **Cart:** `window.bbCart` is the demo cart in `js/main.js`. Swap it for the basket API.
4. **Search engines:** remove the `noindex` tag and add a canonical link once the page has a live address.
5. **Klarna and wallets:** swap the Klarna line for Klarna's on-site messaging and check the £30 minimum and wording with them. Swap the Apple Pay and Google Pay buttons for the SDK buttons, shown only where each is available, charging for the ticked pieces.

## Main Blog Page (`blog.html`)

A rebuild of [bluebanana.com/en_GB/blogs](https://www.bluebanana.com/en_GB/blogs) using the components of the other pages. There's no XD for this page. The post titles, summaries, header images and categories were copied from the live blog on 16 Dec 2026: pages 1 to 4, the 40 newest posts, in the same order as the live listing. Every post links to its live page. It's linked from Key Pages as "Main Blog Page".

From top to bottom:
- Breadcrumbs (Home | Blog), the title and a short intro, which links to the Style Gallery.
- **Topic pills:** All Posts plus the live blog's six categories (Style Guides, Gothic Style, Vintage Style, Festival Style, Cosplay Style, Piercing Style), with counts. They sit under the intro, placed and spaced as the taxon page's sub taxon pills, and the row scrolls sideways (swipe or mouse drag) when they don't fit. The choice is kept in the address (`blog.html?topic=piercing`), so a topic can be linked to. A filtered list ends with "View All N [Topic] Posts", linking to the live category, which also holds the older posts.
- **Posts:** straight under the pills, in the live listing's order (newest first, top to bottom), 12 at a time with Load More: three across on desktop, two on tablets and one on phones. Each post shows its header image, its topic, title, summary and Read More.
- **Older Posts:** once all the posts on the page show, Older Posts links to page 5 of the live blog.
- The homepage's Newsletter Sign Up block.

Without JavaScript every post shows, the pills are hidden and Older Posts is the only button.

Changes from the live page:
- The Hot Topics and Latest sidebar lists are gone. The five Hot Topics posts appear in the grid in their place in the live listing.
- Posts are a grid with Load More and topic filters instead of ten posts a page with numbered pages.
- Posts in no category show no topic (the five Featured Articles say "Featured Article" instead).

### Before the Main Blog Page goes live

1. **Posts (CMS):** the 40 posts are written into `blog.html` (built from the live listing). Render the posts (in the listing's order) and topic counts from the blog CMS, and page Load More / Older Posts from the server (the live listing pages with `?page=N`; there were 14 pages on 16 Dec 2026).
2. **Topics:** each post's `data-cats` lists its categories, worked out from the live category pages. The pill counts are the posts on this page; "View All" uses each category's live total (`data-total`: 45, 15, 8, 11, 12 and 32). None of the 40 newest posts is in Vintage Style, so that pill shows 0 and a short notice with View All 8 Vintage Style Posts.
3. **Category pages and Older Posts:** they link to the live blog and are marked `data-todo-url`. Point them at the rebuilt pages when they exist.
4. **Images:** `images/blog` has 480 / 840 copies (2:1) of the live 925 x 462 header images. Three file names were tidied from the live ones (`festival-seaosn`, `footwear-promotino`, `dm-s-faq`). Six piercing posts share the same generic header image on the live site.
5. **Search engines:** the page has the same `noindex` tag as the other pages, plus a canonical link to the live blog URL.

Every card opens its rebuilt post: the Your Xmas 2026 Gift Guide card opens [Blog Post](#blog-post-blog-posthtml), and the other 39 open their `blog-<slug>.html` page ([The other blog posts](#the-other-blog-posts-blog-slughtml)).

## Blog Post (`blog-post.html`)

A rebuild of the live post [Your Xmas 2026 Gift Guide: Spend & Save with the New Offer!](https://www.bluebanana.com/en_GB/blog/your-xmas-2026-gift-guide-spend-save-with-the-new-offer), to show how a blog post looks in the new style. There's no XD for this page. The copy, header image, Featured Images, tags and Related Posts were copied from the live post on 16 Dec 2026. It's linked from Key Pages as "Blog Post" and from its card on the Main Blog Page.

From top to bottom:
- Breadcrumbs (Home | Blog | Xmas 2026 Gift Guide), a yellow Featured Article tag, the title and the post's one-line summary.
- **Header image** at its full live size (925 x 462), then the article in a 760px reading column (16px text). The article text is kept to what the blog's basic text editor can write (paragraphs, headings, bold, italic, links, bulleted and numbered lists), and the stylesheet styles those plain elements, so any post the content team writes will look the same.
- **Spend & Save Gift Sale:** an ink box with a yellow Shop The Sale button, in place of the live post's embedded link to the sale page.
- **Featured Looks:** the live post's 21 Featured Images in the Style Gallery's Featured Looks block (grey backing, the homepage feature block: a square banner plus a two-row scroller). Each look opens Shop The Look, as on the Style Gallery, with its products, its brand profile and the full-size photo. It uses `css/gallery.css` and `js/gallery.js` as they are; the look data is the JSON in `#looks-data`.
- **How The Sale Works** and the **gift guide:** the live copy, with the two offers as a bulleted list and the five ranges as a numbered list of links, each followed by its paragraph, as the live editor writes them.
- **Appears In:** the live post's categories as small pills, and Back To The Blog.
- **Related Posts:** the live post's six related posts as the blog's post cards in a scroller (three across on desktop, two on tablets, one and a bit on phones). They open the rebuilt posts.
- The homepage's Newsletter Sign Up block.

Changes from the live page:
- The Hot Topics and Latest side lists are left out.
- "Featured Images" is called Featured Looks, to match the Style Gallery. Each look card says Shop The Look, or View The Look when no products are tagged (Hell Bunny Mourning Dress).
- Small copy tidies: headings in Title Case ("Spend & Save: How The Sale Works"), dashes used as colons are now colons, "Siver" is now "Silver" in the Crosses & Spiders Choker caption, and the two "here" links now say where they go ("gifts and accessories", "stocking stuffers").

### Before the Blog Post goes live

1. **Template (CMS):** the post is written into `blog-post.html`. Use it as the blog post template and render the title, summary, header image, body text, looks, tags and related posts from the blog CMS. The body text needs nothing beyond the editor. The Spend & Save sale box is the one custom block: make it an optional CMS block (heading, line of text, button) or drop it.
2. **Looks:** `images/gallery` has 480 / 840 copies of the look photos (plus 1000 for the banner look). 13 of the 21 were already used on the Style Gallery pages, so the same files are shared. H&R London has no brand profile, so its looks show the brand name without a link.
3. **Links:** the Appears In categories link to the live blog and are marked `data-todo-url`. Related Posts open the rebuilt posts; product, range and sale links go to the live site.
4. **Search engines:** the page has the same `noindex` tag as the other pages, plus a canonical link to the live post URL.

## The other blog posts (`blog-<slug>.html`)

The other 39 posts on the Main Blog Page, rebuilt with the same layout and stylesheet as the [Blog Post](#blog-post-blog-posthtml). Each file is named after its live URL: `bluebanana.com/en_GB/blog/witchy-fashion-for-october` is `blog-witchy-fashion-for-october.html`. The copy, header images, Featured Images, Featured Products, tags and Related Posts were copied from the live posts on 17 Dec 2026. Each card on the Main Blog Page opens its post.

Each page has, in the live post's order:
- Breadcrumbs, the post's label as on its Main Blog Page card (the yellow Featured Article tag, or its topic such as Piercing Style in grey; six posts have no label), the title and the one-line summary, then the header image.
- **The article text**, from the live editor. Headings are in Title Case, and a dash or colon at the end of a heading, or a dash used as a colon, is tidied ("Cursed Centrepieces- Tops" is now "Cursed Centrepieces: Tops"). Inline styles, empty paragraphs and the editor's wrappers are removed; the copy is otherwise as live.
- **Featured Looks:** the live post's Featured Images in the Featured Looks block, with Shop The Look (38 posts; the Hair Dye Clearance post has none).
- **Featured Products:** where the live post has a product slider (19 posts), the homepage product row with the same products and prices.
- Appears In, Back To The Blog, **Related Posts** (up to 12, only posts that have a rebuilt page) and Newsletter Sign Up.

The live editor can also place a few things besides text. Each gets one plain style in `css/blog-post.css`:
- **Product cards:** the product photo beside its name, short description, price (sale price and was price, or Out Of Stock) and offer, on the grey block, the full width of the column. Several in a row stack.
- **Link cards** (a link to a shop page shown as a preview): a dark button named after the page, such as Shop Alternative Footwear. The names are listed in `OEMBED_LABEL` in the build script.
- **Images:** shown at their own size, at most the column width. The ear piercing chart has alt text describing it.
- **YouTube video:** a 16:9 player from youtube-nocookie.com.
- **Instagram posts** (three posts): Instagram's own embed, as on the live site. It shows a grey box with a link until Instagram's script loads.
- **Tables** (the Piercing Size Guide): hairline borders and a grey header row, scrolling sideways on phones.

### Before the other blog posts go live

1. **Template (CMS):** these pages are written out from the live posts. They use the same template as `blog-post.html`; render them from the blog CMS rather than keeping 39 files.
2. **Photos:** the look photos are in `images/gallery` (480 / 840, plus 1000 for each banner look). 44 are new; the rest were already used on the Style Gallery pages, so the files are shared. The product photos are in `images/products` at 480 only, the largest size the live site serves for them. In-article images are in `images/blog` as `body-*` files, and the new 925 header images sit beside their 480 / 840 copies.
3. **Brands in Shop The Look:** looks already on the Style Gallery keep their brand. For new ones the brand comes from the caption: a brand with a profile page links to it, band tees link to Official Band Merch, and piercing photos have none.
4. **Instagram:** the embeds load Instagram's script. Check it against the cookie policy before go-live.
5. **Links:** Appears In categories are marked `data-todo-url`. Links to the 40 posts, the blog, New In and the Style Gallery pages open the rebuilt pages; everything else (products, ranges, two older posts) goes to the live site.
6. **Search engines:** every page has the same `noindex` tag as the other pages, plus a canonical link to its live post.

## New In page (`new-in.html`)

A New In page built to be checked often, rather than another product list. There's no XD for this page. The products, prices, offers and Selling Fast order were copied from [bluebanana.com/en_GB/section/new-alternative-fashion](https://www.bluebanana.com/en_GB/section/new-alternative-fashion) on 10 Nov 2026: 132 products, newest first. On every page, the header's New In link opens it, and so do the homepage New In "View All Products" button and the cart page's "Shop New In" button.

From top to bottom:
- **Hero:** the New In title, three counts (new pieces, pieces in the latest drop, brands) and the latest drop's four photos, which link to that drop.
- **Since your visit:** the hero remembers when you last visited (in this browser) and says how many pieces have landed since, with a Show Me What's New button. Drops that landed since then get a yellow "New Since Your Visit" tag and a yellow marker in the drop list.
- **Category pills:** All, Clothing, Footwear, Accessories, Band Merch, Piercing Jewellery and Hair Dye, with counts. They stick under the header and filter every drop at once. "New Since Your Visit" joins them when something has landed.
- **Brand menu:** filters by brand. Its counts follow the chosen category; brands with nothing in it are greyed out.
- **Drop timeline:** the products grouped into drops, newest first. Each drop has a heading (Today, Yesterday or the date), a count, the brands in it and a 2 x 2 lead tile, then Show All. The latest drop shows nine products, the others five (six on tablets). On desktop a list of drops sits beside the timeline and highlights the one you're scrolling through; on smaller screens it's a row of buttons.
- **Selling Fast:** the 12 best sellers in New In (the live Bestsellers sort), ranked 1 to 12, between the second and third drops. It hides while a filter is on. The same 12 have a "Selling Fast!" badge in the timeline.
- **Get New In First:** the newsletter block.

The product tiles are the taxon page tiles, with the live offer badges (Buy 1 Get 1 Free, 10% Off Footwear, 2 For £35, 2 For £65, Multibuy Madness).

Filters are kept in the address, so they can be linked to from menus or emails: `new-in.html?cat=footwear`, `?brand=dr-martens`, `?fresh=1`, or any mix. To see the "since your visit" view, add `?since=2026-11-05`, which treats 5 Nov as the last visit.

Without JavaScript every product shows, the pills and brand menu are hidden, and the drop list still jumps to each drop.

### Before the New In page goes live

1. **Arrival dates (demo data):** the live listing is in Newest order but doesn't publish arrival dates. The products are split into six drops in that order, with illustrative dates from 30 Oct to 10 Nov 2026. Group them by `product_created_at` and render the page from the platform.
2. **Since your visit:** the last visit is kept in the browser (`localStorage`, key `bb-new-in-visit`), so it's per device. For signed-in customers, store it on the account. Compare it with real arrival times rather than drop dates.
3. **Product data:** the 132 products are written into `new-in.html`. Feed them, the offer badges and the Selling Fast list from the platform and promotions engine.
4. **Categories:** the six groups were worked out from the live listing (image alt text and product names). Map them to the real taxons.
5. **Images:** `images/new-in` has 480 / 840 copies of the live originals. Five piercing-ball photos are only 350px on the live site, so they look soft.
6. **Name fix:** the live site lists "Banned Nightfall Velvet Skirt (Puple)". It reads "(Purple)" here; fix it on the live site too.
7. **Search engines:** the page has the same `noindex` tag as the other pages, plus a canonical link to the live New In URL.

## Product page (`product.html`)

Built from `20260810_bb_product_page_template_piercings.xd` (the newest of the three product page XDs: Web 1920 – 1 to 3, the iPad and iPhone artboards, and the Size Guide, Apple Pay, PayPal, Add To Cart Size Select and Add to Basket Side Menu pop-ups), plus the product page screenshot. The demo product is the XD's: Blue Banana Plasma Gold 1.2mm Hinged Segment Ring (Gold), £5.99, was £8.99. The cart drawer's demo ring now links here.

From top to bottom:
- **Breadcrumbs:** left aligned with `|` dividers, as in the XD. On phones they stay on one line and scroll sideways.
- **Gallery:** thumbnails on the left and the main image with arrows. Clicking the image opens it full screen (like the test site): a dark backdrop with the image in the middle, arrows at the screen edges to go through the images, and a 1 / 2 counter. Double-click or scroll to zoom (up to 4x), drag to move around, or use the + and - buttons; the arrow keys, + / - and 0 work too, and Esc or a click on the dark area closes it. On phones and tablets it's pinch or double-tap to zoom and swipe to change image. On desktop the gallery stays in view while you scroll the details. On phones and tablets it's full width, swipes, and has dots instead of thumbnails.
- **Details column:** title and brand logo, sale price, a red "Only X Left In Stock" badge (from the chosen size's stock), Gauge and Size drop-downs with Size Guide links, What Our Piercers Say, colour swatches, quantity and Add to Cart, then Apple Pay and PayPal with their More Information pop-ups.
- **Offers:** two grey offer blocks. The (i) opens the offer's terms underneath.
- **Next-day countdown:** "Order within hh:mm:ss for next-day delivery by …". (View Options) opens the Shipping Options list (Web 1920 – 2) with expected dates worked out from today.
- **Accordions:** Related Products (a scroller), Features, Description, Specifications and Product Reviews. All open to start with, as in the XD.
- **Find Your Size:** the size guide block from the "Size Guide Block Mockup" artifact. A photo with the ring diagram and the guide copy on the left, and the **What's My Gauge?** helper on the right: pick a body part, then a piercing, and it shows the recommended gauge. If this product comes in that gauge, it selects the gauge and the nearest size in the drop-downs above (they flash blue, and "Selected from size helper" appears under the Size box). If not, it says so and links to jewellery in that gauge. "I don't know my size" under the Size box jumps down to the helper. Underneath is the Nationwide Piercing Studio Reviews strip. The block has a ring version and a bar version (`data-guide="ring"` or `"bar"` on `section#find-your-size`); this ring product uses the ring version, and the bar version is the one in the mockup screenshot.
- **Below the product:** Customer Reviews, Plasma Gold range block ("Featured Range Information", from the screenshot), Related Posts, Styled By Us, Worn By You, and the SEO text. These reuse the taxon page blocks.

What happens when you add to cart:
- With no size chosen, the Size box turns red and says "Please choose your size".
- Otherwise the ring goes into the shared cart (the bag count goes up and the line shows in the cart drawer) and the **Added to Cart** panel slides in from the right. It shows the line with its own quantity and Remove, then "Have you thought about these?" with three add-ons. Continue Shopping closes it, Go to Cart opens `cart.html`.
- You can't order more than the chosen size has in stock (the 8mm has 1 left in the demo).
- **Phones and tablets:** a full-width Add to Cart bar sticks to the bottom of the screen while the main button is out of view. If no size is chosen, a full-width Choose Your Size panel slides up from the bottom of the screen (iPhone "Add To Cart Pop Up Size Select").
- **Klarna:** "Or 3 payments of …" appears once the price x quantity reaches £30 (set 6 or more to see it).

Colour swatches are links to each colour's product page. In the demo the page changes in place (title, breadcrumb, colour, image) and the address becomes `product.html?colour=silver`, so that link works too.

The pop-ups use the browser's own `<dialog>`, so they keep focus inside, close on Esc or a click on the dark background, and hand focus back when they close.

`js/main.js` now shares the cart with other scripts through `window.bbCart` (`add`, `setQty`, `remove`, `open`). A cart line can carry its own `key` (so 8mm and 10mm are separate lines) and `image`.

### Before the product page goes live

1. **Product data:** everything in the product area is written into `product.html` (name, prices, SKU, sizes, stock, swatches, specs) and `PRODUCT` in `js/product.js`. Render it from the product feed. The stock figures on the Size options (`data-stock`) are demo values.
2. **Description and range copy:** the XD has Dr Martens placeholder copy here, so the Description and the Plasma Gold range text are written for this template. Replace them with the product and range copy from the feed. The range button and brand logo link go to the closest live pages and are marked `data-todo-url`.
3. **Specifications:** the row labels follow the live piercing product pages (16 Nov 2026). The values are for this ring; check them against the feed.
4. **Add to Cart:** without JavaScript the form posts to `/en_GB/cart/add` (marked `data-todo-url`). Confirm the route and field names (`gauge`, `size`, `quantity`). With JavaScript it uses the demo cart.
5. **Added to Cart add-ons:** `UPSELL` in `js/product.js` is demo data. Fill it from the recommendations feed.
6. **Size guide:** the XD's size guide is for footwear. This one is a piercing gauge and diameter chart. Each product type needs its own (piercing, footwear, apparel).
7. **Delivery:** the methods and prices are from the live product page (16 Nov 2026). The 2pm weekday cut-off and the working days per method are settings in `js/product.js`, and bank holidays aren't handled. The platform should supply the dates. The free delivery offer says £50, like the cart page; the promo bar still says £70.
8. **Offers:** the two offer blocks are set by hand. Drive them from the promotions engine.
9. **Product Reviews:** the 4.7 / 37 rating and both reviews (Jess and Sam) are made-up placeholders. Swap the block for the Trustpilot product reviews widget for this SKU.
10. **Express checkout and Klarna:** Apple Pay and PayPal are styled links to checkout; swap them for the SDK buttons and only show Apple Pay where `ApplePaySession` exists. The Klarna line should become Klarna's on-site messaging. Check the £30 minimum with Klarna.
11. **Product Scales:** the hair dye scales block is in the page but hidden (`hidden` on `section.scales`). Show it and fill its values on hair dye products.
12. **Find Your Size helper:** the body parts, piercings and recommended sizes in `GUIDES` (`js/product.js`) are the mockup's placeholder figures. Replace them with the piercers' sizes from the system. Set `data-guide` from the product type. The ring version uses a photo: `find-your-size-ring-635.jpg` (635 x 200) on tablets and desktops, and a taller crop with larger labels, `find-your-size-ring-mobile-635.jpg` (635 x 446), on phones under 600px (both in `images/product/`). Add 2x copies (1270px wide) of both for high-density screens. The bar version still uses a drawn diagram until it has a photo of its own. "Shop 1.6mm Lip Jewellery" and similar links go to the body jewellery section for now (`SHOP_URL`, marked `data-todo-url`); point them at the right gauge and piercing listing.
13. **Studio reviews strip:** 4.96 and 71,606 reviews are from the mockup. The In-Store menu panel still says 71,282 (from the homepage XD). Feed both from the studios' review source.
14. **Full-screen images:** the viewer shows the 1000px gallery images, so they go soft at high zoom. Add `data-full` (a 2000px original) to each gallery link and the viewer uses that instead.
15. **Black Friday banner:** the XD has a campaign banner under the menu. It's left out because it's a sitewide campaign slot, not part of the product template.
16. **Search engines:** the page has the same `noindex` tag as the other pages, a canonical link to the live product URL, and Product structured data (JSON-LD) to generate from the feed.

## Changes from the XD

**Fixes**
- Hair Dye promo captions now read "Shop Offer" and "Shop Clearance". The XD reused the piercing captions.
- Band Merch menu: removed the duplicated "Featured Bands" column.
- Buffalo › Shoes now filters Buffalo. The live menu link points at Bleeding Heart.

**Consistency**
- All menu headings are uppercase.
- Footer columns are evenly spaced, and "Returns Information" uses the live site's wording.
- The second Summer block shows its products in a different order, so the two blocks don't look identical.

**Additions**
- "Halloween Store" (from the live menu).
- A "Styled By Blue Banana" link.
- The piercing-booking promo in the Get Pierced menu.
- A cart subtotal and a count badge on the bag icon.
