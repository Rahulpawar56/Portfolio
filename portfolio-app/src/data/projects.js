// Case-study content. Every statement here is backed by the source code and git
// history of the respective projects. Client, vendor and acquirer names, hosts
// and endpoint paths are intentionally omitted.

export const projects = [
  {
    slug: 'vepay',
    name: 'VePay',
    kind: 'Payment orchestration platform',
    tagline:
      'Payment platform with an admin console, a merchant dashboard and a hosted payment page that routes every transaction.',
    summary:
      'A payment platform made of three applications: an admin console that configures merchants, routing and risk; a merchant dashboard for transactions, refunds and payouts; and a hosted payment page that authenticates each payment request, picks an acquirer and runs the payment from checkout to confirmation.',
    role:
      'Full-stack contributor across all three applications, and the most active committer on the Merchant Panel. I worked on authentication and sessions, payment gateway integrations, webhooks, reconciliation and refunds, risk configuration, dashboards and code-quality fixes.',
    stack: ['Angular 21', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'Jest', 'Vitest', 'SonarQube'],
    apps: [
      {
        name: 'Admin Panel',
        stack: 'Angular 21 · Express 5 · MongoDB · node-cron',
        description:
          'Operations console for onboarding merchants and configuring per-merchant routing rules, velocity limits, BIN ranges, card-scheme lists and fraud blocklists. Includes refunds, chargebacks, settlements, payouts, scheduled reports and an immutable audit log of admin actions.',
      },
      {
        name: 'Merchant Panel',
        stack: 'Angular 21 · Express · MongoDB · Vitest',
        description:
          'Self-service dashboard for merchants: transactions, refunds, reconciliation, settlements, payouts, API keys, webhooks, payment links, role management and dashboards.',
      },
      {
        name: 'Hosted Payment Page',
        stack: 'Node.js · Express 5 · EJS · MongoDB · Jest',
        description:
          'The payment API and the hosted checkout page. It validates payment intents, encrypts card data in the browser, routes each payment through a rule engine to a gateway adapter, handles 3-D Secure, signed webhooks and status checks, and redirects the customer back to the merchant.',
      },
    ],
    flow: {
      title: 'How a payment moves through VePay',
      lanes: [
        { id: 'admin', label: 'Admin Panel' },
        { id: 'merchant', label: 'Merchant' },
        { id: 'customer', label: 'Customer' },
        { id: 'hpp', label: 'Hosted page' },
        { id: 'gateway', label: 'Gateway' },
      ],
      steps: [
        {
          from: 'admin',
          to: 'hpp',
          label: 'Routing & risk rules',
          title: 'Configure routing and risk rules',
          detail:
            'Operations teams set per-merchant routing rules, velocity limits, BIN ranges and card-scheme allow and block lists in the Admin Panel. Overlapping BIN ranges are rejected, and every change is written to an audit log. The hosted page reads this configuration at payment time.',
        },
        {
          from: 'merchant',
          to: 'hpp',
          label: 'Create payment intent',
          title: 'Validate the payment intent',
          detail:
            'The merchant’s server creates a payment intent. Before an order exists, a middleware chain authenticates the merchant, validates the request schema, verifies an optional HMAC-SHA256 request hash and enforces currency and velocity limits.',
        },
        {
          from: 'customer',
          to: 'hpp',
          label: 'Encrypted card details',
          title: 'Collect card details securely',
          detail:
            'The customer opens the hosted checkout. Card details are encrypted in the browser as a JWE (RSA-OAEP-256 with AES-256-GCM) and decrypted only on the server. Sensitive values are masked before they reach the logs.',
        },
        {
          from: 'hpp',
          to: 'hpp',
          label: 'Rule engine',
          title: 'Choose an acquirer',
          detail:
            'The rule engine evaluates the merchant’s rules against the card BIN, geo-IP country and platform. If no rule matches, it falls back to priority order or success-rate ranking, and skips any acquirer currently marked as down.',
        },
        {
          from: 'hpp',
          to: 'gateway',
          label: 'Create order',
          title: 'Call the gateway through an adapter',
          detail:
            'Every gateway implements the same client interface: create order, check status, handle webhook. Adding a gateway means writing a new adapter and its tests. The payment flow itself stays the same.',
        },
        {
          from: 'hpp',
          to: 'customer',
          label: '3-D Secure redirect',
          title: 'Authenticate the cardholder',
          detail:
            'Where the card requires it, the customer is sent to issuer authentication through a generated form and returns to a callback on the hosted page.',
        },
        {
          from: 'gateway',
          to: 'hpp',
          label: 'Signed webhook',
          title: 'Verify the gateway webhook',
          detail:
            'The raw request body is kept so the HMAC signature can be checked byte for byte with a timing-safe comparison. Webhook handling is idempotent, so a repeated delivery never overwrites a final payment state.',
        },
        {
          from: 'hpp',
          to: 'merchant',
          label: 'Redirect & status',
          title: 'Return to the merchant',
          detail:
            'The customer goes back to the merchant’s success or failure URL, and the merchant can confirm the result through a rate-limited status API. Each step is recorded in an order-journey log, and merchants see the transaction in the Merchant Panel for refunds and reconciliation.',
        },
      ],
    },
    contributions: [
      {
        area: 'Authentication & sessions',
        items: [
          'Built single-active-session enforcement with device tracking and session revocation in both panels, and refactored session and token validation.',
          'Added protection against user enumeration on password reset, password-reset link verification, and validated registration inputs with tests.',
        ],
      },
      {
        area: 'Payments & gateways',
        items: [
          'Completed seamless and non-seamless gateway integrations on the hosted page, each with its own Jest tests. Added non-seamless refund support, a checkout bridge page, and session persistence for a buy-now-pay-later gateway.',
          'Added order-journey tracking across the loyalty points-redemption lifecycle and for saved-card payments, so support can trace each step of a transaction.',
          'Built the admin UI for acquirer credentials and acquirer status-code mapping, covering the controller, model and interface.',
        ],
      },
      {
        area: 'Merchant operations',
        items: [
          'Built reconciliation endpoints and screens, and carried failure-reason details through orders, reports and reconciliation output.',
          'Improved refunds (raw-amount tracking, validation, logging) and built the chargeback screens and bulk payout upload.',
          'Added webhook logging with resend, webhook journey logs, and a feature for sending custom webhooks.',
          'Built a bank dashboard with KPI cards and charts, the request-payment module and URL whitelisting.',
        ],
      },
      {
        area: 'Risk, audit & quality',
        items: [
          'Built velocity-monitoring tools: bulk BIN upload, export and audit logging. Added IP validation and audit history to smart-routing rules.',
          'Added detailed change tracking to the activity audit, email-alert configuration with rules and conditions, secure logo upload with image validation, and prevention of duplicate merchants.',
          'Fixed SonarQube and Snyk findings, removed hard-coded token keys from configuration, and refactored the health-check service.',
        ],
      },
    ],
    challenges: [
      {
        problem: 'The same account could stay signed in on several devices with no way to end those sessions.',
        solution:
          'A session store with device tracking that enforces one active session, lets users switch devices on purpose, and lets them revoke sessions.',
      },
      {
        problem: 'Webhook failures were hard to diagnose and fix for merchants.',
        solution:
          'Webhook delivery logs with journey tracking, plus resend and custom-webhook actions, so operations can see what was sent and send it again.',
      },
      {
        problem: 'Points-redemption and saved-card payments were difficult to trace end to end.',
        solution:
          'Order-journey tracking at each lifecycle step of both flows, backed by unit tests.',
      },
    ],
  },
  {
    slug: 'vecinema',
    name: 'Vecinema',
    kind: 'Cinema ticket booking platform',
    tagline:
      'White-label cinema booking across four apps: seat holds, payments, ticket templates, QR codes and confirmation emails.',
    summary:
      'A white-label cinema booking platform for partner apps. A tenant-facing booking engine handles orders, payments, tickets and notifications. A cinema engine integrates with the cinema POS and caches its catalogue. Two admin panels operate them.',
    role:
      'Contributor across all four applications, and the most active committer on both admin panels. I built ticket generation from dynamic templates, order QR codes, booking confirmation emails, IP whitelisting and audit logging, Zod validation, admin tooling and parts of the payment flow.',
    stack: ['Node.js', 'TypeScript', 'Express 5', 'Prisma', 'MySQL', 'MongoDB', 'Zod', 'Angular', 'Jest'],
    apps: [
      {
        name: 'Vecinema Engine',
        stack: 'TypeScript · Express 5 · Prisma · MySQL · Jest',
        description:
          'Tenant-facing booking API: seat holds, concessions, offers, orders, payment through VePay, ticket download, QR codes, tenant webhooks and transaction history. Each tenant is authenticated, IP-whitelisted and audit-logged.',
      },
      {
        name: 'Cinema Engine',
        stack: 'TypeScript · Express 5 · Mongoose · MongoDB · Jest',
        description:
          'Integration layer over the cinema POS. It serves cached catalogue and seat-plan data, manages user sessions and seat holds, completes and cancels orders, and selects supplier credentials per tenant.',
      },
      {
        name: 'Vecinema Admin',
        stack: 'Angular 21 · Express 5 · Prisma · MySQL · node-cron',
        description:
          'Configures the booking engine through a shared database: tenants, engine and payment endpoints, ticket templates, request-hash fields and IP whitelists. Its scheduler sends order confirmation emails, and it shows activity logs, user-agent logs and booking reports.',
      },
      {
        name: 'Cinema Admin',
        stack: 'Angular 21 · Express 5 · MongoDB · node-cron',
        description:
          'Operates the cinema engine: a tenant onboarding and verification workflow, supplier credentials, bookings, reports, email templates and SMTP settings. A job scheduler syncs the catalogue with retries and exponential backoff, and records the result of every run.',
      },
    ],
    flow: {
      title: 'How a ticket gets booked',
      lanes: [
        { id: 'partner', label: 'Partner app' },
        { id: 'vecinema', label: 'Vecinema Engine' },
        { id: 'cinema', label: 'Cinema Engine' },
        { id: 'pos', label: 'Cinema POS' },
        { id: 'vepay', label: 'VePay' },
      ],
      steps: [
        {
          from: 'partner',
          to: 'vecinema',
          label: 'Authenticated request',
          title: 'Authenticate the tenant',
          detail:
            'Every call carries tenant credentials and is checked against that tenant’s IP whitelist, which accepts exact IPv4 and IPv6 addresses, CIDR blocks and ranges. A per-tenant HMAC request hash can also be required. Tenant context follows the request through AsyncLocalStorage, and each call is audit-logged with its parsed user agent.',
        },
        {
          from: 'vecinema',
          to: 'cinema',
          label: 'Showtimes & seat plan',
          title: 'Load showtimes and seats',
          detail:
            'Cinema engine endpoints are stored as per-tenant configuration and cached, so concurrent cache misses share one database query. The cinema engine serves catalogue data from a MongoDB cache that is kept in sync by scheduled jobs.',
        },
        {
          from: 'cinema',
          to: 'pos',
          label: 'Hold seats',
          title: 'Hold the selected seats',
          detail:
            'A POS user session is created and the seats are held until the POS expiry time. If the seat price doesn’t match, the order fails instead of booking at the wrong price. Holds can be extended or released.',
        },
        {
          from: 'partner',
          to: 'vecinema',
          label: 'Food & offers',
          title: 'Add concessions and offers',
          detail:
            'Food and beverage items are attached to the order. Offers are validated, locked and applied, and any card-BIN restriction on an offer is passed to the payment step.',
        },
        {
          from: 'vecinema',
          to: 'vepay',
          label: 'Create payment',
          title: 'Start the payment',
          detail:
            'A VePay payment intent is created with return URLs. A direct flow also supports saved cards and payments split between points and card.',
        },
        {
          from: 'vepay',
          to: 'vecinema',
          label: 'Payment callback',
          title: 'Confirm the payment',
          detail:
            'The callback re-checks the payment status with VePay rather than trusting the redirect. Orders already in a final state are skipped, so a repeated callback can’t book twice.',
        },
        {
          from: 'vecinema',
          to: 'cinema',
          label: 'Signed order complete',
          title: 'Complete the booking',
          detail:
            'The order-complete request is signed with HMAC-SHA256 and verified by the cinema engine, which completes the order with the POS. The booking reference, taxes, price split and show details are stored on the order.',
        },
        {
          from: 'vecinema',
          to: 'partner',
          label: 'Ticket, QR & webhook',
          title: 'Issue the ticket',
          detail:
            'A QR code encoding the booking reference is generated without blocking the callback, and the tenant receives a webhook. Tickets for paid orders are rendered from HTML templates managed in the admin panel. A scheduler job then sends the confirmation email with a price, VAT and offer breakdown. It retries on failure, and a unique key stops the same email going out twice.',
        },
      ],
    },
    contributions: [
      {
        area: 'Tickets & notifications',
        items: [
          'Built ticket download from dynamic HTML templates, including the order-to-template data mapping and a template filler that supports variables, conditionals and loops over payments. Tickets download only for paid orders.',
          'Added QR code generation for orders, encoding the booking reference.',
          'Built the order confirmation email (price breakdown, show times, offers and tax) that the admin scheduler sends, and was the main author of the engine’s email microservice, with per-tenant SMTP configuration and email audit logs.',
        ],
      },
      {
        area: 'Security & tenancy',
        items: [
          'Built IP-whitelisting middleware for exact IPv4 and IPv6 addresses, CIDR blocks and ranges, with tenant context and tests, in both engines.',
          'Added IP and user-agent audit logging (MongoDB in the cinema engine, MySQL in the booking engine), request-hash and signature middleware, and currency authentication.',
        ],
      },
      {
        area: 'Booking & payments',
        items: [
          'Built the direct-intent payment flow with saved cards and points/card split, the apply-offer endpoint, B2B offer transaction endpoints, and tenant-specific VePay configuration.',
          'Built the transactions API and extended orders with show metadata, venue, screen and tax details. Added a ticket-tax utility, fixed timezone handling and switched showtimes to a 12-hour format.',
          'Built the first concessions endpoint and early POS integration work: film genres, sessions and dynamic access tokens. Also added order-status changes, POS error handling with tests and log-retrieval endpoints.',
        ],
      },
      {
        area: 'Admin panels',
        items: [
          'Built ticket-template management end to end: Prisma model, migration, API, dependency-injection wiring and Angular screens.',
          'Built the job-scheduler screens (job handlers, pagination, toggles, run errors), email templates, email alerts and SMTP configuration.',
          'Built auth flows: OTP resend with a temporary token, temporary passwords with forced change, refresh tokens moved to session cookies, and account deactivation.',
          'Built tenant management (hash configuration across multiple systems, RSA keys, status, timezones), a three-step role-creation wizard with role cloning, tenant users, activity logs with export, and booking views with status filters.',
        ],
      },
      {
        area: 'Validation & quality',
        items: [
          'Built Zod validation that generates schemas from Mongoose models, with nested filters, query operators, ObjectId checks and validation of date and currency filters, all with tests.',
          'Refactored the validation middleware, added booking-context logs for offers and concessions, and set up SonarQube analysis.',
        ],
      },
    ],
    challenges: [
      {
        problem: 'A payment redirect alone doesn’t prove the customer paid, and callbacks can arrive more than once.',
        solution:
          'Re-verify the status with the payment service on callback, skip orders already in a final state, and sign the order-complete call so the cinema engine can trust it.',
      },
      {
        problem: 'Each partner needs its own ticket layout without a code change.',
        solution:
          'Admin-managed HTML templates filled from mapped order data with variables, conditionals and loops, served only for paid orders.',
      },
      {
        problem: 'Partner APIs had to accept calls only from known networks.',
        solution:
          'Per-tenant IP whitelisting for IPv4 and IPv6 addresses, CIDR blocks and ranges, with an audit row recorded for every call.',
      },
    ],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);

// This site: the one project with public code.
export const portfolioSite = {
  name: 'Developer Portfolio',
  kind: 'Personal project',
  tagline: 'This site: React and Vite, an interactive terminal, flow-based case studies and a working contact form.',
  summary:
    'This site. React 19 and Vite with route-based views, an interactive terminal, sequence-diagram case studies, a validated contact form with auto-reply, and dark and light themes.',
  stack: ['React 19', 'Vite', 'React Router', 'CSS', 'EmailJS'],
  repo: 'https://github.com/Rahulpawar56/Portfolio',
};
