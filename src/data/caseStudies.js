const caseStudies = [
  {
    slug: "jetexpress",
    company: "JetExpress",
    role: "Product Engineer · Contract",
    period: "Jun 2026 — Present",
    status: "Live",
    title: "One transport network, two operating businesses",
    detailTitle: "JetExpress — From trip inventory to reliable operations",
    excerpt: "Passenger ticketing and parcel delivery share routes, vehicles, stations, and operators. The product challenge is to keep each promise coherent across the public site, two mobile apps, the operator dashboard, and a tenant-aware backend.",
    meta: [
      { label: "Product", value: "Multi-tenant transport platform" },
      { label: "Users", value: "Passengers · operators · field staff" },
      { label: "Commercial model", value: "Operator plans + platform commissions" },
      { label: "Status", value: "Live · active development" },
    ],
    productLinks: [
      { label: "Passenger app · Google Play", url: "https://play.google.com/store/apps/details?id=com.jetexpress.passenger" },
      { label: "Staff app · Google Play", url: "https://play.google.com/store/apps/details?id=com.bandamatech.staffapp" },
      { label: "Operator backOffice", url: "https://app.jetexpresstransport.com/" },
      { label: "Public website", url: "https://jetexpresstransport.com/" },
    ],
    storySections: [
      {
        title: "Architecture ও tenancy",
        bullets: [
          "1. Owned JetExpress end to end as sole engineer and chose one modular-monolith backend for admin, passenger, staff, and web over microservices or a backend per client, because shared booking/payment/ticket rules should exist once; cost was coupled releases, impact was one deploy fixing every client at once.",
          "2. Chose shared-database multi-tenancy with companyId on every record over database-per-tenant, because onboarding and cross-tenant platform analytics stay cheap and single-path; cost was isolation by query discipline instead of physical separation.",
          "3. Made the verified JWT the only source of company scope and never trusted client-sent company IDs, because tenant identity must be server-forged; cost was one user lookup per authenticated request, impact was client-side tenant spoofing becoming impossible.",
          "4. Cross-checked each build's X-App-Id brand header against the token company and scoped public reads by app-tenant, because one codebase must safely carry many brands; cost was dual tenant truths to keep aligned, impact was a wrong-brand APK failing with 403.",
          "5. Enforced pending/suspended tenant status once inside authenticate, because one gate beats per-route tenant checks; cost was tenant state on the auth hot path, impact was a suspended company losing all access immediately and uniformly.",
          "6. Indexed tenant-owned queries by companyId prefix (with trip/seat availability indexes), because unindexed tenant filters scan every tenant's data; cost was index write overhead, impact was predictable query cost as tenants grow.",
          "7. Organised the backend by business domain in a strict Routes → Controller → Service → Repository → Model slice, because HTTP, rules, queries, and schema must never mix; cost was more files per feature, impact was each rule having exactly one testable home.",
          "8. Split services by concern (validation, cancellation/refunds, publishing) instead of by CRUD verb, because policies change independently of orchestration; cost was tracing flows across files, impact was replacing refund tiers without touching booking orchestration.",
          "9. Standardised /api/v1 on one {success, message, data, pagination} envelope, because four clients need one mental model; cost was convention instead of generated types, impact was one client contract (plus extractList) across web, admin, and both apps.",
          "10. Set Cache-Control: no-store on authenticated APIs after tracing empty mobile results to ETag 304 revalidation, because a stale cache must never masquerade as \"no trips\"; cost was losing HTTP caching benefits, impact was the phantom-empty-search bug disappearing.",
          "11. Validated with Joi at the edge behind helmet, sanitize, compression, and rate-limiting, because services should receive clean, injection-safe payloads; cost was Joi/zod/hand-checked rules drifting across layers, impact was NoSQL-injection surface closing before domain code runs.",
          "12. Centralised typed AppError + error codes in one middleware, because clients need one error vocabulary; cost was disciplined error-code mapping, impact was Mongoose/duplicate-key errors normalising into the same JSON shape everywhere.",
          "13. Stayed on Node.js CommonJS + Express 5 without a TypeScript backend rewrite, because velocity and ecosystem (Stripe, Firebase, Socket.IO) mattered more than compile-time contracts at this stage; cost was API drift caught only by tests, impact was fastest safe shipping with clients in TS.",
          "14. Modelled data as MongoDB documents via Mongoose, because routes/stops/seat-layouts/tenant config are flexible documents; cost was no foreign-key integrity and harder aggregation reporting, impact was schema flexibility with referential rules enforced in services instead.",
          "15. Bootstrapped degrade-don't-die (MongoDB the only hard dependency; Redis, consumers, chat warn-and-continue, then listen), because partial function beats total outage; cost was \"started\" not meaning \"fully healthy,\" impact was search/bookings selling through chat or cache failures.",
          "16. Issued short-lived JWT access tokens with persisted refresh tokens, a revocation blacklist, and auth rate-limiting, because sessions must rotate and be killable statelessly; cost was blacklist/refresh storage, impact was compromised tokens revocable without redesigning auth.",
          "17. Allowed a query-token downloadAuth path without tenant checks for file downloads only, because browsers cannot attach headers to downloads; cost was token-in-URL exposure risk, impact was PDF/media downloads working where header auth cannot.",
          "18. Fitted authentication to persona — operators by password, passengers by phone OTP without passwords, staff by PIN — because phone is identity in this market while operators need managed accounts; cost was identity fragmentation across OTP/Firebase/walk-in accounts, impact was passwordless passenger onboarding.",
          "19. Let Firebase Auth coexist with custom JWT for mobile social/email sign-in, because shipping mobile identity faster beat building it; cost was two identity stacks and vendor coupling, impact was OTP remaining the primary rail while Firebase covered social cases.",
          "20. Capped OTP attempts, resend cooldowns, and lockouts via env tuning, because every SMS costs money as well as security risk; cost was occasional legitimate-user friction, impact was SMS bill and brute-force surface both bounded.",
          "21. Enforced 11-role RBAC twice (route declaration plus service ownership re-check, backend authoritative over UI mirroring), because hiding UI is convenience and the API is security; cost was role-matrix sync across three layers, impact was privilege checks surviving any client bug or tampering.",
          "22. Stored mobile tokens in SecureStore and accepted localStorage tokens on web for v1, because mobile has a native vault while web speed mattered first; cost was XSS token-theft exposure on web, impact was keychain-grade mobile storage with httpOnly cookies recorded as the tracked fix.",
        ],
      },
      {
        title: "Booking and seat integrity",
        bullets: [
          "23. Held seats in Redis per-seat (SET NX EX 600, all-or-nothing with rollback of partial claims, own re-hold refreshing TTL) for 10 minutes during checkout, because abandoned attempts must release inventory automatically; cost was Redis on the critical path and TTL as a revenue dial, impact was no stranded half-claimed rows.",
          "24. Fell back to an in-memory hold map with identical TTL semantics when Redis is unavailable, because local/single-instance operation should degrade instead of false-conflicting; cost was holds not coordinating across instances, impact was correct single-node behaviour with a hard Redis requirement recorded before scaling.",
          "25. Kept final seat check, booking creation, blocked-seat check, and capacity increment in one MongoDB transaction with retries capped at five, because the database must be final truth under races; cost was replica-set requirement everywhere including tests, impact was inventory (seats booked) never drifting from bookings.",
          "26. Routed passenger, counter, payment, and RabbitMQ booking requests through one processBooking processor, because channel-specific copies would diverge; cost was one core carrying every entry concern, impact was identical rules on every channel with event idempotency making queue retries safe.",
          "27. Made booking async-by-default (202 + queue) with sync (201) reserved for counters needing a ticket immediately, because acceptance latency and ticket immediacy are different products; cost was honest pending UX and client polling online, impact was the counter never waiting on downstream work.",
          "28. Centralised availability, blocked-seat, duplicate, and seat-range validation in one validation service, because seat-inventory rules must be identical everywhere; cost was one more hop to trace, impact was conflict behaviour matching across app, counter, queue, and payment paths.",
          "29. Priced multi-stop journeys per stop (getFareForStop) instead of one flat route fare, because intermediate boarding/alighting must price the distance actually travelled; cost was fare logic complexity, impact was correct totals for every stop pair on a route.",
          "30. Encoded trip/booking/payment transitions as service-owned state machines with terminal states locked, because illegal states must be impossible via any client; cost was hand-coded transitions per service, impact was guards (including no-delete-when-referenced) holding regardless of caller.",
          "31. Placed cascade delete guards in services (city referenced by stations/routes, trip with active bookings), because MongoDB has no foreign keys to refuse unsafe deletes; cost was application-level integrity to maintain, impact was referenced master data undeletable through the API.",
          "32. Reclaimed abandoned checkouts with an expiry sweeper cooperating with Redis hold TTL, because expired Redis keys alone leave booking rows holding inventory; cost was a timer assuming a long-lived process, impact was leaked payment-page inventory returning to sale within minutes.",
          "33. Found or created walk-in passengers by phone under the company (email optional, synthesised fallback email, seller recorded as createdBy), because phone is the only reliable counter identity; cost was orphan-account risk until OTP claim, impact was repeat walk-ins keeping one account with a staff audit trail.",
          "34. Issued tickets only against money actually taken — gateway counter bookings stay pending/unpaid with no ticket until webhook settlement — because a boarding pass must never precede payment; cost was an extra checkout step at the counter, impact was unpaid seats being unable to board on any channel.",
          "35. Created the booking before the gateway invoice so the invoice amount is the authoritative booking total, because the charged price must never diverge from the booked price; cost was teardown complexity on later failure, impact was amount mismatches becoming structurally unreachable (still re-verified, point 39).",
        ],
      },
      {
        title: "Payment and financial recovery",
        bullets: [
          "36. Kept a thin provider abstraction (initialize/verify) over Stripe, PayDunya, and CinetPay, because mobile money and international cards need different rails in one product; cost was three webhook/refund/test dialects, impact was tenants mixing rails without gateways owning booking workflow.",
          "37. Chose hosted checkout exclusively so apps never collect card or mobile-money credentials, because PCI scope and credential storage are existential risks to avoid; cost was redirect conversion leakage, impact was gateway-owned method choice/3DS with near-zero PCI exposure.",
          "38. Mounted gateway webhooks before express.json() with router-owned parsers and per-payment token authentication, because gateways post form-encoded callbacks and cannot send JWTs; cost was public permanent endpoints needing dual-secret rotation care, impact was gateway-faithful parsing with settlement authenticated per payment.",
          "39. Confirmed CinetPay (and peers) only after re-checking callback token, provider status, and settled amount — refusing mismatched amounts — because callbacks are trusted for outcome, never for price; cost was an extra provider verification call, impact was wrong-amount settlements becoming impossible financial disputes.",
          "40. Guarded payment transitions and persisted processed gateway events, swallowing duplicate/out-of-order deliveries as no-ops, because retries and races must never settle twice; cost was dedupe storage needing retention, impact was duplicate callbacks, racing polls, and replays all harmless.",
          "41. Treated PayDunya callbacks as best-effort and made every terminal decision re-derivable from confirmInvoice, because an unauthenticated form POST can be lost; cost was confirmation-call dependence, impact was a lost callback recoverable by status endpoint and expiry sweeper instead of stranding a paid booking.",
          "42. Auto-refunded charge-succeeded-but-booking-failed cases and persisted failed refunds onto the Payment for queue retries (max 5), because \"charged ⇒ seat or refund\" must hold without humans; cost was exhausted-retry visibility becoming an ops duty, impact was automatic money recovery with no support ticket required.",
          "43. Stamped paidAt at settlement instead of checkout-open, because revenue is recognised when money arrives; cost was one more field to keep consistent, impact was finance reports reflecting cash truth rather than intent.",
          "44. Let tenants enable their own payment methods via PaymentMethod config, because rail availability differs by company and country; cost was per-tenant gateway configuration surface, impact was tenants selling on their rails without platform redeploys.",
          "45. Computed refunds as pure DST-corrected functions (100% ≥48h, 75% 24–48h, 50% 2–24h, 0% <2h from company-local IANA departure), because disputes need one timezone-true decider; cost was deploy-per-policy-change, impact was wrong-timezone refund bugs designed out and preview logic reusable everywhere.",
        ],
      },
      {
        title: "Queueing, tickets, boarding, and notifications",
        bullets: [
          "46. Deduped internal queue events by eventId in consumers, because RabbitMQ redelivery is normal operation; cost was dedupe bookkeeping per hop, impact was booking/ticket/notification retries never duplicating effects.",
          "47. Keyed notifications per outcome (type:booking:event) after a real duplicate-notification bug, because success and confirmation are distinct user messages even when retries collide; cost was key discipline per publisher, impact was customers never receiving the same success notification twice.",
          "48. Chose RabbitMQ over Kafka or Redis queues, because DLQs and ack semantics fit this scale without Kafka operational weight; cost was self-managed broker operations, impact was retry/DLQ behaviour with proportional complexity.",
          "49. Kept consumers as triggers only (parse, dedupe, delegate to shared services, ack/nack, never business logic), because logic duplicated at edges diverges; cost was tracing through services, impact was HTTP, queue, and webhook paths sharing one implementation.",
          "50. Chained booking → ticket → notification with dead-letter queues parking failures visibly, because downstream work must retry independently without delaying or 500-ing the booking response; cost was queue-lag monitoring duty, impact was failures becoming operable queues instead of lost customers.",
          "51. Used a JWT-authenticated Socket.IO singleton for support chat/live ops with persistence through services, because polling chat is slow and raw WebSockets reinvent rooms/reconnect; cost was stateful sticky deployment constraints, impact was instant passenger↔agent chat under the same no-logic-at-edge rule.",
          "52. Fanned notifications to FCM push, in-app inbox, Resend email, and Infobip SMS from one publish (EN/FR in-event, device tokens register-on-login/remove-on-logout, registration failure never blocking the user), because communication must never outrank commerce; cost was copy living in event payloads, impact was one publish reaching every channel a passenger actually reads.",
          "53. Ran hourly trip-reminder scheduling in-process, because departure nudges are proactive ops no client request triggers; cost was timer assuming long-lived process, impact was travellers reminded without polling behaviour.",
          "54. Isolated geocoding (Nominatim) and routing (GraphHopper) behind single services, because vendor swap, caching, and rate-limit policy belong in one file; cost was honouring Nominatim's 1 req/s policy with aggressive caching, impact was domain modules never calling third parties directly.",
          "55. Served media from local-disk multer uploads via static /uploads (CORP cross-origin) for v1, because zero-config velocity beat building storage first; cost was media breaking beyond one instance with no CDN/scanning, impact was fast launch with object storage recorded as the pre-scale migration.",
          "56. Generated signed QR tickets and server PDFs only (client PDF builder retired as dead code), because one artefact must verify identically everywhere; cost was server generation load, impact was self-verifying QRs scannable offline-capable by staff camera with identical rendering on every client.",
          "57. Exposed public bearer share links (/share/ticket/:id) for ticket sharing, because passengers forward tickets to family/employers without accounts; cost was link-equals-access PII exposure needing minimisation/expiry care, impact was shareable travel proof while QR signature still gates true boarding verification.",
        ],
      },
      {
        title: "Admin, mobile, website, and tenant experience",
        bullets: [
          "58. Built the admin console as React 19 + TypeScript + Vite with Redux Toolkit slices, lazy routes, and one generic DataTable, because operators need a uniform, code-split, typed workspace; cost was slice ceremony for simple lists, impact was new resources following one template with small initial bundles.",
          "59. Centralised admin HTTP in one Axios client with single-flight 401→refresh→replay and a global app:error toast bus, because refresh storms and per-screen error wiring are recurring failure classes; cost was abrupt redirect on refresh failure, impact was one replayed request and toasts everywhere without screen-level code.",
          "60. Let one-shot features (tenants, cities, support) call APIs directly outside Redux while shared/mutated resources use slices, because state machinery should match data lifetime; cost was two patterns to teach, impact was proportionality instead of ceremony with the rule stated explicitly.",
          "61. Built the passenger app on Expo SDK 57/React Native with SecureStore tokens, 20s timeouts, and OTA updates, because payment-return bugs cannot wait for store review; cost was Expo SDK churn discipline, impact was field-fixable checkout flows with keychain-grade token storage.",
          "62. Let passengers browse as guests, forced login only at booking commitment, and resumed trip/seats/passengers after OTP via wizard context, because authentication at curiosity kills funnels; cost was context-only state dying on process death, impact was zero re-entry after login with persisted-resume recorded as the hardening step.",
          "63. Rendered seat maps exactly from the backend bus layout (labels, aisle position, booked/blocked non-selectable, max = passenger count, total recomputed per selection), because the server layout is inventory truth; cost was late 409 surfacing when holds are not prefetched, impact was WYSIWYG seat selection with the known prefetch gap tracked.",
          "64. Cached only profile/bookings offline (5-min TTL, per-user namespaced, purge-on-logout, cached-first-then-fresh, offline banner) and never search/seats/payments, because stale certainty about seats is worse than no answer; cost was connectivity still required for purchase-critical data, impact was dead-zone resilience without fabricated availability.",
          "65. Shipped a bundled ~300-city list for instant offline substring search instead of GET /cities latency, because funnel-top search must work with zero network; cost was reference-data staleness needing OTA/versioned refresh, impact was instant search with divergence risk (searchable city, no trips) accepted and tracked.",
          "66. Shipped staff capabilities as a separate Expo binary (PIN, camera QR verification, reports, own signing/cadence) instead of role-gating the passenger app, because verification power must not distribute publicly; cost was auth/push/i18n built twice pending a shared client library, impact was least-privilege APKs and independent field releases.",
          "67. Built the public website as a fifth client mirroring the mobile contract exactly (envelope, X-App-Id, 401 refresh) with full booking funnel and CMS content, because web acquisition must sell the same inventory without a second platform; cost was a third auth implementation and SPA SEO limits, impact was web revenue on shared domains with SSR/prerender left as a measured follow-up.",
          "68. Drove marketing/content from CMS + site-content + per-tenant config with generated defaults, because copy and branding must change without redeploys; cost was three overlapping content sources needing ownership rules, impact was tenant-shaped public sites from one codebase.",
        ],
      },
      {
        title: "Parcel delivery, reporting, localisation, and operations",
        bullets: [
          "69. Modeled parcel delivery as a shipment state machine (received → assigned → in_transit → arrived → ready/out_for_delivery → delivered, exception → returned/in_transit) with per-trip SHP-… codes and paid/unpaid fee visibility, because custody handoffs need legal transitions; cost was exception-path discipline, impact was a second revenue line on the same trips/tenancy/payments with finance-visible fees.",
          "70. Made boarding trip-specific and one-time server-side — atomic valid → used so racing staff scans cannot both win, boarding limited to the trip manager (admin/inspector any trip), unreadable QRs via manual ticket-number lookup — because the gate is fraud's favourite moment; cost was online-check dependence, impact was exactly one passenger boarded per ticket onto exactly their trip.",
          "71. Recorded boarding per passenger seat (not only per booking) and notified the selling counter fire-and-forget (skipped on self-scan), because bookings board partially and sellers need loop closure; cost was seat-level state complexity, impact was precise manifests and seller visibility without coupling verification success to notification delivery.",
          "72. Localised EN/FR with EN→key fallback, XOF pricing, thousands-separated totals, and per-tenant IANA timezones on every layer, because the market is bilingual, francophone-priced, and timezone-sensitive; cost was XOF/timezone assumptions to grep before expansion, impact was correct display and refund/departure math in every tenant locale.",
          "73. Published dual Swagger specs (general + mobile), because operator and passenger APIs evolve different surfaces; cost was spec drift between the two documents, impact was client teams integrating against scoped contracts instead of one bloated surface.",
        ],
      },
      {
        title: "Testing and infrastructure trade-offs",
        bullets: [
          "74. Tested through the public API only (Jest + supertest, real Express, in-memory Mongo replica set so transactions are real, tenant auto-seeded, no service mocks), because SoC regressions should fail loudly; cost was a slower serial suite, impact was production transaction behaviour mirrored in CI.",
          "75. Covered the admin console with Playwright while leaving mobile booking/payment flows without automated tests (lint/typecheck only), because backend contract risk was retired first; cost was highest-risk flows least protected, impact was an explicit coverage debt recorded before the next checkout change.",
          "76. Ruled long-lived process topology (Docker/EC2-style host) over pure serverless for workers, sockets, and sweepers, because Socket.IO, RabbitMQ consumers, and interval jobs cannot freeze or multiply per function; cost was single/few-instance scaling ceilings, impact was correct stateful behaviour today with split-tier migration recorded as the scale path (unused Vercel config is not the production truth).",
          "77. Centralised all configuration in env (~50 keys: JWT, Mongo, Redis, three gateways, SMS/email/Firebase, OTP tuning, return URLs), because twelve-factor config beats code constants; cost was unmanaged secrets sprawl needing vault/TLS/domain hardening (raw-IP defaults tracked), impact was per-tenant return URLs and credential rotation without code changes.",
          "78. Wrote fire-and-forget audit logging via logAction (services never touching the Audit model, payment successes audited in-domain), because accountability must never block a booking; cost was best-effort durability unsuitable as regulated financial audit, impact was zero-risk adoption with forensics available on every critical action.",
        ],
      },
      {
        title: "Ticketing, boarding, and notifications",
        intro: "A paid booking still has to become a ticket that staff can verify at the right trip, for the right passenger, exactly once.",
        bullets: [
          "Generated per-passenger tickets with signed QR payloads tied to booking, trip, company, and seat so scans can be checked against server records.",
          "Authorized boarding against company and trip responsibility, then used a conditional single-use update so only the first concurrent scan boards a ticket.",
          "Recorded boarding per passenger so one booking with multiple seats retains each passenger’s own status.",
          "Added a manager-approved path for unreadable QR tickets while applying the same single-use boarding guard.",
          "Kept the staff app’s scan log local and best-effort for immediate shift visibility, with the server remaining the authoritative boarding record.",
          "Tracked per-recipient notification progress across retries, capped attempts, and routed exhausted events to a dead-letter queue for follow-up.",
          "Suppressed recent duplicate notifications by recipient and event key to reduce repeated alerts from closely repeated operational events.",
        ],
      },
      {
        title: "Parcel operations and financial visibility",
        intro: "Parcel delivery uses the same vehicles and routes as passenger trips, but it needs its own custody lifecycle, fee model, and operational reporting.",
        bullets: [
          "Modeled parcel handling from receipt and assignment through transit, arrival, pickup or delivery, exceptions, and return, rejecting invalid transitions.",
          "Generated readable, trip-scoped shipment references so counter staff can identify a parcel without a company-wide search.",
          "Calculated weight, volume, transport charge, last-mile fee, cash tendered, and change due at intake, rejecting cash below the amount owed.",
          "Kept paid parcel fees separate from unpaid receivables in trip rollups so collected revenue is not mixed with money still due.",
          "Applied explicit trip-state transitions with assigned-role checks and departure/arrival timestamps, making operational changes accountable to the manager or driver.",
          "Assigned cashier and inspector duties per departure rather than to a bus, allowing staff to vary across shifts.",
          "Calculated revenue from successful payments minus recorded refunds, excluding cancelled bookings and unpaid carts from sales metrics.",
          "Combined booking, payment, refund, parcel, baggage, expense, and boarding data into company views for revenue, occupancy, route, station, and cashier performance.",
          "Resolved reporting windows in each tenant’s configured timezone so daily and date-range reports follow local operating time.",
        ],
      },
      {
        title: "Customer, staff, and web experience",
        intro: "The system has several interfaces because each user has a different job. Shared domain rules keep those interfaces coordinated while each one stays focused on its work.",
        bullets: [
          "Kept the customer booking journey in one cross-screen flow from trip selection through passenger details, checkout, and ticket display, avoiding incompatible booking drafts between screens.",
          "Centralized mobile API behavior around typed responses, bounded request timeouts, and one token-refresh retry so screens share consistent authentication recovery and error handling.",
          "Added user-scoped TTL caching with stale-data fallback for supported reads, improving continuity during slow or temporarily unavailable requests.",
          "Mirrored role access in backOffice navigation for clarity while retaining backend authorization as the actual security boundary.",
          "Made public-site content editable through the backOffice CMS while keeping route destinations in code, allowing copy changes without exposing navigation structure to content edits.",
        ],
      },
    ],
    atAGlance: [
      { number: "01", title: "Model the passenger and parcel businesses separately." },
      { number: "02", title: "Keep seat, payment, and ticket truth on the server." },
      { number: "03", title: "Treat tenant boundaries as product behavior." },
      { number: "04", title: "Carry each handoff through the surface built for that job." },
    ],
    scopeNote: "The repository includes passenger ticketing and operator-led shipment workflows. The public website, JetBusExpress, backOffice, and stuff_app are different surfaces on the same platform; parcel creation and tracking are currently operator workflows.",
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "A B2B2C transport platform where an operator can sell passenger seats and move parcels using one fleet and control plane.",
        paragraphs: [
          "Passengers use the public website or JetBusExpress app to find a route, choose a trip and seat, pay, and retrieve a ticket. Operators use backOffice to configure routes, stations, vehicles, schedules, bookings, and shipment handoffs. Drivers and trip staff use stuff_app to see assigned work and verify boarding.",
          "The product serves intercity operators in West Africa, including XOF pricing and English/French localization. The platform supports company plans, commissions, feature settings, timezone, and currency; the repository points to a B2B2C SaaS model, with commercial terms configured per tenant.",
          "My role was Product Engineer on the contract team. I worked across the client and backend boundaries, focusing on the journeys where availability, payment, ticket validity, and operator execution must agree."
        ],
        cards: [
          { label: "Passenger", title: "Public site + JetBusExpress", body: "Route discovery, seat selection, checkout, ticket retrieval, booking management, and support." },
          { label: "Operations", title: "backOffice", body: "Routes, stations, fleet, schedules, passenger bookings, parcels, maintenance, reporting, and tenant operations." },
          { label: "Field execution", title: "stuff_app", body: "Assigned trips, passenger manifests, QR scanning, and manual verification at boarding." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "A booking is a chain of promises: an available seat must stay available through payment and remain verifiable at boarding. A parcel has a different custody chain on the same transport network.",
        paragraphs: [
          "The system serves people with different jobs and different failure conditions. A passenger needs a trustworthy fare and ticket. An operator needs to configure capacity and resolve exceptions. A driver needs a current roster. A station team needs to know who has custody of a parcel and what action is next.",
          "If each surface owns its own version of availability, payment, or status, the business can sell a promise that operations cannot fulfill. Treating shipments as generic bookings would also lose sender, recipient, payer, last-mile, and custody details that staff need to complete delivery."
        ],
        cards: [
          { label: "Passenger risk", title: "Seat or payment ambiguity", body: "Retries, delayed provider callbacks, or stale client state can make it unclear whether a seat is still available or a payment actually settled." },
          { label: "Operator risk", title: "Scattered operational truth", body: "Trips, staff, bookings, and parcels need coordinated records across the company’s operating workflow." },
          { label: "Domain risk", title: "One network, different promises", body: "Passenger inventory and parcel custody use the same vehicles but have different states, rules, and proof of completion." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "Keep each business rule close to the domain that owns the promise, and let client surfaces present that rule instead of reimplementing it.",
        decisions: [
          { number: "01", title: "Keep Booking and Shipment distinct", problem: "A generic order would blur seat, passenger, and boarding state with parcel custody, recipient, and delivery state.", decision: "Maintain separate booking and shipment workflows while linking both to shared routes, stations, trips, and vehicles.", tradeoff: "More explicit domain models and dashboard steps; less ambiguity for operators and safer evolution of each business.", impact: "Passenger ticketing can evolve without making parcel exceptions look like booking states." },
          { number: "02", title: "The backend owns payment and inventory truth", problem: "A redirect or cached screen cannot prove that a provider settled the right amount or that a seat remains available.", decision: "Calculate fare server-side, verify provider state, guard payment transitions, and issue the signed ticket only after confirmation.", tradeoff: "Checkout depends on a live server round trip and has to explain pending or conflicting states.", impact: "The ticket and boarding check are anchored to confirmed booking state rather than a client-side success screen." },
          { number: "03", title: "Make company identity explicit", problem: "A shared platform holds records for multiple transport operators with different staff and commercial settings.", decision: "Carry authenticated company context and role checks through routes and company-scoped repositories.", tradeoff: "Every cross-surface operation must preserve tenant context.", impact: "The same deployment can serve multiple operators without turning tenant isolation into a UI convention." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "Four client surfaces call one Express platform API; domain services connect to MongoDB, Redis, RabbitMQ, payment providers, ticket generation, and notifications.",
        paragraphs: ["The system map above shows the connected surfaces and infrastructure. The important boundary is that interfaces own user-specific presentation, while the backend owns tenant checks, trip and shipment rules, financial state, and durable records."],
        cards: [
          { label: "API + domains", title: "Express 5 · tenant-aware modules", body: "Auth, company and role policy, trips, bookings, fleet, stations, shipments, tickets, support, notifications, and reporting." },
          { label: "State + async work", title: "MongoDB · Redis · RabbitMQ", body: "MongoDB stores operational records; Redis supports short-lived and live state; RabbitMQ consumers handle booking, ticket, and notification work." },
          { label: "External edges", title: "CinetPay · PayDunya · Firebase · Resend", body: "Payment status, push delivery, email, and uploaded files cross explicit provider boundaries." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "The experience is complete only when the next operator or traveler can act on the result.",
        flows: [
          { id: "A", title: "Passenger booking → boarding", summary: "A ticket becomes a credential staff can verify.", steps: ["Website or app searches shared trip inventory", "Passenger selects a seat and submits details", "API validates company, trip, and booking rules", "Provider settles the server-calculated payment", "Ticket pipeline issues a signed QR", "stuff_app checks it against live booking state"], body: "The client can display a pending state while payment is unresolved. A return URL alone does not confirm the booking; the backend reconciles provider status before issuing a valid ticket.", callout: "If the selected seat conflicts at submit, clear the stale selection and let the passenger choose again." },
          { id: "B", title: "Parcel received → delivered or exceptioned", summary: "A dashboard workflow tracks the chain of custody across the network.", steps: ["Staff capture sender, recipient, item, payer, and destination", "Operator calculates transport and optional last-mile charges", "Shipment is assigned to a trip or vehicle", "Station staff record arrival and pickup / delivery handoff", "Exception or return states keep unresolved work visible"], body: "The shipment stays its own domain record while sharing the operator’s trips, stations, staff, and vehicles. In the reviewed scope, parcel creation and tracking live in backOffice rather than the passenger app.", callout: "Each state should identify the next owner and the evidence needed to close the handoff." },
          { id: "C", title: "Support conversation → staff response", summary: "Customer help enters the same company-scoped operational queue.", steps: ["Customer opens a support conversation", "API associates it with the customer and tenant", "Operator staff review and respond in backOffice", "Realtime events update the staff experience"], body: "The public site uses REST for support entry; staff chat and notifications use the platform’s realtime channel." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "The hard work is preserving trustworthy state across retries, provider delays, tenant boundaries, and physical handoffs.",
        challenges: [
          { number: "01", title: "Payment redirect is not settlement", problem: "A passenger can close checkout or return before the provider has finalized payment.", options: [{ label: "Trust the redirect", verdict: "Rejected", reason: "It reports browser navigation, not a verified payment amount or final provider state." }, { label: "Reconcile provider state", verdict: "Chosen", reason: "The API verifies reference, amount, and provider state before moving the booking forward." }], decision: "Treat provider verification and guarded state transitions as the financial commit point; expire stale invoices only after rechecking status.", tradeoff: "A passenger may wait longer in a pending state while the system protects the seat from premature release.", impact: "Ticket creation follows the confirmed payment path, so the boarding credential reflects the booking record." },
          { number: "02", title: "One fleet, different inventory semantics", problem: "Passenger seats and parcels share capacity resources but are not the same thing to buy or hand over.", decision: "Keep Booking and Shipment separate and link them to common trip, station, and vehicle records.", tradeoff: "Operators navigate different workflows for tickets and parcels instead of one generic order form.", impact: "Each workflow can express its real states without weakening the other’s invariants." },
          { number: "03", title: "Custody needs evidence", problem: "A current shipment status alone does not explain who changed it or what happened at a station.", decision: "Model actionable shipment states and identify durable, company-scoped custody events as the next reliability improvement.", tradeoff: "An append-only event history adds storage and migration work.", impact: "A future audit trail can help teams resolve delayed or disputed handoffs with evidence." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The live product connects passenger sales and operator-led parcel delivery to the same transport network and company-scoped operating records.",
        paragraphs: ["The delivered system provides a public booking path, passenger and staff apps, an operator control plane, payment reconciliation, ticket issuance, and shipment workflows. These are concrete product capabilities visible in the repositories. I have not verified customer counts, revenue, conversion, or time saved, so I do not claim those metrics."],
        cards: [
          { label: "Customer", title: "Book and carry a verifiable ticket", body: "Search, seat selection, checkout, ticket retrieval, and boarding verification connect to shared trip state." },
          { label: "Operator", title: "Run passenger and parcel operations", body: "Schedule services, manage fleet and bookings, and move shipments through operator handoffs." },
          { label: "Platform", title: "Configure multiple transport companies", body: "Plans, roles, tenant settings, and company-scoped records support a shared platform model." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "Measure where the system’s promises slow down or become uncertain, then close the highest-risk operational gaps.",
        paragraphs: ["I would first make shipment assignment checks derive from trusted server-side route, item, and vehicle data, then add an append-only custody event trail with actor, timestamp, company, and evidence. For passenger operations, I would instrument payment-to-ticket latency and seat-conflict recovery. For delivery, I would measure dwell time by station and unresolved exceptions."],
        callout: { label: "Success measures", text: "Seat conflicts recovered · payment-to-ticket time · parcel dwell by station · age of unresolved exceptions." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
  {
    slug: "poolrev",
    company: "PoolRev",
    role: "Bug Fixer · Mid-Level Full Stack Developer",
    period: "Jun 2026 — Jul 2026",
    status: "Live",
    title: "One operating system for pool service, from estimate to collected work",
    detailTitle: "PoolRev — Keep field work, billing, and tenant state in agreement",
    excerpt: "Pool service is a recurring operation: a customer may own several properties, technicians complete work in the field, and billing follows the service actually delivered. PoolRev connects those responsibilities. My contribution focused on repairing high-risk seams in billing, tenant access, and field operations inside an already-live product.",
    meta: [
      { label: "Product", value: "Multi-tenant pool-service operations SaaS" },
      { label: "Users", value: "Owners · office teams · technicians · customers" },
      { label: "Business model", value: "Operator subscriptions + customer payments" },
      { label: "My scope", value: "Billing integrity · tenant boundaries · field workflows" },
    ],
    atAGlance: [
      { number: "01", title: "Treat each property as the operational and billing unit." },
      { number: "02", title: "Carry a service visit through evidence, invoice, and settlement." },
      { number: "03", title: "Make payment recovery consistent across every collection path." },
      { number: "04", title: "Enforce tenant and technician access at trusted boundaries." },
    ],
    scopeNote: "PoolRev was already a live, broad operations platform when I joined. This case study describes the full product system, then focuses my contribution on specific billing, authorization, and field-operation fixes; it does not claim I designed or built the entire platform.",
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "A pool-service business runs on recurring visits, but the system must account for the right property, technician, service evidence, invoice, and payment each time.",
        paragraphs: [
          "PoolRev gives a pool-service operator one workspace for customer and property records, estimates, recurring service plans, technician routes, work orders, billing, reporting, and customer communication. Office teams manage the business from a web app; technicians use a Capacitor mobile app in the field; customers interact through quote, invoice, and service-report pages.",
          "The product’s core promise is operational continuity. A quote can become scheduled work; a technician records what happened; that service can create a property-scoped invoice; and payment, refund, pause, or retry state remains visible to the operator. GoHighLevel supports CRM and pipeline workflows, Stripe handles customer payments and PoolRev subscriptions on separate paths, and phone, email, storage, and optional AI features connect at explicit integration boundaries.",
          "I joined for a short contract as a mid-level full-stack bug fixer on the live platform. I traced failures across UI, database rules, Edge Functions, background billing, and the field app, then repaired the specific seam rather than treating each visible symptom as an isolated screen bug."
        ],
        cards: [
          { label: "Business owner", title: "Desktop operations", body: "Review customer and property health, estimates, routes, daily action queues, invoices, collections, reports, and account settings." },
          { label: "Field technician", title: "Mobile service execution", body: "See assigned stops, access permitted customer details, record readings and photos, complete work, and sync queued changes when connectivity returns." },
          { label: "Customer", title: "Public service touchpoints", body: "Review and accept a quote, view or pay an invoice, and receive service information without needing the operator’s internal workspace." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "In a live operations product, a workflow is only correct when all of its surfaces agree on what happened.",
        paragraphs: [
          "A customer can represent a household or property manager with several pools. Each property can have its own service schedule, rate, credits, invoice history, and pause state. If the system stores billing decisions only at customer level, pausing one pool can accidentally interrupt another, or a secondary address can inherit a rate that was never agreed for it.",
          "Service completion and billing also run on different clocks. A technician may finish while offline; a scheduled job may catch up later; a payment provider may call back after the customer has left checkout. If UI status, invoice state, payment events, and background work each resolve those events differently, operators see stale failures, duplicate work, or a refund that appears to have vanished.",
          "Finally, the app is multi-tenant and role-based. A technician needs enough property information to do assigned work, while tenant boundaries must prevent one company’s staff or customer data from appearing in another company’s workspace. Those rules need to hold in the database and server-side actions, not only in the screens."
        ],
        cards: [
          { label: "Revenue risk", title: "Service and money drift apart", body: "A payment can succeed while a failed/overdue badge remains, or an automated invoice can be created twice when concurrent screens race." },
          { label: "Customer risk", title: "One customer, multiple billing realities", body: "A property manager needs independent service and billing decisions per address, with an aggregate view that does not erase property-level truth." },
          { label: "Trust boundary", title: "A role check is not a tenant check", body: "An admin role alone does not prove the requested technician, customer, property, or operation belongs to that caller’s tenant." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "I fixed the shared state transition or ownership rule behind the symptom, so the same invariant held across screens and automation.",
        decisions: [
          { number: "01", title: "Make property the billing unit", problem: "One customer record can represent several pools, but a rate, pause, credit, or invoice may belong to only one property.", decision: "Carry property scope through recurring billing actions and preserve separate property billing state while the customer view aggregates balances for the operator.", tradeoff: "More explicit scope in forms, queries, and mutations; simpler-to-explain invoices and safer independent service decisions for each address.", impact: "An operator can pause or change the billing context for one property without silently changing the others." },
          { number: "02", title: "Resolve payment recovery through one shared rule", problem: "Stripe, manual payment, retry, and applied credit paths could settle money while leaving a customer marked failed or overdue.", decision: "Use a shared failed-state resolver: clear failure state only after the relevant settlement condition is met and no open invoice remains; do not implicitly reactivate paused, suspended, or cancelled accounts.", tradeoff: "Every settlement path must call the same domain rule, and partial payment remains distinct from full resolution.", impact: "The financial record, customer status, and collections queues can reflect the same outcome after a payment or retry." },
          { number: "03", title: "Let the database arbitrate concurrent auto-creation", problem: "Filter-cleaning and batch-invoice screens could both pass a check-then-insert test and create duplicate work orders or draft invoices.", decision: "Assign deterministic deduplication keys, enforce them with unique database indexes, and use idempotent inserts that reread the winning record after a conflict.", tradeoff: "Automation needs a stable identity for the work it creates, and callers must handle the already-created path.", impact: "Concurrent page loads converge on one persisted work order or invoice instead of relying on timing luck." },
          { number: "04", title: "Bind authorization to the data being changed", problem: "A global admin role did not establish that a technician ID in a request belonged to the caller’s company; broad operations-table access could expose or change sensitive state.", decision: "Compare caller and target tenant context in privileged Edge Functions and narrow row-level policies by role and tenant for operational tables.", tradeoff: "More explicit authorization checks and policy tests at each trusted boundary.", impact: "Cross-tenant technician changes are rejected, and technicians cannot read or mutate admin-only operational records." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "Web, mobile, and public experiences share a Supabase-backed product core, with Edge Functions and scheduled workers owning privileged actions and external side effects.",
        paragraphs: [
          "The operator interface is a React, Vite, and TypeScript app. The field app uses the same product data from a Capacitor mobile surface and has local caching and an offline write queue for field work. Customer quote, invoice, and service-report pages expose carefully scoped public journeys rather than the operator console.",
          "Supabase provides authentication, PostgreSQL, row-level security, storage, Realtime, and Edge Functions. Direct data access is governed by tenant and role policies; privileged billing, payment webhooks, CRM/phone actions, and other server-side work pass through Edge Functions. Cron and retry workers handle invoice generation, reminders, payment recovery, and dunning so a browser session is not responsible for completing the business process.",
          "Two Stripe roles must remain distinct: Stripe Connect processes an operator’s charges to their customers; a separate Stripe platform path bills the operator for PoolRev SaaS access. QuickBooks is an alternative tenant billing path for customer imports and invoice push, with payment tracked through QuickBooks rather than a direct PoolRev card charge. GoHighLevel provides selected CRM and pipeline synchronization, while Telnyx and configured email/SMS providers connect at separate operational edges. Optional AI and prospecting modules extend the system without becoming part of the critical service-to-payment path."
        ],
        cards: [
          { label: "Clients", title: "Three different jobs", body: "Desktop operators manage the business; mobile technicians execute assigned work; public pages let customers review quotes, invoices, and service information." },
          { label: "Data and trust", title: "Supabase + PostgreSQL + RLS", body: "Canonical customer, property, route, work, invoice, and payment state is persisted with tenant-aware database access; sensitive operations use server-side checks." },
          { label: "Automation", title: "Edge Functions + cron/retry workers", body: "Webhooks and background tasks reconcile invoice, payment, reminder, CRM, and communication events after the original user interaction ends." },
          { label: "External systems", title: "Payment rails, accounting, and channels", body: "Stripe Connect for customer card charges; platform Stripe for PoolRev subscriptions; QuickBooks for tenant imports and invoice push; GHL for CRM; Telnyx and configured providers for communications." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "The system connects acquisition, field execution, and money movement without treating them as separate products.",
        flows: [
          { id: "A", title: "Estimate → service → invoice → settlement", summary: "A customer commitment becomes work the operator can complete and reconcile.", steps: ["Operator creates an estimate for a customer and property", "Customer reviews the scoped public quote and accepts", "Office schedules a route stop or work order", "Technician records service, readings, and supporting photos", "Completion creates the appropriate service/billing event", "Property billing rules determine draft/send/charge behavior", "The configured processor updates invoice state: Stripe Connect for card collection, or QuickBooks for invoice push and external collection"], body: "The customer and property are related but not interchangeable. Work completion supplies the operational event; tenant defaults and property-level overrides determine the billing behavior; the payment integration reports settlement separately from the initial checkout interaction.", callout: "A return from checkout is not settlement. Keep invoice and customer status pending until the verified payment path resolves." },
          { id: "B", title: "Multiple pools → independent billing decisions", summary: "A customer-level summary can aggregate without collapsing property-level ownership.", steps: ["Customer profile links one or more service properties", "Each property keeps its service and billing configuration", "Operator pauses or updates only the intended property", "Invoices, credits, and payment history remain property-scoped", "Customer summary aggregates what the operator needs to review"], body: "This is why the property selector in billing actions matters: the product relationship can remain one customer while schedules, charges, and pauses differ by pool. The trade-off is deliberate data and UI scope in exchange for correct operational decisions.", callout: "Never apply one property’s rate or collected credit to a different property just because both share a customer record." },
          { id: "C", title: "Repeated trigger → one durable record", summary: "List loads and cron retries must not multiply business work.", steps: ["A screen or scheduled process detects a missing work order or draft invoice", "It derives a deterministic key from the business period and target record", "The database unique constraint arbitrates concurrent inserts", "An idempotent writer ignores the duplicate conflict", "The losing caller rereads and continues with the persisted record"], body: "The race was structural: two callers could both observe ‘missing’ before either wrote. The fix moves the final decision to the database, where concurrency is serialized by the unique key rather than by client timing.", callout: "Retry safely by stable business identity; do not create a new key each time the same job is retried." },
          { id: "D", title: "Technician sign-in → scoped field work", summary: "A mobile role sees only the work and customer information needed for its tenant and assignment.", steps: ["User signs in and resolves their tenant and role", "Mobile route data is filtered to authorized assigned work", "Sensitive customer/property fields follow capability and route scope", "Offline mutations queue against the same authorized work context", "Server and RLS checks validate the mutation when it syncs"], body: "The mobile interface is not the security boundary. Caller/target tenant checks and least-privilege policies keep unauthorized IDs from turning into cross-company access.", callout: "On sign-out, clear local and in-memory tenant data so a later session cannot momentarily display the previous workspace." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "The hardest work was making asynchronous and multi-tenant state legible to the operator without weakening financial or access guarantees.",
        challenges: [
          { number: "01", title: "A settled invoice with a failed customer badge", problem: "Payment succeeded, but different collection paths could leave stale failed/overdue status and keep the customer in a recovery queue.", options: [{ label: "Patch each screen separately", verdict: "Rejected", reason: "The same defect could return through a webhook, manual payment, retry, card-on-file charge, or account credit." }, { label: "Centralize the transition rule", verdict: "Chosen", reason: "One resolver applies the same settlement condition across the paths that can clear financial failure." }], decision: "Resolve status only when settlement is complete and remaining open invoices are considered; preserve pause, suspension, and cancellation as separate lifecycle states.", tradeoff: "A shared helper adds a dependency across payment handlers and needs careful partial-payment handling.", impact: "The status shown in billing and collections can recover when the underlying money state actually recovers." },
          { number: "02", title: "Correctness under parallel reads", problem: "Two screens could both auto-create the same business record after reading that it did not yet exist.", decision: "Make record identity deterministic and let a unique constraint plus conflict-safe upsert define the single winner.", tradeoff: "A database migration and stable dedupe-key contract are required; callers must reread after a conflict.", impact: "Concurrent access and retries converge instead of producing duplicate invoices or work orders." },
          { number: "03", title: "One customer's pools are not one billing account", problem: "Customer-level settings made it easy to pause or price all properties when the operator intended to act on just one.", decision: "Carry property_id through pause and billing operations, then aggregate only at the customer summary layer.", tradeoff: "More scope-aware reads and controls; operators need to choose the exact pool when acting.", impact: "Independent properties can continue or pause service without changing sibling properties' billing." },
          { number: "04", title: "Global role versus least privilege", problem: "An admin role without a tenant match can target another company’s technician; a broad table policy can reveal admin state to technicians.", decision: "Add caller-to-target tenant checks and tighten RLS permissions by operation and role.", tradeoff: "The same access decision needs both correct server policy and tests for legitimate and foreign-tenant cases.", impact: "Unauthorized cross-tenant edits and reads are blocked at the boundary, not hidden by presentation." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The work made high-risk operator states more coherent across billing, tenant access, and field operations.",
        paragraphs: [
          "The specific delivered changes include property-scoped billing pauses, shared payment-state recovery, refund entries in invoice payment history, duplicate guards for auto-created invoices and work orders, tenant checks for technician-management actions, and least-privilege access for operational tables. Related fixes made paused accounts consistently ineligible for invoice/charge paths and kept certain service completion and billing events connected.",
          "For an operator, these details affect everyday decisions: whether a charge actually succeeded, whether a refund is visible, which pool is paused, whether a technician can see a record, and whether a repeated job creates new work. The repository and change history support these shipped capabilities; I do not have verified revenue, customer-count, support-volume, or time-saved metrics to claim."
        ],
        cards: [
          { label: "Money state", title: "Show the net story", body: "Payment and refund events are visible together, while failed/overdue status follows the resolved invoice state." },
          { label: "Operator control", title: "Act on one property at a time", body: "Multi-property customers keep property-specific service and billing decisions, with a customer-level summary for oversight." },
          { label: "Data boundary", title: "Keep tenant and role rules enforced", body: "Technician and operations access is checked against tenant ownership and permitted action, including beyond the visible UI." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "After correcting state transitions, make it easier to see where a workflow is waiting and why.",
        paragraphs: [
          "I would add an operator-facing reconciliation view that joins invoice events, provider webhooks, retry attempts, refund totals, and the final customer/property state. That would turn ‘why is this still overdue?’ into a traceable answer rather than another support investigation.",
          "For field operations, I would make queued mobile writes and their replay results visible in a persistent sync surface, then instrument completion-to-invoice latency and duplicate-conflict counts. I would also keep a tenant/role test matrix around every new Edge Function and RLS policy so product expansion preserves the same boundary."
        ],
        callout: { label: "Signals I would track", text: "Payment-to-status reconciliation time · refunds with unresolved invoice state · duplicate-create conflicts · property-scope correction rate · offline work waiting to sync · cross-tenant authorization denials." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
  {
    slug: "govihari",
    company: "Govihari",
    role: "Full Stack Mobile Engineer · Contract",
    status: "Delivered · awaiting live release",
    title: "River-boat ticketing with calm boarding as the outcome",
    detailTitle: "Govihari — Protecting fixed-capacity boat bookings",
    excerpt: "A passenger booking is only complete when the boat has capacity, the payment is verified, the ticket is retrievable, and operators can see the same booking state.",
    meta: [
      { label: "Product", value: "River-boat reservations + operator dashboard" },
      { label: "Users", value: "Travelers · boat operators" },
      { label: "Commercial model", value: "Paid trips + selected add-ons" },
      { label: "Status", value: "Delivered · awaiting live release" },
    ],
    productLinks: [
      { label: "Watch product walkthrough", url: "https://www.youtube.com/watch?v=zl4e_pjz3S8&t=12s" },
    ],
    storySections: [
      {
        title: "The passenger booking journey",
        intro: "Govihari connects a traveler’s choices to boat capacity, a complete fare, payment, and a boarding ticket. I owned the customer booking journey across the mobile app and the services it depends on.",
        bullets: [
          "Built the flow from date and boat selection through passenger details, meals and transport add-ons, fare review, Razorpay checkout, and ticket access.",
          "Kept user, boat, booking, and pricing state in separate providers so each screen could use the same selections without turning the app into one shared, hard-to-reason-about state object.",
          "Loaded boat, meal, and transport catalogs concurrently, so customers could explore options without waiting for a chain of sequential requests.",
          "Fetched boat details and its price section in parallel, then mapped both responses into the booking and pricing state used by later steps.",
          "Limited selectable dates to tomorrow through the next 30 days, matching the product’s configured booking window.",
          "Required at least one adult and validated passenger name, age, and gender before letting the customer continue to add-ons.",
          "Kept adult and child counts synchronized with pricing state, so changing the passenger group recalculated the displayed fare.",
          "Returned only active boats with seats available from a compact mobile catalog endpoint, avoiding admin-only data in the customer feed.",
          "Balanced inventory freshness with request volume through periodic refresh and pull-to-refresh instead of refetching on every screen interaction.",
          "Centralized adult and child fares, transport, meals, platform fee, GST, insurance, and guide charges in pricing state and showed the breakdown before checkout.",
          "Loaded meal and transport choices from backend catalogs and showed explicit empty states when an option was unavailable.",
          "Disabled payment while checkout was active and presented cancellation and failure as distinct outcomes, preventing a double submit and helping the user understand what happened.",
          "After checkout succeeded, cleared the local booking draft, refreshed boat inventory, and opened the boarding-pass screen so the next action matched the confirmed booking.",
          "Restored saved phone and user context on launch to reduce repeat sign-in friction for returning travelers.",
          "Registered the current device’s FCM token only after Firebase phone verification, associating push delivery with the verified phone record.",
          "Separated upcoming bookings from past or cancelled trips and hid boarding-pass access for cancelled bookings.",
          "Used a compact booking-history response with booking ID, boat, date, passenger count, and lead passenger details, rather than loading the full booking for each list row.",
          "Generated ticket PDFs on the server from the saved booking, then handled device storage, Android permission differences, opening, and retry in the app.",
        ],
      },
      {
        title: "Payment, booking state, and recovery",
        intro: "A checkout return is not proof that money was captured or that the booking is valid. I kept payment verification and booking persistence on the backend so failures leave a clear state to recover from.",
        bullets: [
          "Created Razorpay orders through the backend before opening native checkout, keeping order creation tied to server-owned booking rules.",
          "Verified Razorpay’s HMAC signature on the server from the returned order and payment IDs before accepting the booking request.",
          "Fetched payment status directly from Razorpay and required a captured payment before confirming the booking.",
          "Compared the captured payment amount with the Razorpay order amount before writing a booking, rejecting mismatched totals.",
          "Persisted the booking in a MongoDB transaction after gateway checks; signature, status, amount, or booking-data failures abort the write.",
          "Rate-limited payment verification to constrain repeated attempts against the endpoint.",
          "Generated the booking reference when persisting the record and indexed lookup paths by booking ID, phone, boat, and date for customer recovery and operator use.",
          "Saved the passenger roster and selected price breakdown with the booking so tickets and operator views use the exact purchased party and add-ons.",
          "Kept mobile booking history projected to the fields the list needs instead of returning every booking detail.",
          "Prevented cancellation from applying the same state transition twice by checking whether the booking was already cancelled.",
          "Kept cancellation separate from refund settlement: customer and dashboard cancellations record different refund states, and staff cancellations remain marked as not disbursed until handled.",
          "Checked that a payment was captured and the refund amount was positive before requesting a Razorpay refund.",
        ],
      },
      {
        title: "Operator and admin workflows",
        intro: "The passenger app and operator dashboard depend on the same current boats, prices, and booking records. I kept operational configuration server-managed and made dashboard queries fit their actual jobs.",
        bullets: [
          "Kept boat, meal, transport, and common-fee configuration in backend-managed data so app options can change without a mobile release.",
          "Whitelisted price fields before dynamic MongoDB updates, limiting the pricing endpoint to known fare inputs.",
          "Modeled boat capacity, available seats, active state, schedule, amenities, safety features, and pricing for both customer discovery and operator workflows.",
          "Separated customer catalog queries from admin catalog queries, filtering unavailable boats and inactive meal or transport options out of customer selection.",
          "Paginated and projected admin boat and pricing lists to keep each response bounded to fields the view needs.",
          "Built dashboard views for today’s bookings, cancellations, insurance, tour-guide bookings, and boat-level summaries.",
          "Used one MongoDB $facet aggregation for active-booking and cancellation counters, so related dashboard counts come from one query.",
          "Aggregated boat occupancy, monthly bookings, revenue, and cancelled amounts for operational charts.",
          "Kept passenger and meal details in the booking record so reports can derive party counts and meal mix by boat.",
          "Added confirmation dialogs before destructive dashboard actions such as cancelling a booking or changing a boat’s status.",
          "Applied shared CORS configuration, Helmet security headers, and response compression across API routes.",
        ],
      },
      {
        title: "Product decisions and their impact",
        intro: "The product promise depends on several systems agreeing: the fare shown before checkout, the amount captured, the seats assigned, and the ticket an operator scans at boarding.",
        bullets: [
          "Kept guest checkout because a one-off river trip should not require a full account; paired it with phone and booking-reference lookup so lower signup friction still has a recovery path.",
          "Let the app preview the changing fare for a responsive flow, then recalculated and checked the amount on the server; this keeps the interaction quick without trusting a client-submitted total.",
          "Used a short-lived booking record to bridge checkout, then made the worker’s conditional seat decrement the final capacity guard inside a MongoDB transaction; the remaining trade-off is that initial hold creation is not itself atomic and needs stronger reservation semantics.",
          "Made Razorpay signature, provider status, and amount checks prerequisites for booking persistence; the extra round trip can leave a customer waiting, but it prevents a client return screen from becoming financial proof.",
          "Stored passenger roster and purchased price breakdown with the booking so the generated ticket and operator view reflect the same transaction even if catalog prices change later.",
          "Kept cancellation and refund as separate states because recording a cancellation does not prove money was returned; staff can distinguish a pending refund from a completed settlement.",
          "Delivered a connected passenger app, backend, and operator dashboard for discovery, checkout, ticket retrieval, and booking operations. The project is delivered and awaiting live release; verified usage or revenue results were not available to claim.",
        ],
      },
    ],
    atAGlance: [
      { number: "01", title: "Let guests book without creating a full account." },
      { number: "02", title: "Recalculate price and capacity on the server." },
      { number: "03", title: "Treat Razorpay verification as the payment authority." },
      { number: "04", title: "Make ticket and cancellation states operationally visible." },
    ],
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "A mobile-first boat reservation experience connected to an operator dashboard and booking backend.",
        paragraphs: [
          "Travelers browse boats and departure dates, select passenger counts and optional services, pay, and receive a ticket they can retrieve for boarding. Phone number and booking details support guest recovery. Operators manage boats, schedules, prices, bookings, meals, transportation add-ons, and revenue views from a web dashboard.",
          "The repository pairs a React Native app with an Express/MongoDB backend, Razorpay, a PDF ticket path, Firebase messaging, and RabbitMQ worker processing. My role was Full Stack Mobile Engineer on a contract project; I worked across the passenger experience and the backend workflows it depended on."
        ],
        cards: [
          { label: "Traveler", title: "Guest booking", body: "Choose a boat and date, enter guest details, select available add-ons, pay, and retrieve a ticket." },
          { label: "Operator", title: "Admin dashboard", body: "Manage boats, transport, meals, fares, schedules, bookings, cancellations, and revenue reporting." },
          { label: "Platform", title: "Booking services", body: "Express routes and MongoDB records connect capacity, Razorpay payment, background processing, ticket generation, and push." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "Fixed boat capacity makes payment uncertainty a physical operations problem: the same passenger count cannot be promised twice.",
        paragraphs: [
          "Travelers need to understand the trip price before payment, including meals and transport options. Operators need capacity and bookings to agree with what passengers purchased. A payment can succeed even when the app loses its response, and a cancellation may need refund follow-up after the customer has left the checkout screen.",
          "Guest checkout reduces signup friction, but it also means the system must provide another dependable recovery path. The booking reference, phone number, payment state, ticket, and cancellation record need to remain connected."
        ],
        cards: [
          { title: "Capacity race", body: "Two requests can observe the same remaining seats before either creates a booking." },
          { title: "Money-state ambiguity", body: "A dropped app response cannot tell the operator whether Razorpay captured the payment." },
          { title: "Recovery without an account", body: "A guest still needs to find a ticket or understand a cancellation later." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "Keep guest access simple, but place price, payment, and capacity decisions on the server.",
        decisions: [
          { number: "01", title: "Guest checkout with a recovery key", problem: "A mandatory full account can add friction to an occasional trip purchase.", decision: "Allow guest booking and use phone number plus booking reference for later lookup.", tradeoff: "Recovery depends on the traveler retaining accurate booking details and phone access.", impact: "Passengers can complete the trip purchase without first creating a full profile." },
          { number: "02", title: "Use a temporary booking record, then confirm capacity", problem: "Available capacity can change while a traveler is completing checkout.", decision: "The repository creates temporary bookings with expiry and the worker conditionally decrements available seats inside a MongoDB transaction before finalizing queued booking work.", tradeoff: "There are separate hold and worker paths to reconcile; an availability read followed by a temporary insert is not itself an atomic lock.", impact: "The booking flow has a bounded hold and a database-side conditional capacity guard; race behavior still deserves explicit concurrency testing." },
          { number: "03", title: "Verify Razorpay on the backend", problem: "A success screen or client return can be replayed, forged, or interrupted.", decision: "Validate the payment signature, fetch provider payment/order status, and compare the server-side booking amount before confirmation.", tradeoff: "The app waits on a server/provider round trip rather than trusting local checkout state.", impact: "The payment record and ticket follow the provider-verified result." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "The app and dashboard share an Express API; booking state flows through MongoDB, Razorpay, RabbitMQ workers, ticket generation, and Firebase push.",
        paragraphs: ["The asynchronous path separates booking and refund follow-up from the passenger’s immediate interaction. A booking worker processes queued work and performs the capacity update within a database session. PDFKit/Puppeteer and templates generate ticket artifacts; Firebase messaging delivers device notifications."],
        cards: [
          { label: "Clients", title: "React Native + React dashboard", body: "The mobile experience drives trip selection, add-ons, checkout, ticket, and booking lookup; the dashboard owns boat, fare, schedule, and booking operations." },
          { label: "Backend", title: "Express + MongoDB", body: "Booking, guest recovery, capacity, payment, cancellation, and reporting records." },
          { label: "Integrations", title: "Razorpay · RabbitMQ · Firebase", body: "Provider verification, queued booking/refund processing, PDF ticket delivery, and push notifications." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "The system joins passenger choices to capacity and revenue records instead of stopping at checkout success.",
        flows: [
          { id: "A", title: "Trip → payment → ticket", summary: "A purchase becomes a boat manifest entry and retrievable ticket.", steps: ["App loads boats and departures", "Traveler selects date, passenger count, and extras", "Server recalculates the amount and begins booking/payment work", "Razorpay signature and provider status are verified", "Worker confirms available capacity and booking state", "Ticket is generated and returned for boarding"], body: "The phone can update its displayed total as options change, while the server recomputes the final amount before payment. The booking record remains the source of truth after the app returns from checkout.", callout: "When provider state is uncertain, do not infer failure from the missing app response; reconcile payment before releasing the booking." },
          { id: "B", title: "Guest recovery", summary: "A traveler can return to a booking without creating a profile first.", steps: ["Traveler enters phone or booking reference", "API finds the matching booking", "App retrieves ticket and current status", "Operator dashboard sees the same booking record"], body: "This keeps low-friction purchase compatible with later access to ticket and cancellation information." },
          { id: "C", title: "Cancellation → refund follow-up", summary: "A cancellation records business state and leaves asynchronous work visible.", steps: ["Customer or operator requests cancellation", "Backend applies time-to-departure policy", "Booking state and payment record are updated", "Retryable refund work is sent to the queue", "Operator can inspect the resulting booking state"], body: "The repository includes retry and worker paths for payment reversal; a refund request is not represented as settled until the provider outcome is known." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "The useful distinction is between what the app can preview and what the backend can guarantee.",
        challenges: [
          { number: "01", title: "A temporary hold is not an atomic lock", problem: "The seat service reads aggregate availability and then writes a temporary booking; another request can race between those operations.", decision: "Use an expiring pending record for the checkout window and a conditional capacity decrement inside the worker transaction as the final guard.", tradeoff: "The system has two related inventory mechanisms that must stay reconciled, and expiry behavior needs monitoring.", impact: "The worker does not decrement a boat whose availableSeats counter is already zero; the remaining improvement is to make initial holds atomic as well." },
          { number: "02", title: "Payment can outlive the client session", problem: "Razorpay may settle after the app disconnects or returns late.", decision: "Verify provider signature and fetch server-side payment/order state before treating the booking as paid.", tradeoff: "The customer may see a pending state while the server resolves the provider outcome.", impact: "A lost redirect is not mistaken for a failed charge or a confirmed ticket." },
          { number: "03", title: "Add-ons must price the same way twice", problem: "Client totals and server totals can diverge as meals or transport options change.", decision: "Show immediate client-side totals for responsiveness, then recalculate the final amount server-side.", tradeoff: "The server can reject a stale or mismatched amount at checkout.", impact: "The charged amount is grounded in backend pricing rather than trusting a client-submitted total." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The delivered project links guest purchase, fixed capacity, payment verification, ticket generation, cancellation, and operator reporting.",
        paragraphs: ["Govihari was delivered with a passenger booking app, an admin dashboard, and backend flows for boats, add-ons, payment, booking lookup, tickets, push, and cancellation. The system creates a path from trip discovery to an operator-visible booking. I do not have verified volume, revenue, or conversion numbers to report."],
        cards: [
          { title: "For travelers", body: "Guest booking with add-ons, Razorpay checkout, booking recovery, and ticket access." },
          { title: "For operators", body: "Boat, schedule, fare, booking, cancellation, and revenue workflows in one dashboard." },
          { title: "For the product", body: "A defined server-side payment and capacity path with asynchronous processing and notification integrations." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "Close the hold race and make payment/refund uncertainty measurable for the operator.",
        paragraphs: ["I would replace the read-then-create temporary hold with one atomic conditional reservation, then make expiry cleanup and worker retries observable. I would add reconciliation for the temporary booking and availableSeats counter, and show operators a clear pending-refund queue with provider status and age."],
        callout: { label: "Next success measures", text: "Hold conflicts by departure · expired holds reclaimed · payment-to-ticket time · refund completion age." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
  {
    slug: "legato",
    company: "Legato Networks",
    role: "Full Stack Developer · Full-time",
    period: "Jul 2025 — Mar 2026",
    status: "Live",
    title: "Helping musicians find the right people nearby",
    detailTitle: "Legato — Turning musician discovery into collaboration",
    excerpt: "A musician network needs more than profiles. Discovery, location, skills, social boundaries, messaging, and safety have to work together before a useful collaboration can begin.",
    meta: [
      { label: "Product", value: "Musician discovery + collaboration network" },
      { label: "Users", value: "Musicians building local and remote connections" },
      { label: "Commercial model", value: "Not verified in repository" },
      { label: "Status", value: "Live" },
    ],
    productLinks: [
      { label: "iOS app · App Store", url: "https://apps.apple.com/us/app/legato-networks/id6670702062" },
      { label: "Android app · Google Play", url: "https://play.google.com/store/apps/details?id=com.legato&hl=en-US" },
    ],
    storySections: [
  {
    "bullets": [
      "Worked as a core mobile engineer in a small team (founder plus 2–3 engineers) for about a year, owning main app features end to end and fixing backend issues where the app needed them, because a small team cannot wait for hand-offs; cost was switching context often, benefit was ideas reaching real users fast.",
      "Built Legato as a mobile-only app for musicians to find collaborators nearby instead of a generic social feed or a website first, because local discovery is the whole promise; cost was skipping web in v1, benefit was one clear thing done well.",
      "Picked Expo managed workflow with EAS builds over bare React Native, because iOS and Android had to come from one codebase without hand-maintaining native folders; cost was Expo plugin limits, benefit was fast builds for both stores.",
      "Kept the app portrait-only with Hermes and the new architecture on, because music discovery is a one-handed phone activity; cost was giving up tablet layouts, benefit was focused screens and modern speed."
    ],
    "title": "Product and app shape"
  },
  {
    "bullets": [
      "Kept the server layered as Routes → Controllers → Services → Models, because mixing web, rules, and database code makes bugs hard to find; cost was more folders, benefit was changing search or follow logic without touching routes.",
      "Organised backend work into feature folders (search, follow, block, chat, moderation, notifications, storage), because each feature has its own rules; cost was more places to look when debugging, benefit was owning one feature without reading the whole server.",
      "Chose PostgreSQL with PostGIS and Sequelize over MongoDB, because profiles, skills, follows, and location search are relational and geographic; cost was ORM and migration work, benefit was real radius queries inside the database instead of filtering later in app code.",
      "Validated every environment setting with Joi at startup, collecting all errors first and exiting if any fail, because a missing secret should fail loudly at boot, not silently for users; cost was one missing key stops the server, benefit was clear startup errors.",
      "Made some providers optional (Google, Apple, Firebase, OpenAI warn when missing) while giving storage unsafe local defaults (MinIO admin keys, us-east-1, legato-uploads) and defaulting moderation to simple rules, because local development must boot without every vendor key; cost was defaults that can hide a missing production secret, benefit was laptops running the app with partial setup.",
      "Turned API docs (Swagger/Redoc) off in production so they return 404 there, because public docs in prod help attackers; cost was harder prod debugging, benefit was a smaller attack surface.",
      "Allowed only configured origins through CORS with credentials on, because a mobile app plus local tools need trusted origins per environment; cost was origin lists to maintain per env, benefit was browser/local calls working without opening CORS to everyone.",
      "Ran migrations automatically on every boot from a short hand-picked list, with a tracker table that records names but never checksums content, because the schema must be current when containers start; cost was new migrations needing manual addition to the list (status scan and runner disagree) and no detection of edited old files, benefit was no forgotten manual migrate step.",
      "Kept a destructive DB_FORCE_SYNC path (drop and recreate in dependency order) behind an explicit env flag with only a console warning, because resetting a local database sometimes is the fastest fix; cost was one env mistake away from data loss, benefit was instant local resets when deliberately chosen.",
      "Clamped pagination to page ≥1 and limit 1–100 (default 20) with a sort-direction whitelist, while leaving sort field open and running a separate count query, because unbounded lists can kill a query; cost was two queries per page and a duplicate simpler pagination helper elsewhere with different limits, benefit was predictable response sizes.",
      "Generated prefixed, human-readable IDs with a confusable-free nanoid alphabet (15 chars, usr_, skl_, …) and disabled Better Auth's own ID generation, because support and logs should show which kind of record an ID is without look-alike characters; cost was every ID generation logging to console and unknown prefixes falling back to raw words, benefit was IDs that are short, sortable by eye, and safe to read aloud.",
      "Switched start/dev scripts to Bun while keeping Express, because Bun felt faster locally with the same code; cost was runtime differences to watch (one util even uses ESM export inside a CommonJS codebase), benefit was quicker everyday runs.",
      "Added a simple /isAlive health check (database plus notification config) instead of the richer /health described in docs, because a small team needs a deploy signal now; cost was shallow health detail, benefit was load balancers and scripts getting a clear up/down answer."
    ],
    "title": "Backend basics"
  },
  {
    "bullets": [
      "Used Better Auth for email/password (minimum 8 characters, auto sign-in) instead of hand-rolling JWT login, because auth bugs are expensive; cost was vendor lock-in, benefit was a secure baseline shipped quickly. (Old custom JWT code still sits in the repo from before.)",
      "Enabled Google sign-in only when its client id/secret exist, warned otherwise, and requested birthdate scope, because the app must boot without Google setup yet onboarding needs real age; cost was partial-config confusion and six defensive birthdate field shapes to parse, benefit was graceful boot plus correct ages from Google instead of typed guesses.",
      "Enabled Apple sign-in the same conditional way with its five keys, because iPhone users expect one-tap join; cost was painful certificate and key setup, benefit was native Apple login without blocking Android or local development.",
      "Sent email OTP only for password-reset types and silently sent nothing for other OTP types, because reset was the only finished flow; cost was sign-up verification would silently no-op if used, benefit was a working forgot-password path without SMS cost per message.",
      "Trusted legato:// deep-link origins in auth, because mobile sign-in returns into the app rather than a browser page; cost was per-environment origin care, benefit was Google/Apple callbacks landing back inside Legato.",
      "Auto-created the linked profile, a Stream Chat user, and initial skills through a registration hook that throws on failure to prevent zombie accounts, and repeated the same provisioning lazily in auth middleware with 3 retries (500ms apart) for the race where the first request beats the hook; cost was two provisioning paths to keep in sync, benefit was new users never landing in the app as empty shells.",
      "Kept legacy login paths alive during the Better Auth migration — middleware shaped like the old JWT (decodedUser with name/email/userId), an old Firebase /login with hardcoded config, and even an unauthenticated test-token endpoint — because deleting working login during a switch risks locking out beta users; cost was credentials in source, a standing bypass in any environment where it mounts, and a legacy JWT secret read from the wrong config key, benefit was no big-bang auth cutover.",
      "Stored the session in SecureStore with a fixed key prefix, wiped both new-prefixed and legacy unprefixed keys (10 names) on logout, and forced sign-out on any session-read error, because a corrupted stored session is worse than a fresh login; cost was surprising logouts and forever-maintained key lists, benefit was clean devices after logout across app upgrades."
    ],
    "title": "Sign-in and joining"
  },
  {
    "bullets": [
      "Built profiles around stage name, skills, location, and embedded YouTube/Spotify work instead of a plain bio, because musicians judge music, not paragraphs; cost was embed/link upkeep, benefit was profiles showing talent at a glance.",
      "Let users create skills by name (title-cased, case-insensitive find-or-create) instead of only picking from a seeded list, because real instruments and styles appear faster than admins can seed them; cost was organic catalog growth and near-duplicates to tidy later, benefit was search working for niche skills from day one.",
      "Kept exactly one \"talent\" per user as a skill of type talent at level 5, replaced transactionally (delete old, insert new), because the profile headline should be one clear strength; cost was losing talent history on change, benefit was clean profile presentation without a separate talent table.",
      "Whitelisted profile updates by stripping protected fields (email, uid, provider, push token), moderating text fields, computing age (invalid ages stay null instead of throwing), writing PostGIS location, and deleting skills from the payload so skills are only changed through the skills endpoint; cost was silently dropped fields confusing API callers, benefit was clients never overwriting identity fields or splitting skill truth in two places.",
      "Kept one YouTube link, one Spotify link, and single style/instrument rows per user by destroying then recreating on each save, because profiles show one each and old rows would clutter; cost was no link history, benefit was simple predictable profile rendering (one legacy bug crept in where instrument save writes a Style row).",
      "Uploaded a new avatar first and deleted old sizes only after success (only for non-URL filenames, per-size errors as warnings), because deleting first can leave a user with no photo if upload fails; cost was possible orphaned files, benefit was never losing the current avatar to a failed update.",
      "Resized images into 300/800/original sizes (cover-crop, centred, original capped at 2400px) at JPEG quality 100 and never actually used the defined small size, because feeds need cheap renditions; cost was \"compression\" saving less than promised and 3× storage per avatar, benefit was fast profiles/chats with a simple fixed pipeline.",
      "Used one S3 code path for local MinIO and production AWS by setting the custom endpoint and path-style only outside production, with a keep-alive SSL agent in containers, because developers should not need AWS locally; cost was environment-branching bugs, benefit was cheap local storage and native S3 in prod.",
      "Saved uploads through one universal function with timestamped filenames, because collision-free names prevent overwriting another user's photo; cost was unreadable filenames, benefit was safe parallel uploads without a name registry."
    ],
    "title": "Music profile and skills"
  },
  {
    "bullets": [
      "Stored \"open to collaborate/jam/teach/learn/join a band\" as fast boolean flags plus a JSON details column, because discovery needs instant filtering and rich preferences together; cost was keeping two representations consistent, benefit was partial indexes and GIN queries answering \"guitar teachers near me\" in milliseconds.",
      "Added partial indexes per open-to flag, GIN indexes on JSON subjects/genres, and GiST location indexes, because nearby preference search is the product's core query; cost was storage and slower writes, benefit was fast radius-plus-preference results as users grew.",
      "Built one search service with three modes (name, skills, open-to) that can also layer onto another query (followers, following, mutuals), because copying search per screen would diverge; cost was a busier signature and combined multi-filter search left unimplemented, benefit was consistent results everywhere search appears.",
      "Shared one location helper for every search — exclude yourself, convert radius miles to metres, ST_DWithin on geography, attach real distance, sort by distance, default 5-mile radius and page of 20 — because \"near me\" must feel identical in every tab; cost was geography casts and distance math in SQL, benefit was trustworthy nearby ordering.",
      "Capped displayed search totals at \"100+\" for speed (count query stops at 100) while still returning the capped number as total, because exact huge counts are expensive and users rarely care beyond \"lots\"; cost was technically wrong pagination totals beyond 100, benefit was fast search responses.",
      "Fetched matching users first, then re-fetched each page user's full skill list in a second query, because skill filters need a join but cards display all skills; cost was one extra query per search page, benefit was complete skill displays instead of only the matched skill.",
      "Matched stage names with loose substring (iLike) search filtered by account type, because people type fragments and misspellings; cost was weaker precision than exact match, benefit was forgiving search that still finds the person.",
      "Filtered out photo-less users only when the \"with profile image only\" toggle is on, ranked photo users first, and excluded null/empty avatars server-side, because blank cards make any social app feel dead; cost was hiding new users who skipped a photo, benefit was feeds that look alive when the toggle is used.",
      "Enriched location (city/metro area) only after a move of more than 2km and treated geocoder failure or rate-limit (429) as \"keep old values\" (null, non-blocking), because LocationIQ rate limits punish per-update geocoding; cost was city data stale within 2km and a hardcoded API key in source, benefit was cheap, resilient location updates.",
      "Left nearby default radius at 10 miles while skills/name/open-to default to 5, and skipped combined search entirely, because nearby discovery needed the widest net to feel alive; cost was mild inconsistency per tab, benefit was honest MVP scope instead of half-working combined filters.",
      "Debounced mobile search input, paginated results, and showed a friendly empty state plus a \"20+ local artists\" nudge, because calling the API on every keystroke wastes money and battery; cost was a tiny typing delay, benefit was smooth search that still gives hope when nobody is nearby yet.",
      "Asked for precise location with a single-Continue pre-permission alert after login (store rules forbid cancel buttons there) plus a 500ms-delayed system prompt, because radius search is useless without coordinates and prompt timing affects grant rates; cost was refusal paths and dead helper code left behind, benefit was compliant, higher-yield permission asks."
    ],
    "title": "Search and discovery"
  },
  {
    "bullets": [
      "Wrapped follow/unfollow in a transaction that rejects self-follow and duplicates, detects mutual follows, updates denormalised counters (followers/following/mutuals), writes follow history, and creates the activity feed row in the same transaction, because counts must never lie; cost was transaction overhead and counters still drifting enough to need a fix script, benefit was correct lists under double-taps and retries.",
      "Let a follow succeed even if push/Stream notification delivery fails (that block is commented out post-commit, activity in DB is the live path), because a follow is the user's action and a notification vendor's outage should not undo it; cost was follows that may not notify on the lock screen, benefit was follows never failing for notification reasons.",
      "Deleted the original follow activity when unfollowing instead of creating an unfollow activity, because feeds should show current relationships, not break-up noise; cost was history loss, benefit was a cleaner notification feed.",
      "Shipped activity templates for follow/follow_back only while constants declare 16 types (and create throws on unsupported types), because two templates covered the launched behaviour honestly; cost was a taxonomy promise the runtime rejects, benefit was no fake activities in the feed.",
      "Wrote retention rules down (activities 90/60/30/14 days by priority, analytics 180–365 days) but never wired expiry timestamps or the cleanup job (unwired, even missing its model import), because policy was designed before capacity forced it; cost was unbounded growth while the doc looks solved, benefit was a clear backlog item instead of invented policy later.",
      "Made blocking a clean break — validate, refuse duplicates, optionally create a report (failure tolerated), create the block, and sever follows both ways in one transaction — because half-blocking that still shows each other feels broken; cost was permanent connection loss and most report reasons unreachable through block's smaller reason whitelist, benefit was blocked people disappearing from each other's graph.",
      "Kept block query helpers that filter blocked users out of search and connection results (with one paginated branch calling a misplaced helper method), because safety that only hides a button is not safety; cost was filter logic repeated in queries and one broken optional path, benefit was consistent exclusion wherever people are listed.",
      "Gave reports type-based priorities (violence/hate urgent, harassment high), a 24-hour same-pair cooldown, a 1000-pending-reports cap per reporter, and best-effort admin email after the record saves, because abuse signals need triage order without spam flooding; cost was slow ban-evasion via new pairs and emails that can silently fail, benefit was urgent reports surfacing first with the block itself never hostage to email.",
      "Moderated only skill content in the main validation path and failed open everywhere (moderation middleware calls next() on error, other content types return \"skipped\"), because blocking users when a moderation vendor is down is worse than letting text through; cost was bio/name/message checks looking implemented while doing nothing, benefit was uploads and profile saves never stuck because OpenAI/Perspective had an outage.",
      "Lazy-loaded moderation providers with automatic fallback to simple banned-word rules, set per-type thresholds (bio .6, username .8, post .5, comment .4), and kept basic checks word-boundary aware so \"analytics\" never matches a banned substring, because heavy AI SDKs should not load at startup and missing keys must not break the server; cost was O(words × text) scanning, three providers with different flag meanings, and masked misconfiguration, benefit was moderation that degrades gracefully instead of failing submissions.",
      "Designed bands and circles as denormalised JSON embedded on every Follow row (rename fans out to rewrite all containing rows; four predefined circles injected into listings), because grouping follows felt like profile data at the time; cost was O(follows) rewrites, stringly-typed references, and managers with no live callers yet, benefit was a designed model ready for the planned circles feature without a schema migration.",
      "Simplified connection degree to 1 = mutual follow, 2 = friend-of-friend mutual path, 3 = everything else (including one-way follows), because a rough closeness signal beat none for MVP; cost was one-way relationships being invisible to the metric, benefit was a cheap SQL closeness check instead of graph traversal."
    ],
    "title": "Social graph and safety"
  },
  {
    "bullets": [
      "Bought chat from Stream instead of building our own socket server, because a small team should not spend months on receipts and reconnection; cost was per-user vendor pricing and lock-in, benefit was production-grade direct and group chat from day one.",
      "Kept one long-lived mobile chat module owning connection lifecycle (deduped connect promises, SQLite offline cache from Stream, subscriptions tracked) outside React, and re-registered the FCM device by remove-then-add to force refresh, because chat connection truth must survive screen changes; cost was global mutable state with leak-prone subscriptions, benefit was offline-readable conversations and reliable push re-registration after reinstalls.",
      "Converted stored avatar filenames to full thumbnail URLs before handing users to Stream, because Stream needs absolute URLs to render faces in threads; cost was URL-convention correctness on every sync, benefit was correct avatars inside conversations.",
      "Built group chat on mobile (create/edit groups, details, band naming, inbox navigation), because musicians collaborate in bands, not only pairs; cost was group permission and naming edge cases, benefit was real band rooms in the app.",
      "Made push taps deep-link straight into the right thread while preserving the back stack (back returns to profile/inbox, not home), because dropping users at home after a notification feels like losing the conversation; cost was careful navigation-state handling, benefit was notifications respecting where the user was.",
      "Forced channel refresh on join/clear by truncating then re-watching the Stream channel from hooks, because stale cached messages otherwise linger after actions; cost was extra watch traffic, benefit was fresh thread state without rebuilding the SDK connection.",
      "Let unread count be written from three places (chat module callback, auth store, notification hook syncing the badge), because each layer saw part of the truth during fast growth; cost was badge drift risk between writers, benefit was no single point of failure for the badge while the split is recorded debt.",
      "Routed smart push by token shape (no colon → treat as Stream user id, otherwise FCM token) behind one notifications facade, and sent email/Stream/Firebase sequentially all-or-throw for combined messages, because one call site should not know channel routing; cost was heuristic misrouting risk and partial delivery (first channels sent, then throw), benefit was simple callers with channels swappable behind the facade.",
      "Lazily initialised email (Resend) and push (Firebase Admin, duplicate-app tolerant because legacy Firebase login already created an app) clients only on first use, and reported health as \"configured\" separately from \"initialised\", because unused channels should not block boot; cost was health looking ready before first real use, benefit was fast cold starts resilient to duplicate Firebase init.",
      "Sent follow pushes at the action moment with high-priority Android delivery, because users discover followers on the lock screen, not by reopening the app; cost was notification-fatigue risk if overused, benefit was the social loop closing in seconds."
    ],
    "title": "Chat and notifications"
  },
  {
    "bullets": [
      "Structured the app Ignite-style (screens, models, services, components, navigators, theme), because a year-long app needs findable homes for everything; cost was template boilerplate, benefit was any engineer knowing where new code belongs.",
      "Used MobX-State-Tree root/auth/search/following stores for typed shared state, because profiles and sessions cross many screens; cost was strict mutation rules, benefit was predictable actions instead of scattered setState.",
      "Fixed production \"protected object\" crashes by moving async updates into proper store actions and wrapping screens as observers, because direct MST mutation crashes the app; cost was reworking several flows, benefit was eliminating a whole crash class instead of patching screens one by one.",
      "Saved the entire root store snapshot to AsyncStorage on every change (including session and search results), then reset transient flags on rehydrate, because returning users should resume instantly; cost was write churn, stale-schema risk (root-v1 only), and session data resting outside SecureStore, benefit was fast cold starts with logged-in, populated state.",
      "Orchestrated post-login startup as named steps — analytics identify, blocked users, and social lists in parallel, then chat (needs profile Stream token), then location last (skipped until onboarded) — with splash held until rehydrate plus auth-ready, because startup work has real dependencies order matters; cost was per-step failures swallowed silently and order enforced only by comments, benefit was fast parallel warming with no splash flash into half-ready screens.",
      "Cleared all auth UI state synchronously on logout (sibling stores reset, headers deleted, badge zeroed) and ran provider sign-out, Google revoke, and SecureStore wipe fire-and-forget afterwards, because the screen must flip instantly; cost was async cleanup possibly failing while UI shows logged-out, benefit was snappy logout without spinners blocking navigation.",
      "Added list safeguards (item validation/getItem guards) after VirtualizedList crashes on long chat/feed lists, because one malformed row should never white-screen a conversation; cost was small per-row overhead, benefit was long lists degrading gracefully instead of dying.",
      "Switched screens by auth state inside one stack (loading → auth stack → resumable onboarding chosen by saved onbStage → main tabs), because composing navigators per auth state fights React Navigation; cost was wholesale screen mount/unmount on every auth flip, benefit was onboarding resumable exactly where the user left it.",
      "Kept both legacy Firebase and Better Auth screen generations mounted during migration with a provider-choice screen the shipped config always bypasses, because deleting the old flow mid-switch risks beta lockout; cost was dead-but-compiled screens rotting in the bundle, benefit was a reversible auth migration without a big-bang cutover.",
      "Cut the Nearby tab (commented out, screen unregistered) in favour of Explore plus Search where nearby lives, because two nearby homes split attention and tour steps; cost was one more abandoned screen to maintain, benefit was one obvious discovery home.",
      "Auto-started the 11-step spotlight tour only when onboarded, on Explore, focused, not seen before, after interactions plus a 1s settle, skipping profile steps when nearby artists are empty, because tours fired blindly interrupt or point at nothing; cost was timing races on slow devices, benefit was first-run guidance appearing only when its targets exist.",
      "Hard-coded tour steps by numeric index inside each screen with one global (not per-user) seen-flag reset on logout, because library anchors needed explicit attach points; cost was silent misalignment if anyone reorders steps, and one accidental backdrop tap permanently suppressing the tour, benefit was a shipped guided tour without a CMS for steps.",
      "Upgraded Expo SDK 53 → 54 with React 19 while keeping auth, image picking, and push working, because staying behind blocks new devices and libraries; cost was coordinated plugin/config churn and regression testing, benefit was a modern app that still releases.",
      "Disabled Expo OTA updates in config despite a live update URL, because silent JS updates risk store-policy and native-mismatch surprises on a social app; cost was slower hotfixes through store review, benefit was shipped binaries matching exactly what was tested.",
      "Ran three EAS profiles (development/preview/production) but pointed TestFlight at the dev backend, dev analytics, and dev Sentry (ENVIRONMENT=dev), because MVP feedback speed beat prod parity; cost was TestFlight never exercising production config, benefit was safe testing without touching live user data."
    ],
    "title": "Mobile app, state, and startup"
  },
  {
    "bullets": [
      "Let app.config.js spread app.json and add only the Sentry plugin with environment-based project (dev project unless ENVIRONMENT=prod), because one config file should not be duplicated per env; cost was preview/TestFlight source maps uploading to dev Sentry while runtime reporting is disabled there, benefit was env-correct crash grouping without config forks.",
      "Redirected Better Auth Expo resolution in Metro to its .mjs client and aliased two Better Auth entry points to .cjs in Babel, because the library's packaging broke default resolution; cost was brittle dual-system hacks that any upgrade can silently break, benefit was auth working on current library versions without downgrading.",
      "Fixed native builds through Expo config plugins — forcing Firebase pods to static libraries, relaxing non-modular header warnings, injecting FirebaseApp.configure(), and string-replacing the bundle root — because static frameworks plus the new architecture broke stock Firebase integration; cost was regex edits to generated Podfile/AppDelegate that fail silently when templates change, benefit was iOS/Android builds passing without ejecting.",
      "Patched the spotlight-tour library for an Android status-bar offset (patch-package on install), because the overlay modal starts at y=0 while measured coordinates include the status bar; cost was the patch's JS and TS hunks disagreeing in sign and upgrade fragility, benefit was correctly aligned tour highlights on Android.",
      "Mocked Firebase and SVG to empty modules for the web build (webpack aliases, crypto fallback), because web was a best-effort preview, not a parity target; cost was silent invisible degradation on web, benefit was one codebase still bundling for web demos.",
      "Pinned dev mode to a local backend with a hardcoded USE_LOCAL_BACKEND boolean developers must flip manually, and kept an authProvider switch plus per-env radii/storage types in config, because local speed and provider swaps should not rewrite flows; cost was a forget-to-flip footgun and hardcoded publishable keys in all env files, benefit was instant local runs and switchable auth/storage backends.",
      "Accepted that Stream, PostHog, Vexo, and Google client keys ship inside the bundle (extractable by anyone) instead of hiding them, because client keys are publishable by design and rotating needs a release anyway; cost was leakage being permanent until rotation, benefit was no false secrecy theatre — while server secrets committed in backend source (geocoder key, Firebase config, hardcoded admin emails) are recorded separately as debt to move to proper secret storage.",
      "Wrapped HTTP in one apisauce singleton (10s timeout) with per-domain modules returning {kind:\"ok\"} | problem instead of throwing, because screens need typed failures without try/catch everywhere; cost was a never-attached report module, direct singleton imports defeating the facade, and double Sentry reporting (global monitor plus per-call handler, headers included), benefit was consistent error kinds with a tested 9-kind taxonomy (temporary vs permanent, cancellations silent).",
      "Kept user-error kinds (unauthorized, forbidden, not-found, bad-data) out of Sentry and expected-error substrings filtered in the reporter, because triage drowns if every validation failure pages engineers; cost was substring filters able to swallow real errors and telemetry carrying headers, benefit was signal-focused crash reporting with context retained for true system errors.",
      "Absorbed backend payload inconsistency (strings vs arrays vs objects for skills/instruments/links, string lat/lng) with hand-written coercion in every API module instead of one shared normaliser, because the server shipped mixed shapes; cost was duplicated transform code drifting per endpoint, benefit was MST models receiving one clean shape without a backend freeze.",
      "Duplicated cookie-parsing header injection in two places mutating global apisauce headers (and once logging the raw cookie), because auth raced the migration; cost was drift and cross-request races, benefit documented as debt — single injection point is the recorded fix.",
      "Let the auth store grow into a god-store during migration (legacy login and test-token fetch still callable, profile save throws while siblings alert, swallowed handler references a try-scoped variable), because removing old paths mid-switch was riskier than carrying them; cost was inconsistent error behaviour and masked bugs, benefit was migration completing without auth outage. (Two copy-paste bugs — YouTube links landing in Spotify array, error message referencing out-of-scope variable — are the visible price.)",
      "Fanned analytics to three providers (PostHog, Vexo, our own backend) behind one interface, generating a fresh \"session\" id per event and only console-logging provider failures, because vendor choice was undecided; cost was triple-sent events, fake sessions, invisible provider outages, two PostHog clients with different autocapture, and user-properties silently dropped by two providers, benefit was vendor freedom without feature rewrites.",
      "Left ATT tracking permission effectively always-on (implementation exists but call sites commented out, trackingAllowed hardcoded true, package not even in dependencies), because first-party analytics justification was written but the prompt never shipped; cost was store-review risk and consent theatre, benefit was analytics flowing during MVP — recorded as must-fix before any privacy-sensitive launch.",
      "Measured retention locally in AsyncStorage (once-per-day guard, mutually exclusive day-1/7/30 tiers, reset on logout), because server-side retention plumbing was not yet built; cost was reinstall/second-device resetting the clock, benefit was usable return-visit signals with zero backend cost.",
      "Reloaded PostHog feature flags on every hook mount for freshest values, because stale cached flags once showed yesterday's experiment; cost was a network reload per flag hook, benefit was flags matching server truth immediately.",
      "Failed mobile moderation open (service error → content allowed) and skipped username-uniqueness checks when the name is unchanged, because blocking users during a moderation outage punishes innocents; cost was bad names slipping during outages, benefit was profile saves never held hostage by a third party.",
      "Split OTP password reset into three independent state machines (send, verify, reset) over the legacy 9-kind error taxonomy, because each step fails differently and users retry one step at a time; cost was Better Auth flows wearing legacy error shapes, benefit was clear per-step messages.",
      "Failed image compression open to the original file at quality 0.85 (resize only when bounds given), because a failed optimisation must never block a profile photo; cost was occasional large uploads, benefit was uploads that always finish."
    ],
    "title": "Build tricks, config, and libraries"
  },
  {
    "bullets": [
      "Shipped a half-rebranded light theme (blue tint inside a terracotta scale, ~17 ad-hoc colour names, dark mode nominal via system theme only) and loaded ~18 font faces gated on splash for one primary family, because Ignite defaults carried MVP velocity; cost was bundle/startup weight and brand inconsistency, benefit was a complete UI kit (Screen/Text/Button/Toggle) extended instead of rebuilt.",
      "Kept i18n compile-safe (TxKeyPath checked against English) with fallbacks and forced RTL for Arabic, while allowing many surfaces (tour copy, alerts, auth labels) to stay hardcoded English, Arabic sections to remain partly untranslated, French dates to fall back to English, a duplicate en.ts orphan, and Ignite demo copy to ship in the bundle, because coverage followed screens by priority; cost was localisation overstated by its bundle list, benefit was type-safe keys where used with honest gaps tracked per surface.",
      "Reused one shared Alert (Cancel always, OK always destructive-styled, hardcoded English) and one global loading overlay bound to auth-store isLoading (100ms anti-flicker, mounted in both auth branches), because consistent feedback beat per-screen reinvention; cost was informational errors looking destructive and any auth action blocking the whole UI, benefit was uniform feedback with zero per-screen wiring.",
      "Built the search filter sheet as a placeholder UI (local state demonstrated, Apply discards it) on a plain Modal instead of the installed bottom-sheet library, because the filter backend contract was still moving; cost was a demo of itself that must never ship as functional, benefit was design validated before wiring.",
      "Carried Ignite demo residue into production (podcast Episode store persisted in the root snapshot, reset on logout, and tested; demo navigator unreachable; three generations of report modals with misspelled filenames shipped), because removing it touches root store, auth store, and API together; cost was bundle weight and confusion for new engineers, benefit was zero-risk shipping while removal stays a tracked cleanup.",
      "Swallowed all storage errors in one wrapper (load → null, save → false), because offline-first screens should render empty rather than crash on corrupt JSON; cost was invisible persistence failure silently overwritten, benefit was crash-proof cold starts. Fix-count scripts and duplicated/orphaned helpers (block helpers, analytics service, pagination extractor) were likewise kept during fast growth; cost was confusion and unreachable branches, benefit was velocity with a recorded consolidation backlog (recommendations and the quality-score model likewise postponed as empty folders — search-only MVP was the honest scope)."
    ],
    "title": "Design system and content honesty"
  },
  {
    "bullets": [
      "Ran local development as infrastructure-only Docker (Postgres, PgAdmin, MinIO) with the API on the host under hot reload, because feedback speed beats container purity while coding; cost was two ways to run the stack, benefit was instant iteration beside production-like neighbours.",
      "Ran full Docker dev by bind-mounting source over the image with an anonymous node_modules volume, because hot reload inside containers needed host edits visible immediately; cost was the mount shadowing baked image code, benefit was containerised parity without rebuild-per-keystroke.",
      "Kept the Dockerfile deliberately simple (Bun latest, frozen-lockfile install, copy everything, root user, /isAlive healthcheck), because multi-stage hardening was not the bottleneck; cost was unpinned base and root runtime, benefit was a short, fast, understandable image.",
      "Documented a full AWS ECS Fargate + ALB + RDS + Terraform production path but left the terraform/ folder empty (deploy script pointing at a missing path), deploying manually from doc runbooks instead, because operational documentation unblocked the launch before automation existed; cost was manual, snowflake-prone deploys, benefit was reaching production without pretending IaC existed — rewriting the earlier \"prepared in Terraform\" overclaim to match reality.",
      "Added Prometheus/Grafana configuration early but never wired a /metrics endpoint in the API (nor a Postgres exporter), so dashboards would have been empty as shipped, because observability intent preceded instrumentation time; cost was false confidence risk, benefit was monitoring scaffolding ready for the endpoint follow-up.",
      "Centralised configuration in env files per environment (dev/staging/prod/docker examples, Joi-checked) with cloud secrets in Secrets Manager, while the prod example is empty, MinIO defaults mask missing secrets, and API_URL silently falls back to localhost in prod if forgotten, because twelve-factor config beats constants; cost was sprawl and footguns to audit, benefit was per-env rotation without code changes.",
      "Treated account deletion and deactivation as two different promises — deactivation is a reversible flag, deletion anonymises analytics (userId null, synthetic session), deletes follows/skills/notifications/auth user in a transaction, then soft-deletes the Stream user so history shows \"deleted user\" — because stores require deletion while chat history belongs to other people; cost was analytics retained unlinked and DB/Stream divergence risk on failure, benefit was policy compliance without destroying counterparties' conversations.",
      "Feature-flagged risky social rollouts (block/report), because flipping safety behaviour for everyone at once can surprise both users and moderators; cost was flag debt, benefit was a dark-launch path with quick retreat."
    ],
    "title": "Deployment and operations"
  },
  {
    "bullets": [
      "Tested narrowly (mobile apiProblem mapping and i18n Jest tests; backend test script literally exits with \"no test specified\"; Maestro script points at a missing folder), because a small team spent its hours shipping MVP behaviour; cost was release-build regression risk concentrated in auth/chat/search, benefit was the scariest pure logic (error taxonomy) pinned — with typed API contracts, CI builds, and E2E tests recorded as the day-one essentials next time instead of year-two upgrades.",
      "Pinned mobile type tooling behind runtime reality (React 18 types/test-renderer against React 19/RN 0.81 shipped code, patch-package on postinstall, both lockfiles present), because upgrades landed faster than tooling caught up; cost was masked type errors and unresolved package-manager choice, benefit was shipped features never blocked by tooling debt — tracked for alignment before the next SDK jump.",
      "Shipped MVP to production over about a year (112+ mobile commits) so real musicians now find collaborators locally through search, follows, and chat, because small-team mobile-first decisions compounded into a complete social product; cost was every shortcut above carried interest, benefit was proof that focus, bought chat/auth services, and honest instrumentation can carry a startup app from first screen to store release."
    ],
    "title": "Quality lessons"
  }
],
    atAGlance: [
      { number: "01", title: "Make skills, intent, and distance useful discovery signals." },
      { number: "02", title: "Keep identity and artist profile connected." },
      { number: "03", title: "Treat follow, block, report, and moderation as product features." },
      { number: "04", title: "Use dedicated chat infrastructure for real-time conversations." },
    ],
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "Legato helps musicians present their work, discover collaborators, build relationships, and start conversations.",
        paragraphs: [
          "The mobile product combines musician profiles, instruments and skills, location, musical interests, open-to-collaborate intent, search, follows, circles/groups, chat, and notifications. A musician needs to be discoverable for the right reason and then be able to decide whether to connect.",
          "The architecture uses a React Native app, Express API, Better Auth, PostgreSQL with geospatial queries, S3/MinIO media storage, Stream Chat, Firebase messaging, email delivery, moderation providers, and client/server observability. My role was Full Stack Developer on the Legato Networks team; I contributed across the application and its backend integrations."
        ],
        cards: [
          { label: "Discovery", title: "Profiles with context", body: "Skills, instruments, musical styles, location, and collaboration intent help people find relevant musicians." },
          { label: "Connection", title: "Social graph + chat", body: "Follow, groups/circles, conversations, notifications, and relationship controls carry discovery into interaction." },
          { label: "Trust", title: "Safety + identity", body: "Authentication, block/report flows, and configurable content moderation support safer participation." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "A directory can show musicians; a collaboration product must help the right people find each other and contact each other safely.",
        paragraphs: [
          "A name-only search does not answer whether someone plays the needed instrument, shares a musical style, is open to collaboration, or is close enough to work together. Broad location filters also become less useful as the number of profiles grows.",
          "Once someone is discovered, profile setup, connection state, chat identity, notification routing, and safety actions cannot drift apart. A user blocked in one surface should not remain reachable through another interaction path."
        ],
        cards: [
          { title: "Relevance", body: "Name search alone is weak for a skills-, intent-, and location-driven collaboration decision." },
          { title: "Relationship state", body: "Follow, groups, blocks, reports, and chat access need consistent identity and server-side rules." },
          { title: "Safety at scale", body: "User-generated profiles and messages need reporting and moderation paths that are part of normal product operations." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "Optimize discovery for collaboration context, while keeping identity, relationship rules, and messaging responsibilities explicit.",
        decisions: [
          { number: "01", title: "Search by collaboration context", problem: "A musician needs more than a list of names to decide whom to contact.", decision: "Combine skill/intent filters with PostGIS distance queries and distance-based ordering when coordinates are present.", tradeoff: "More query complexity and the need for useful profile data; geographic relevance cannot replace human judgment.", impact: "Search results can express why a person is relevant and nearby rather than treating every profile as equivalent." },
          { number: "02", title: "Link auth identity to the artist profile", problem: "Signup can create an authenticated account that still lacks the profile data discovery depends on.", decision: "Use Better Auth with a linked application profile in PostgreSQL and a staged onboarding path.", tradeoff: "Onboarding has more steps than a minimal email-only account.", impact: "Identity and the musician’s discoverable profile can evolve without collapsing into one overloaded record." },
          { number: "03", title: "Delegate real-time chat to a chat platform", problem: "Building message delivery, channels, membership, and real-time synchronization inside the core API would expand its operational scope.", decision: "Use Stream Chat for conversations and provision users/access tokens through the backend.", tradeoff: "The product depends on a provider and must keep provider identity and app identity synchronized.", impact: "The core API owns authorization and user context while the chat provider handles real-time messaging." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "The mobile client calls a layered API; PostgreSQL/PostGIS owns profiles and relationships, while specialist providers handle media, chat, messaging, and moderation.",
        paragraphs: ["Search requests are shaped by API rules before the database applies indexed profile and distance queries. Better Auth handles identity, Sequelize connects profile data to PostgreSQL, and S3/MinIO stores media outside relational records. Stream Chat and Firebase cover real-time conversations and push; Resend handles email. The mobile client also integrates PostHog and Sentry, with Prometheus-based backend monitoring in the repository architecture."],
        cards: [
          { label: "Core data", title: "PostgreSQL + PostGIS", body: "Normalized profiles, skills, follows, groups, reports, and geographic filtering." },
          { label: "Product services", title: "Express + Better Auth", body: "Search, profile, social graph, moderation decisions, chat provisioning, and notification orchestration." },
          { label: "External boundaries", title: "S3/MinIO · Stream · Firebase · Resend", body: "Media, real-time chat, push delivery, and transactional email are separate integrations." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "Discovery should lead to an informed and safe first interaction.",
        flows: [
          { id: "A", title: "Onboarding → discoverable profile", summary: "Turn identity into a useful musician profile.", steps: ["Create account through Better Auth", "Complete musician and location details", "Attach instruments, skills, styles, and intent", "Store profile/media in the appropriate data boundary", "Become searchable through profile and geo filters"], body: "Identity, profile, and media are handled in separate components so profile changes do not become authentication changes." },
          { id: "B", title: "Search → conversation", summary: "Move from relevant result to real collaboration contact.", steps: ["Set skill, intent, and distance criteria", "API builds a paginated query", "PostGIS filters and orders nearby profiles", "User opens a profile and follows or connects", "Backend provisions chat identity and access", "Stream Chat delivers the conversation"], body: "The discovery result is a product decision surface: relevance signals should help a musician choose who to approach." },
          { id: "C", title: "Report or block → safer network", summary: "A user can act when an interaction is unwanted or content is harmful.", steps: ["User reports, blocks, or changes relationship state", "API validates the actor and target", "Relationship/report state is persisted", "Moderation provider can review submitted content", "Notifications and access respect the updated relationship"], body: "Basic, OpenAI, and Perspective moderation providers are represented in the code; the provider can be configured rather than hard-coding every policy to one vendor." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "Discovery quality and social safety depend on data model and policy choices, not just screen layout.",
        challenges: [
          { number: "01", title: "Geospatial relevance without a separate search cluster", problem: "Nearby musicians must be filtered and ordered alongside profile and skill criteria.", decision: "Use PostGIS geography operations with PostgreSQL/Sequelize, including distance and pagination in the database query.", tradeoff: "Geospatial queries require careful indexing, coordinate validation, and attention to query cost.", impact: "Distance participates in the actual search results rather than being a decorative map attribute." },
          { number: "02", title: "Safety rules across social actions", problem: "Blocking, reporting, follows, and chat can become inconsistent if each path applies its own policy.", decision: "Keep relationship and moderation routes in the API, and provision chat access through server-generated identity/token flows.", tradeoff: "The backend must coordinate app state with a provider-managed chat graph.", impact: "The product retains a central place to enforce access and record user reports." },
          { number: "03", title: "Specialist providers vs owning every capability", problem: "Media, chat, push, email, and moderation each have different scaling and reliability needs.", decision: "Use dedicated services behind application-level modules and keep profile/relationship data in PostgreSQL.", tradeoff: "Provider outages, cost, and data synchronization become explicit operational concerns.", impact: "The core product API stays focused on musician identity, discovery, and relationship rules." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The live product provides a connected path from musician profile to discovery, relationship, and conversation.",
        paragraphs: ["The shipped capability spans onboarding, location-aware discovery, skill/profile data, follow and block/report behavior, groups, chat, push, and content moderation integrations. That is a stronger product surface than a profile directory: the user can find a relevant person and take the next action. The repository does not provide verified user counts, collaboration outcomes, or revenue figures, so I do not claim those metrics."],
        cards: [
          { title: "For musicians", body: "Present musical context and discover people by skills, intent, and distance." },
          { title: "For the product", body: "Keep authentication, profile data, social relationships, and chat identity connected." },
          { title: "For operations", body: "Use reporting, configurable moderation providers, push/email, and client/backend observability." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "Measure whether discovery creates useful connections, not only whether search returns results.",
        paragraphs: ["I would instrument the funnel from search impression to profile open, follow, first message, and sustained collaboration, then use that evidence to tune relevance. I would also review location precision and consent, moderation escalation times, block/report enforcement across chat, and provider-failure recovery."],
        callout: { label: "Next success measures", text: "Relevant profile opens · first-message rate · response rate · report resolution time · search latency by filter." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
  {
    slug: "srkan",
    company: "SRKAN",
    role: "Mobile + backend engineering contributor",
    status: "Live",
    title: "A devotional experience designed for interrupted connectivity",
    detailTitle: "SRKAN — Keep daily practice available offline",
    excerpt: "Reading, listening, live programming, local reminders, and donations are different journeys. The product connects them while preserving the content people already downloaded and the proof donors need to follow a transfer.",
    meta: [
      { label: "Product", value: "Devotional content + community platform" },
      { label: "Users", value: "Sangat · donors · branch administrators" },
      { label: "Funding", value: "PayU + SWIFT/manual donations" },
      { label: "Status", value: "Live" },
    ],
    productLinks: [
      { label: "iOS app · App Store", url: "https://apps.apple.com/us/app/sarab-rog-ka-aukhad-nam/id1202661629" },
      { label: "Android app · Google Play", url: "https://play.google.com/store/apps/details?id=com.akal.srkan&hl=en-US" },
    ],
    storySections: [
      {
        title: "Product shape and platform boundaries",
        intro: "SRKAN connects daily devotional practice with branch schedules, programs, audio, live radio, and donations. I contributed across the mobile app and backend, focusing on keeping core use available offline while giving administrators a practical way to manage content and giving operations.",
        bullets: [
          "Kept the mobile app focused on reading, listening, schedules, events, and giving while a separate Next.js dashboard handles branch and donation operations; each surface is shaped around the job its user is trying to complete.",
          "Used one Express API and PostgreSQL model layer behind public mobile reads and authenticated admin writes, so published product content has one server-managed source of truth.",
          "Separated public and admin route groups and enforced JWT plus role checks on operational writes; hiding a dashboard control is not the authorization boundary.",
          "Kept donation entry in the mobile app as an external configured handoff with browser and Linking fallbacks, avoiding a second payment implementation inside the native app.",
          "Used relational PostgreSQL models for branches, schedules, programs, and donations because these records have explicit relationships and operational queries; Sequelize adds migration and association work in exchange for structured data.",
          "Kept API responses in a shared success/message/data/meta envelope and used a global error handler, giving mobile and dashboard clients a consistent response shape.",
        ],
      },
      {
        title: "Content publishing and branch schedules",
        intro: "Programs and schedules change more often than mobile releases. I kept that operational content editable on the server and made publishing and schedule replacement explicit workflows.",
        bullets: [
          "Separated public APIs for published programs and branch schedules from authenticated dashboard operations, so staff can manage content without exposing write access in the app.",
          "Kept branch and program content server-managed so event and schedule changes reach users without waiting for an app-store release.",
          "Modeled program status as draft, published, or archived and filtered public discovery to published records, keeping incomplete or retired content out of the listener experience.",
          "Validated title, date, image URL, timezone, recurrence type, weekdays, and repeat-until date at the API boundary before persisting a program.",
          "Required at least one valid repeat day for weekly programs and normalized duplicate days, so a recurring event has a defined schedule rather than ambiguous input.",
          "Generated a unique public slug from a program title and preserved the current slug when a title did not change, keeping routine edits from needlessly changing lookup paths.",
          "Filtered and paginated public and admin program lists by branch, featured state, and search terms so each client can ask for a bounded, relevant view.",
          "Modeled branch schedules as ordered weekday rows and session records, allowing the admin form and mobile schedule to represent a branch’s real weekly rhythm.",
          "Replaced a branch’s schedule rows inside one PostgreSQL transaction; clients see the old or new timetable, not an intermediate state while rows and sessions are being rewritten.",
          "Validated duplicate weekdays, session labels, time format, start-before-end, and positive unique ordering before the schedule write, turning malformed admin input into a clear API error.",
          "Resolved the API’s IST timezone alias to Asia/Kolkata in the mobile date layer and used branch timezone data for schedule calculations; defaulting to IST is convenient for this product but would need explicit timezone values for other regions.",
        ],
      },
      {
        title: "Donation states and payment handoffs",
        intro: "Giving has multiple proof paths: an online PayU checkout, a bank transfer that needs a receipt and staff review, and a manually recorded donation. I represented those as distinct operational paths around a shared donation record.",
        bullets: [
          "Used one donation record for PayU, SWIFT, manual, and other provider paths, storing donor, amount, currency, provider, transaction reference, status, and gateway response for later reconciliation.",
          "Validated required donor details, positive amount, currency, and supported provider before creating a public donation record, so downstream workflows begin with normalized data.",
          "Generated PayU checkout fields and the SHA-512 hash on the server using server-held credentials, then returned the hosted-checkout handoff instead of exposing the salt to the app.",
          "Kept SWIFT as an evidence-and-review flow: issue bank instructions and a reference, accept a receipt, associate it with the donation, and notify donor and admin.",
          "Mapped provider outcomes into pending, success, failed, or refunded and retained the provider response payload for staff follow-up instead of treating every initiation as money received.",
          "Triggered donor and admin success emails only on the first transition into success, avoiding repeat confirmation messages when the same outcome is processed again.",
          "Moved SWIFT instruction and receipt email work off the immediate upload/initiation response, so email latency does not hold the user’s request open; fire-and-forget delivery still needs durable queueing for stronger retry guarantees.",
          "Added admin search across donor identity and transaction reference, plus date/status/provider/currency filters, pagination, currency discovery, and CSV export for reconciliation work.",
          "Kept manual donation creation and status changes behind authenticated admin roles while leaving the donor initiation path public, separating operational authority from user entry.",
          "The reviewed PayU callback path normalizes callback status and stores its payload, but does not visibly verify the provider hash or settled amount before marking success; provider-side verification and reconciliation are required before treating that callback as authoritative financial proof.",
          "The mobile Donate action opens a configured external URL rather than calling the donation API directly, keeping web checkout ownership clear but making the external destination and return experience part of the end-to-end product contract.",
        ],
      },
      {
        title: "Offline reading and content availability",
        intro: "A daily reading session should not depend on a fresh network request. I treated Shabad-Jaap text as bundled product content and left server-managed program and branch data refreshable when connectivity is available.",
        bullets: [
          "Read Shabad-Jaap lines from a bundled SQLite database so the core text opens without a network round trip or a successful API request.",
          "Mapped Gurmukhi, English/Hindi transliteration, and SRKAN language text into the reading model from local rows, keeping the reader’s content shape independent from the physical SQLite column names.",
          "Checked that the expected SQLite table exists and re-imported the bundled database when it is missing, giving the local library a recovery route after an incomplete or damaged install.",
          "Kept the reading data in a repository boundary that can later add remote synchronization, while the current Shabad-Jaap implementation reads from the local database.",
          "Used React Query stale and garbage-collection windows for server data, while keeping preferences in separately persisted local state; content freshness and user settings have different lifecycles.",
          "Kept a server-managed audio destination in site content so administrators can change the media URL without shipping a new binary; if site-content fetch fails, playback can only use the last URL known to the service.",
        ],
      },
      {
        title: "Audio lifecycle and playback correctness",
        intro: "Jaap audio, live radio, and video share native playback resources. The main engineering concern was making player transitions predictable while preserving quick startup and useful offline behavior.",
        bullets: [
          "Started remote Jaap playback when there is no cached file, then downloaded audio in the background and used the local copy on later plays; this prioritizes first-play responsiveness over immediate offline readiness.",
          "Checked local file existence and size before marking audio offline-ready, avoiding a zero-byte or missing file being presented as a usable download.",
          "Serialized Jaap and live-radio player operations through a shared playback lock and unloaded competing registered players before starting another, preventing two native playback services from racing over device audio.",
          "Used different audio modes for recorded Jaap and live radio: Jaap does not mix with other audio and is not configured for background playback, while radio opts into background listening and lock-screen controls.",
          "Persisted Jaap playback position locally and restored it on a later play, letting a returning listener resume instead of starting over.",
          "Coalesced rapid seek requests so only the latest pending scrub target is processed, and bounded each native seek wait to two seconds to avoid an indefinitely blocked player operation.",
          "Published player status to listeners and exposed cache-ready updates separately, allowing the player UI to reflect buffering/playback while the offline download completes.",
          "Set the live-radio URL from server-managed content and refreshed native status when the app becomes active, keeping the stream destination changeable while reconnecting UI state after resume.",
          "Registered remote play/pause controls and handled failures as best-effort so native media controls do not become a prerequisite for in-app playback.",
        ],
      },
      {
        title: "Local reminders, preferences, and app startup",
        intro: "Scheduled reminders must use the branch’s local time and the listener’s saved preferences. The device owns the actual notification timer so delivery does not require a server job to run at that moment.",
        bullets: [
          "Built local reminder occurrences from published programs and the currently fetched branch schedule, rather than requiring the backend to send a push at the exact scheduled time.",
          "Planned recurring sessions six weeks ahead and capped the combined schedule at 60 notifications to stay within the app’s platform budget; programs are considered before weekly sessions when that cap is reached.",
          "Scheduled program reminders ten minutes before the event and recurring session reminders from weekday, local start time, and branch timezone, so the nudge follows the event’s local operating context.",
          "Used stable SRKAN-owned notification identifiers and canceled only IDs with the SRKAN prefix, allowing schedule rebuilds without canceling unrelated notifications on the device.",
          "Waited for persisted preferences to hydrate before building reminders, then rebuilt or cleared only app-owned notifications as data, language, or the user’s reminder preference changes.",
          "Skipped local notification module loading in Expo Go and web where the supported native scheduling path is unavailable, rather than letting unsupported environments block the rest of the app.",
          "Persisted theme, font size, language, and reminder preference in AsyncStorage while using Redux for live app state; hydration completes before notification scheduling reads those values.",
          "Placed preference hydration, notification scheduling, audio prefetch, and global error handling at provider level so their lifecycle does not depend on a particular screen being mounted.",
          "Held the app behind font initialization and a splash transition, and showed a disconnected screen when the API base URL is missing, making startup configuration failure visible rather than leaving screens with unusable requests.",
        ],
      },
      {
        title: "Admin operations, integrations, and limits",
        intro: "The dashboard connects content editing and donation review to the same API the mobile app reads from. I kept those operational flows explicit, while recognizing where the current implementation still needs stronger production guarantees.",
        bullets: [
          "Built the admin dashboard in Next.js with typed forms and role-aware navigation for branches, schedules, programs, streams, site content, testimonials, users, and donations; the API remains the final authorization check.",
          "Kept uploaded image and PDF files behind a size limit and MIME allowlist, stored them through the upload path, then associated receipt metadata with donation workflows.",
          "Used an environment-validated PostgreSQL connection and JWT-based admin authentication, making required backend configuration fail visibly at startup rather than silently creating incomplete requests.",
          "Used a shared API error and response shape across modules so public app reads and dashboard operations can present consistent failure states.",
          "The repository includes API integration tests for health, public endpoints, admin authentication, and resource workflows, but does not show broad automated coverage for PayU verification, offline playback, or notification timing; those remain critical areas to strengthen.",
          "Kept engagement, donation conversion, and retention outcomes unquantified because the available project evidence does not provide verified product metrics; the shipped capabilities are the defensible impact.",
        ],
      }
    ],
    atAGlance: [
      { number: "01", title: "Make downloaded scripture and audio useful offline." },
      { number: "02", title: "Keep local reminders on the device." },
      { number: "03", title: "Connect donation, receipt, review, and confirmation." },
      { number: "04", title: "Let administrators publish content through a shared API." },
    ],
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "A mobile devotional product for daily content, audio practice, live programming, schedules, and giving.",
        paragraphs: [
          "The mobile app brings together home content, Shabad Jaap, media, live radio, samagams, schedules, and local notifications. A listener may have an intermittent connection, so playback, downloaded assets, and local progress should remain useful when the network is unavailable.",
          "A Next.js admin dashboard and Express API let administrators manage branches, daily schedules, programs, site content, streams, testimonials, and donations. Funding includes PayU as well as SWIFT/manual transfer paths with receipt upload and review. My contribution was across mobile and backend product work with the SRKAN team."
        ],
        cards: [
          { label: "Listener", title: "Mobile app", body: "Daily schedules, devotional content, Shabad Jaap, media, radio, and reminders." },
          { label: "Administrator", title: "Content dashboard", body: "Manage branches, programs, schedules, streams, testimonials, site content, and donation records." },
          { label: "Platform", title: "API + PostgreSQL", body: "Public/admin APIs connect content publishing, donation state, receipt upload, and email delivery." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "A daily practice product must remain dependable when the listener’s connection is not.",
        paragraphs: [
          "A devotional session may depend on schedules, audio, and a saved playback position. If every screen requires a fresh network request, a tunnel or weak connection breaks the core habit. Reminders also need to fire at the right local time without a server being awake at that moment.",
          "Giving has a different trust problem. PayU can report success or failure, while a bank transfer needs a donor to upload evidence and an administrator to verify it. The product has to preserve that difference instead of showing every initiated donation as received."
        ],
        cards: [
          { title: "Interrupted network", body: "Previously fetched content and playback position should still be available locally." },
          { title: "Reminder reliability", body: "Local devotional reminders should not depend on a server push being delivered at the exact time." },
          { title: "Donation proof", body: "Electronic provider callbacks and manually reviewed transfer receipts require different state transitions." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "Treat offline reading/listening and donation confirmation as first-class product flows, not edge cases.",
        decisions: [
          { number: "01", title: "Cache devotional data on device", problem: "A network interruption should not erase reading, listening, or the listener’s place in a session.", decision: "Use Expo SQLite/local storage for scripture and audio data, preferences, and playback position; use API data to refresh what can be updated.", tradeoff: "The app must reconcile downloaded content, current schedules, and local progress when connectivity returns.", impact: "Core devotional material can remain available offline instead of failing with the request." },
          { number: "02", title: "Schedule reminders locally", problem: "A remote notification depends on server timing, device connectivity, and push delivery at the moment of the reminder.", decision: "Schedule devotional reminders on the device from the app’s schedule/content data.", tradeoff: "Timezone, permission, and schedule changes must be handled on the client.", impact: "A reminder can fire locally without requiring a backend job at that instant." },
          { number: "03", title: "Keep donation proof distinct from money state", problem: "A transfer receipt is evidence submitted by a donor, not proof that the organization has verified the funds.", decision: "Use PayU callbacks for provider outcomes and a separate SWIFT/manual receipt upload plus administrator review path.", tradeoff: "Manual transfer confirmation is slower and requires an operations step.", impact: "Donors and administrators can see the difference between initiated, evidenced, and reviewed giving." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "Mobile and admin clients use the same Express API; PostgreSQL stores published and donation state, while the device owns offline content and reminders.",
        paragraphs: ["The app uses Expo, SQLite, local file storage, and device notification scheduling. The Next.js dashboard manages public and administrative content through separate route groups. Express services persist branches, schedules, programs, streams, testimonials, and donation state in PostgreSQL; Multer stores compressed uploads on the server and email informs donors/admins about transfer instructions and receipts."],
        cards: [
          { label: "Client state", title: "Expo + SQLite + device services", body: "Offline scripture/audio data, playback progress, cached media, and local reminders." },
          { label: "Operations", title: "Next.js admin + Express API", body: "Public content reads and authenticated content/donation changes share a clear API boundary." },
          { label: "Trust boundary", title: "PostgreSQL + PayU + receipt review", body: "Donation records persist provider, transfer, receipt, and administrator-review state." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "The system connects daily use to the right source of truth: device storage for offline practice and backend state for giving.",
        flows: [
          { id: "A", title: "Content publish → offline practice", summary: "Administrator updates flow into a listener’s local library.", steps: ["Admin edits branch, schedule, program, or stream", "API validates and persists published content", "App fetches and caches available content", "Listener opens scripture or audio from local storage", "Playback position and preferences remain on device", "The app refreshes when connectivity returns"], body: "The server remains the publishing source, while local storage protects the reading/listening session from a temporary connection loss." },
          { id: "B", title: "Donation → confirmation", summary: "Provider payment and manual transfer follow separate proof paths.", steps: ["Donor selects amount and payment method", "PayU path creates a payment handoff, or transfer path creates instructions", "PayU callback updates donation result", "For transfer, donor uploads a receipt", "Admin reviews evidence and updates donation", "Email sends donor/admin confirmation"], body: "A receipt upload is not treated as verified funds. The administrator review step is part of the product workflow for manual transfers.", callout: "Keep pending transfer evidence distinct from a completed provider payment." },
          { id: "C", title: "Daily reminder → local notification", summary: "The app schedules the prompt on the device.", steps: ["App reads schedule and user preferences", "Notification scheduler computes upcoming occurrences", "Expo schedules local notifications", "Device presents the reminder at the chosen time"], body: "This path does not require an always-on server to send the reminder." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "Offline-first behavior improves continuity but makes cache ownership and refresh policy explicit responsibilities.",
        challenges: [
          { number: "01", title: "Offline availability vs freshness", problem: "Downloaded material stays accessible, but schedule and published content can change.", decision: "Keep a local content/audio path and refresh server-managed content when connectivity is available.", tradeoff: "The interface needs to distinguish saved material from newly published updates.", impact: "Weak connectivity no longer blocks the complete reading/listening experience." },
          { number: "02", title: "Device reminders vs server push", problem: "A local routine should fire even when the network is unavailable.", decision: "Use on-device scheduling for devotional reminders and reserve the API for the underlying schedules/content.", tradeoff: "The app must reschedule after preference, timezone, or schedule changes and handle permission denial.", impact: "Reminder delivery is not coupled to server uptime at the moment it fires." },
          { number: "03", title: "Provider result vs human-verified transfer", problem: "A manual bank transfer cannot be confirmed by the same callback used for an online payment.", decision: "Persist receipt upload and administrator review as distinct donation states, with email on the handoff.", tradeoff: "Manual transfers take an operational step and may remain pending longer.", impact: "The product avoids presenting donor-submitted evidence as settled funds." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The live product supports offline devotional sessions, locally scheduled reminders, administrator-managed content, and multiple donation paths.",
        paragraphs: ["The system connects mobile listening/reading with content operations and donation review. The user experience can continue from cached material; an administrator can update schedules and streams; donors can pay through PayU or submit evidence for a transfer. These are repository-backed capabilities. I do not have verified engagement, donation, or retention metrics to claim."],
        cards: [
          { title: "For listeners", body: "Access cached content, audio, saved progress, and local reminders." },
          { title: "For administrators", body: "Publish schedules, programs, branch details, streams, and donation updates." },
          { title: "For donors", body: "Follow payment or transfer instructions and receive confirmation after the appropriate state transition." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "Make offline freshness, playback reliability, and donation review measurable and transparent.",
        paragraphs: ["I would add cache versioning and an explicit last-synced state, then measure offline playback success and resume accuracy. On giving, I would add an operator queue for receipts with age, reviewer, and resolution reason, plus reconciliation for provider callbacks and donor email delivery."],
        callout: { label: "Next success measures", text: "Offline session completion · audio resume success · reminder scheduling accuracy · receipt review age · donation reconciliation gaps." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
  {
    slug: "kavoogo",
    company: "KavooGO",
    role: "Product engineering contributor · Ongoing",
    status: "Ongoing",
    title: "Campaign rewards connected to everyday mobility",
    detailTitle: "KavooGO — Connecting activity, rewards, and wallet state",
    excerpt: "KavooGO’s current repository centers on campaigns, surveys/videos, partner operations, and reward payouts. The broader brief adds rides and Colis delivery; the case study keeps those future product paths separate from what the repository implements today.",
    meta: [
      { label: "Product", value: "Campaign activity + rewards platform" },
      { label: "Users", value: "Participants · partners · operations team" },
      { label: "Funding", value: "Partner campaign budgets + wallet payouts" },
      { label: "Status", value: "Ongoing · scope still evolving" },
    ],
    availabilityNote: "Ongoing project · no public product walkthrough",
    atAGlance: [
      { number: "01", title: "Separate implemented reward flows from the wider brief." },
      { number: "02", title: "Connect survey completion to eligibility and wallet credit." },
      { number: "03", title: "Protect campaign budgets and payout state." },
      { number: "04", title: "Make partner operations part of the product architecture." },
    ],
    scopeNote: "Repository implementation: campaign creation/targeting, participant activities, survey callbacks, rewards, partner/admin tools, and PayDunya wallet/payout flows. The broader product brief includes ride booking, Colis pickup/delivery, and MTN MoMo; those are shown only in the Full product brief map mode and are not presented as shipped repository functionality.",
    storySections: [
      {
        title: "Product shape and business problem",
        intro: "KavooGO connects partner-funded campaigns to participant activities, earned rewards, and mobile-money withdrawal. The hard product problem is preserving trust across eligibility, completion, budget, and payout: finishing an activity should result in one explainable reward, funded by a campaign that can afford it.",
        bullets: [
          "The participant app brings campaign discovery, video and survey activities, completion history, notifications, rewards, and withdrawal into one journey.",
          "Partner and admin tools manage campaign audience, content, dates, budgets, users, transactions, payout providers, and reporting; those operational controls are part of the product, not a separate afterthought.",
          "I worked across the campaign and reward system with an end-to-end view: activity completion is useful only when the backend can decide eligibility, record the outcome, account for the money, and show a recoverable status to the participant and operations.",
          "The repository is the source for what is implemented. Rides and Colis delivery belong to the broader product brief, so I keep them outside the shipped-scope claims until their flows and service boundaries exist in the codebase.",
        ],
      },
      {
        title: "Campaigns, eligibility, and participant progress",
        intro: "Campaign discovery is a business rule. Returning a campaign means the participant, activity, dates, and available budget must still line up when completion is processed.",
        bullets: [
          "Kept campaign targeting and eligibility in the API, where profile, campaign dates, prior participation, and reward budget can be evaluated together instead of relying on a client-side filter that may be stale.",
          "Modeled campaigns with activity type, audience rules, dates, reward amount, funding, and status so partner configuration maps to the checks needed by participant and settlement flows.",
          "Saved campaign-scoped activity progress locally and resumed interrupted video/survey work, accepting bounded status polling as a cost for recovering when a completion event is delayed or missed.",
          "Used provider completion identifiers and database uniqueness around reward eligibility so a retried survey callback does not become a second completed reward for the same user and campaign.",
          "Uploaded large campaign media directly from the dashboard to Cloudinary, then sent the resulting URL with campaign metadata; this keeps file transfer off the API path while making upload and campaign-save separate steps to handle.",
          "Kept Socket.IO/status updates for timely participant feedback while retaining database records as the durable outcome; a live socket event alone cannot serve as proof that a reward was recorded.",
        ],
      },
      {
        title: "Reward accounting and payout decisions",
        intro: "A displayed balance can hide several different obligations. Campaign funding, allocated budget, earned reward, reserved withdrawal, and provider settlement need distinct records and state transitions.",
        bullets: [
          "Separated gross campaign budget, platform fee, spendable allocation, per-activity reward, used budget, and remaining budget; this adds accounting fields but makes campaign capacity and spend explainable.",
          "Made reward issuance a database transaction that checks remaining campaign budget, records completion, credits participant balance, and writes the transaction together; this protects against partial success across the core money records.",
          "Accepted serialized updates around a campaign’s budget as the trade-off for avoiding overspend under concurrent completions; if volume grows, the hot campaign row and grant throughput become explicit scaling signals.",
          "Blocked budget creation or reward settlement when the USD/XOF rate is unavailable, preferring a temporary pause to silently pricing rewards against an unknown conversion.",
          "Reserved withdrawal funds and created a pending transaction in a short database transaction before calling PayDunya; provider latency stays outside the database lock, and a failed initiation has a compensating balance path.",
          "Kept withdrawal initiation and final provider settlement as separate states, so a request accepted by an integration is not presented as cash received before confirmation arrives.",
        ],
      },
      {
        title: "Integrations, retries, and operational recovery",
        intro: "Survey and payment providers can retry callbacks, respond late, or disagree temporarily with the application. The system needs stable references and an operations path to resolve those differences.",
        bullets: [
          "Validated survey-provider callbacks and payment references at the API boundary, then deduplicated financial events and locked target transactions before applying state changes.",
          "Used provider identifiers and internal transaction references so the participant and operations team can look up a payout without treating a browser redirect as the source of truth.",
          "Accepted that internal and provider state may temporarily diverge; the trade-off is operational reconciliation work, which should be visible through a replayable event queue and aging unresolved records.",
          "Kept PayDunya deposits, partner campaign allocation, participant rewards, and participant disbursement as separate flows because each has a different actor, funding source, and settlement lifecycle.",
          "The current auto-decline path releases internal allocation, but its refund routine is a placeholder rather than a provider refund. I would not label that state ‘refunded’ until an external refund is confirmed and reconciled.",
          "Exposed campaign, user, wallet, transaction, provider, and analytics workflows in the admin surface so support and finance can inspect the records behind a participant-facing status.",
        ],
      },
      {
        title: "System boundary and current outcome",
        intro: "The current product core is an activity-to-reward platform with partner and finance operations. Its architecture keeps application-owned money state in PostgreSQL and integrates external services at explicit boundaries.",
        bullets: [
          "Connected React Native participant journeys and web operations tools to an Express API and PostgreSQL records for campaigns, completions, transactions, wallets, notifications, and partner activity.",
          "Kept Tripetto survey completion, PayDunya funding/disbursement, Cloudinary media, exchange-rate lookup, and realtime updates as integration edges around application-owned eligibility and ledger state.",
          "The implementation now links targeted campaigns to participant activity, budget-aware reward grants, wallet history, and payout workflows; no user, revenue, completion, or payout-volume metrics were provided, so I report the delivered capability without inventing numbers.",
          "Next I would close the provider-refund gap, make webhook replay/reconciliation durable, and measure completion-to-reward rate, budget variance, duplicate callbacks, payout settlement time, and unresolved refund age before connecting ride or delivery value to this wallet.",
        ],
      },
    ],
    sections: [
      {
        number: "01", title: "Product overview", navTitle: "Overview",
        summary: "A partner-funded activity platform where participants complete campaigns and receive rewards into a wallet.",
        paragraphs: [
          "The current mobile app supports onboarding, campaign/activity discovery, video and survey activities, history, notifications, rewards, and mobile-money withdrawal. Partners and administrators use a web dashboard to manage campaigns, targeting, budgets, users, transactions, providers, and analytics.",
          "The backend connects campaign eligibility, survey submissions/webhooks, reward ledgers, partner/admin payments, notifications, exchange-rate lookup, Cloudinary campaign media, and PayDunya. The product is ongoing. I am treating the repository as the implementation record and the supplied full product brief as the future-scope record."
        ],
        cards: [
          { label: "Participant", title: "Activity → reward", body: "Complete an eligible survey or video activity, see its status, and track earned rewards." },
          { label: "Partner", title: "Campaign operations", body: "Create targeted campaigns, budgets, activity content, and partner payment records." },
          { label: "Operations", title: "Admin + finance", body: "Manage users, campaigns, wallet funding, payout providers, transactions, and analytics." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "02", title: "The problem", navTitle: "The problem",
        summary: "A completed activity is not yet a trustworthy reward: the product has to know who completed what, whether it qualifies, and whether budget remains.",
        paragraphs: [
          "Participants need a clear path from campaign discovery to completion and payout. Partners need a way to target an audience, fund a campaign, and see spend. The platform needs to prevent duplicate completions or duplicate reward credits when an embedded survey reports completion more than once.",
          "Money also crosses different states: partner funding, campaign budget allocation, participant reward, admin wallet, and mobile-money disbursement. A single balance number would hide where funds are reserved, earned, or still awaiting provider confirmation."
        ],
        cards: [
          { title: "Eligibility", body: "Campaign filters and activity limits must be checked against participant state." },
          { title: "Duplicate callbacks", body: "A survey provider can retry a completion webhook; the reward should not be credited twice." },
          { title: "Budget and payout", body: "Campaign allocation and mobile-money settlement have separate owners and lifecycles." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "03", title: "Product decisions", navTitle: "Decisions",
        summary: "Keep eligibility, budget, reward, and payout decisions at the boundaries that can enforce them reliably.",
        decisions: [
          { number: "01", title: "Make eligibility a backend decision", problem: "Client-side filtering can show different campaigns or allow stale activities after dates, participation, or budget change.", decision: "Resolve campaign dates, profile targeting, prior participation, and available reward budget in the API before returning the participant feed.", tradeoff: "The client stays thinner, while eligibility changes require a backend release.", impact: "Mobile surfaces consume one eligibility result instead of reimplementing campaign policy." },
          { number: "02", title: "Separate budget, fee, and reward value", problem: "Partner allocation, platform fee, user reward, and amount already spent represent different financial facts.", decision: "Track gross campaign budget, platform fee, spendable allocation, reward per activity, and used/remaining budget as distinct values.", tradeoff: "More explicit financial state means more fields and operational views to maintain.", impact: "Campaign reach and reward capacity can be reasoned about without treating every balance as interchangeable." },
          { number: "03", title: "Make reward issuance one database commit", problem: "A repeated submission must not credit a user twice or spend past the campaign limit.", decision: "Lock the campaign, conditionally increment budget use, credit the user, and write the reward transaction in one transaction; enforce one completed reward per user/campaign with a partial unique index.", tradeoff: "Reward throughput for a single campaign is serialized around its budget row.", impact: "Budget, participant balance, and transaction history share a durable commit boundary." },
          { number: "04", title: "Fail closed when currency conversion is unknown", problem: "Campaign rewards are expressed in XOF while budget capacity is tracked against USD/XOF conversion.", decision: "Block campaign creation and reward settlement when the rate cannot be loaded, and pause active campaigns when settlement cannot safely price a reward.", tradeoff: "Participants may see a pause during an exchange-rate outage.", impact: "The system avoids spending campaign budget using an unknown conversion." },
          { number: "05", title: "Keep provider latency outside the balance lock", problem: "A mobile-money API call can be slow or fail while the user is waiting to withdraw.", decision: "Reserve funds and create a pending transaction in a short database transaction, then call the provider; restore the reserved amount and mark the record failed if initiation fails.", tradeoff: "A withdrawal can remain pending until provider status is known.", impact: "External latency does not hold a database transaction open, and failed initiation has a compensating balance path." },
          { number: "06", title: "Treat callbacks as repeatable state updates", problem: "Payment and survey providers can retry events, and browser returns can arrive before settlement is final.", decision: "Use provider references and event identifiers, apply route-level rate limits, Tripetto shared-secret checks, and PayDunya hash checks where provided; deduplicate financial callbacks, lock the target transaction, and have the dashboard look up status from the API.", tradeoff: "Provider state and internal state can temporarily differ and need an operational reconciliation path.", impact: "A redirect or duplicate callback is not treated as the sole source of financial truth." },
          { number: "07", title: "Preserve participant progress across interruptions", problem: "A participant can leave a long hosted survey or video-survey before its completion event arrives.", decision: "Save campaign-scoped activity progress locally with an expiry, resume the video/survey step, and combine completion events with a bounded status check and timestamp guard.", tradeoff: "Polling improves recovery when a live event is missed but adds API traffic.", impact: "Participants can resume activity and avoid being advanced by an older completion." },
          { number: "08", title: "Keep media transfer off the campaign API path", problem: "Campaign video files are much larger than the metadata needed to create a campaign.", decision: "Upload video directly from the dashboard to Cloudinary with progress reporting, then submit its URL with campaign fields.", tradeoff: "The browser now coordinates upload failure and campaign creation as separate steps.", impact: "The application API handles campaign metadata instead of proxying the media payload." },
          { number: "09", title: "Keep the product boundary honest", problem: "The broader brief includes rides and Colis delivery, while this repository implements campaigns, activity rewards, operations, and payout flows.", decision: "Describe the campaign/reward/payout system as implemented and keep rides, Colis, and unimplemented providers in the future-scope map.", tradeoff: "The case study distinguishes current delivery from the larger product direction.", impact: "Readers can assess the actual engineering scope without assuming planned services are live." },
        ], layout: ["decisions"]
      },
      {
        number: "04", title: "System design", navTitle: "Architecture",
        summary: "Mobile and dashboard clients share an Express API and PostgreSQL records, while media, survey, exchange-rate, and payout providers remain at explicit integration boundaries.",
        paragraphs: ["Tripetto supplies hosted survey completions, Cloudinary stores campaign media, an exchange-rate service informs USD/XOF budget calculations, and PayDunya handles deposit/disbursement integrations. Campaign allocation, reward grants, user balances, completion records, and transaction history remain application-owned state in PostgreSQL. Socket.IO and status polling report activity completion to mobile; campaign expiry and exhaustion are handled by service logic and admin status synchronization."],
        cards: [
          { label: "Clients", title: "Mobile app + web operations", body: "Participants use activities and wallet screens; partners/admins manage campaigns, targeting, budgets, and transactions." },
          { label: "Core state", title: "Express + PostgreSQL", body: "User, partner, campaign, survey completion, transaction, notification, and wallet records." },
          { label: "Integrations", title: "Tripetto · PayDunya · Cloudinary", body: "Survey completion callbacks, payout/webhooks, and direct browser media uploads." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "05", title: "Key product flows", navTitle: "Journeys",
        summary: "A reward journey crosses the mobile app, activity provider, eligibility logic, budget ledger, notifications, and payout provider.",
        flows: [
          { id: "A", title: "Campaign → activity → reward", summary: "Completion becomes a budgeted reward transaction.", steps: ["Partner/admin creates a targeted campaign and budget", "Mobile app loads eligible activities", "Participant completes video or Tripetto survey", "API validates campaign/user state and records completion", "Reward service checks remaining budget and duplicate-reward constraints", "User balance and transaction record update", "Socket event/notification reflects the outcome"], body: "The provider callback path is separate from the immediate app state. The reward ledger and database transaction should remain authoritative when retries arrive.", callout: "The repository has survey completion identifiers and reward-grant safeguards; I would keep retry/reconciliation telemetry visible to operations." },
          { id: "B", title: "Campaign setup → budget allocation", summary: "Campaign reach depends on available platform balance and reward cost.", steps: ["Partner/admin configures audience, activity, dates, and per-user reward", "Campaign service checks normalized wallet balance and existing allocations", "Platform fee and spendable campaign budget are recorded separately", "Reward grants consume budget against the configured XOF reward", "Partner/admin views expose used and remaining campaign budget"], body: "The campaign allocation path stores budget state separately from participant reward transactions. PayDunya deposit callbacks are a distinct wallet-funding flow; the partner allocation endpoint itself does not create a checkout link." },
          { id: "C", title: "Reward → mobile-money payout", summary: "A withdrawal moves from participant balance to provider settlement with a recoverable internal record.", steps: ["Participant confirms amount, phone, and PIN", "Backend checks balance and reserves the amount under a user row lock", "A pending transaction records amount, fee, provider, and reference", "PayDunya disbursement is initiated outside the database transaction", "Failure restores the reserved balance; callback processing updates final state"], body: "Provider initiation and final settlement are distinct states. The transaction reference gives the participant and operations team a way to look up the current result." },
        ], layout: ["flows"]
      },
      {
        number: "06", title: "Engineering challenges & trade-offs", navTitle: "Challenges",
        summary: "The highest-risk boundary is the transition from external activity/payment events to internal money state.",
        challenges: [
          { number: "01", title: "Retry-safe reward granting", problem: "A webhook or client submission can be repeated, while reward balance and campaign budget must change together.", decision: "Use completion identifiers, database uniqueness, and a transactional reward grant that updates budget, user balance, and transaction record.", tradeoff: "Callback variants and race conditions still require operational monitoring and reconciliation; existence checks alone are not a substitute for database constraints.", impact: "The core reward grant has a durable transaction boundary and duplicate prevention at the data model." },
          { number: "02", title: "One product brief, two implementation states", problem: "The full vision includes rides, Colis, and MTN MoMo, while the current repository centers on campaigns and payout.", decision: "Separate implemented campaign/reward/payout flows from future ride and delivery domain integration.", tradeoff: "The product story must explain a roadmap without presenting planned capabilities as complete.", impact: "A founder can see the current platform core and the next integration seams clearly." },
          { number: "03", title: "Auto-decline and refunds", problem: "Campaigns may remain pending after a partner payment, and the participant/partner needs a clear final state.", decision: "The repository has an auto-decline scheduler, but its `refundPayment` routine is currently a placeholder that releases allocation and logs rather than calling a provider refund API.", tradeoff: "Campaign state can be updated without guaranteeing money has been returned externally.", impact: "Before describing this as an automatic refund, connect provider refund reconciliation and make the campaign state reflect confirmed settlement." },
        ], layout: ["challenges"]
      },
      {
        number: "07", title: "Results & business impact", navTitle: "Results",
        summary: "The ongoing implementation connects partner campaign management to participant activity, reward accounting, and payout workflows.",
        paragraphs: ["The repository provides the core activity economy: campaigns and targeting, participant survey/video journeys, completion records, budget-aware reward granting, partner/admin tooling, wallet transactions, and PayDunya payout callbacks. The broader ride/Colis product brief remains a separate future scope. No user, revenue, or payout-volume metrics were supplied, so I do not claim them."],
        cards: [
          { title: "Participant value", body: "Activities, history, rewards, notifications, and withdrawal entry points in one app." },
          { title: "Partner control", body: "Campaign targeting, creative assets, budget, and performance views through a web dashboard." },
          { title: "Platform integrity", body: "Campaign budgets and participant rewards have explicit records and transactional update paths." },
        ], layout: ["paragraphs", "cards"]
      },
      {
        number: "08", title: "What I would improve next", navTitle: "Next",
        summary: "Close the refund integration gap, then strengthen callback reconciliation and show campaign money states in one operational view.",
        paragraphs: ["I would implement real provider refund calls and reconciliation before presenting auto-decline as refunded. Next I would make survey completion processing fully atomic around completion creation and reward grant, add a replay/reconciliation queue for provider callbacks, and instrument budget exhaustion, duplicate callbacks, payout latency, and unresolved transactions. For the broader brief, I would define ride and Colis domain contracts before connecting wallet value to fares or delivery fees."],
        callout: { label: "Next success measures", text: "Eligible completion-to-reward rate · duplicate callback rate · budget reconciliation variance · payout settlement time · refund confirmation age." },
        layout: ["paragraphs", "callout"]
      },
    ],
  },
];

export default caseStudies;
