// Skills are limited to technologies that appear in my own commits or tooling.
// `usedIn` powers the technology explorer.
export const skillGroups = [
  {
    group: 'Backend',
    skills: [
      { name: 'Node.js', usedIn: 'VePay, Vecinema', note: 'All APIs, schedulers and email services.' },
      { name: 'Express', usedIn: 'VePay, Vecinema', note: 'API servers, middleware chains and backend-for-frontend layers.' },
      { name: 'REST APIs', usedIn: 'VePay, Vecinema', note: 'Booking, payment, transaction and admin APIs.' },
      { name: 'TypeScript', usedIn: 'Vecinema, VePay panels', note: 'Typed engines and Angular applications.' },
      { name: 'Zod', usedIn: 'Vecinema', note: 'Request validation, including schemas generated from Mongoose models.' },
      { name: 'node-cron', usedIn: 'VePay, Vecinema', note: 'Scheduled reports, catalogue sync and confirmation emails.' },
      { name: 'Nodemailer', usedIn: 'VePay, Vecinema', note: 'Templated emails with per-tenant SMTP.' },
    ],
  },
  {
    group: 'Frontend',
    skills: [
      { name: 'Angular', usedIn: 'VePay, Vecinema', note: 'Admin and merchant consoles built with standalone components and signals.' },
      { name: 'React', usedIn: 'This portfolio', note: 'Components, hooks and routing.' },
      { name: 'JavaScript', usedIn: 'VePay, Vecinema', note: 'Hosted payment page and Express servers.' },
      { name: 'HTML & CSS', usedIn: 'All projects', note: 'Checkout pages, ticket templates and responsive layouts.' },
      { name: 'RxJS', usedIn: 'VePay, Vecinema', note: 'Data streams and polling in the Angular apps.' },
      { name: 'ECharts', usedIn: 'VePay', note: 'KPI and transaction charts in the merchant dashboard.' },
    ],
  },
  {
    group: 'Data',
    skills: [
      { name: 'MongoDB', usedIn: 'VePay, Cinema Engine', note: 'Orders, sessions, audit logs and catalogue cache.' },
      { name: 'Mongoose', usedIn: 'VePay, Cinema Engine', note: 'Models, indexes and query filters.' },
      { name: 'MySQL', usedIn: 'Vecinema', note: 'Orders, tickets, tenants and audit logs.' },
      { name: 'Prisma', usedIn: 'Vecinema', note: 'Schema, migrations and data access.' },
    ],
  },
  {
    group: 'Security',
    skills: [
      { name: 'JWT & sessions', usedIn: 'VePay, Vecinema', note: 'Single-session enforcement, refresh tokens and OTP flows.' },
      { name: 'RBAC', usedIn: 'VePay, Vecinema', note: 'Roles, permissions and route guards.' },
      { name: 'HMAC signatures', usedIn: 'Vecinema, VePay', note: 'Signed requests between services and request hashes.' },
      { name: 'IP whitelisting', usedIn: 'Vecinema', note: 'IPv4 and IPv6 addresses, CIDR blocks and ranges per tenant.' },
    ],
  },
  {
    group: 'Testing & tooling',
    skills: [
      { name: 'Jest', usedIn: 'VePay, Vecinema', note: 'Unit tests for gateway clients, middleware and services.' },
      { name: 'Vitest', usedIn: 'VePay panels', note: 'Angular component and service specs.' },
      { name: 'SonarQube', usedIn: 'VePay, Vecinema', note: 'Set up analysis and fixed reported issues.' },
      { name: 'Postman', usedIn: 'Vecinema', note: 'API collections for testing endpoints.' },
      { name: 'Git', usedIn: 'All projects', note: 'Feature branches, merges and code review.' },
      { name: 'Jira', usedIn: 'Day to day', note: 'Sprint and issue tracking.' },
      { name: 'AI-assisted development', usedIn: 'Day to day', note: 'AI coding assistants for exploring code, refactoring and writing tests.' },
    ],
  },
];
