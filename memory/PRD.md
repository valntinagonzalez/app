# PRD — The Porch Baker and Dessert

## Original problem statement
"Sí, ese será el nombre. En la página web quiero que caigan como algunos pétalos de rosa pero rosados. También quiero poner mi Facebook, Instagram, tik tok y DoorDash, también quiero poner la ubicación y una parte que tenga que por 5 visitas con un ticket pueden tener el 10% off."
Follow-ups: name "The Porch Baker and Dessert"; IG/FB/TikTok links; DoorDash "available soon"; address 7604 S Redwood Rd, West Jordan, UT 84084; hours TBD; loyalty = info section w/ physical ticket; style elegant/romantic pink; Christmas section to use now and remove later; menu screenshots with prices (Local / DoorDash).

## Architecture
React landing page (no backend use). framer-motion + lenis. Components in /app/frontend/src/components/porch/. Content in config.js and menuData.js. `SHOW_CHRISTMAS` flag in config.js toggles Christmas section + nav link.

## Personas
Local dessert lovers in West Jordan / Salt Lake County (Spanish-speaking).

## Implemented (2026-12-13)
- Canvas falling pink rose petals (pause toggle), Lenis smooth scroll
- Hero: masked line reveal, 3D tilt + parallax, rotating 10% badge, socials
- Marquee, bento of dessert categories, full menu with 4 tabs and Local/DoorDash prices
- Christmas section with seasonal prices + order via IG/FB (removable flag)
- Loyalty ticket (5 visitas = 10% off) interactive demo
- Location: map embed, directions, hours "muy pronto", DoorDash available soon, socials; footer
- SVG logo + favicon

## Update (2026-12-13)
- Site translated to English; macarons removed (not sold)
- Owner's real photos used (hero cookies & cream cake, polar bears, push-up pops, cookie bags, gift box); bento now Whole Cakes / Slices / Fruit / Cookies / Cake Pops

- Home buttons added: Surprise Trays (/surprise-trays, SMS request) and Savory Bites (/savory-bites, coming soon)
- About: 8-photo gallery of shop exterior/interior (owner photos). Phone corrected to (385) 361-3064 from shop sign

- Surprise Trays: "Build Your Surprise Tray" builder (trayData.js: Small $20/Medium $25/Large $35, favorites per slot, toppings, flowers +$10, review step, SMS/copy) + custom quote
- Home buttons now 7 unique pastel tones (added sky, latte)

## Reference-flow rebuild (2026-12-18)
- Owner wants page to WORK like the reference video (not copy its tone) and use the images from the products video
- Product video frames extracted to /public/scenes (cakes, slices, cups, cookies, birthday, christmas, cheesecake + crops)
- Home (pages/Welcome.jsx): wordmark, image carousel (auto + pause), 5 pastel buttons; Pickup/Delivery open modals (OrderDialog) with Explore Menu / Visit Us
- Menu (pages/MenuBoard.jsx): tabs Desserts/Fruit/Drinks/Holiday/Savory Bites, category cards (photo + list + price) like reference; per-item AI photos removed
- Custom Cakes uses video images + example thumbnails

## Restructure (2026-12-18)
- Multi-page (react-router): / welcome (wordmark, products video, 5 pastel buttons), /pickup, /delivery, /menu, /custom-cakes, /about
- Menu tabs: Desserts (slice/cookies/whole), Fruit, Drinks, Holiday (SHOW_CHRISTMAS), Savory Bites (coming soon: tortas, sandwiches, quesadillas — pending health/fire dept)
- Custom Cakes: Design Your Cake builder (sizes/prices from owner's reference video) + Custom Quote; both open SMS to (361) 361-3064 (from reference video — CONFIRM). Flavor/filling/frosting lists partly assumed (cakeData.js)
- Hours from reference video (Wed–Sat 12–9, Sun 12–7, Mon–Tue closed)
- Subtler petals; floral corner arrangements (top-right / bottom-left)
- Backlog: Surprise Trays, real online ordering/payments, Savory Bites items

## Redesign 3 (2026-12-13)
- Light minimal "flower wall" look inspired by the shop interior (Josefin Sans + Fraunces italic + Manrope), components in /components/bloom
- Realistic rose petal PNGs (/public/petals) falling on canvas with 3D tumble
- All photos are the owner's own (no stock); DoorDash prices removed from menu & holiday list (data kept in menuData.js)
- Loyalty "5 visits = 10% off" section removed at owner's request (nav link + marquee word too)
- Coffee & Drinks tab added; every menu item now shows a photo (AI-generated illustrative images in /public/menu, own photos for Biónico, push-up pops, mini/small cake). Mapping in itemPhoto() in menuData.js

## Redesign (2026-12-13)
- Owner disliked pink romantic style; new monochrome black/ivory boutique look matching store logo (Tenor Sans + Cormorant italic + Jost), pink only in petals/accents
- Store logo in nav + footer; components moved to /components/site (porch/ keeps config, menuData, Icons, Petals)

## Backlog
- P1: Replace stock photos with the owner's real product photos
- P1: Add opening hours once known; activate DoorDash link when live
- P2: English version toggle
