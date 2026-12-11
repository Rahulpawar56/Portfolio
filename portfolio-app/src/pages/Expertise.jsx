import { CreditCard, Database, LayoutDashboard, ServerCog, ShieldCheck, Ticket } from 'lucide-react';
import Skills from './Skills';
import { profile } from '../data/profile';
import './Expertise.css';

const areas = [
  {
    icon: ServerCog,
    title: 'Backend & REST APIs',
    body: 'Node.js and Express services with layered middleware: authentication, schema validation with Zod, rate limits, consistent errors and structured logs.',
  },
  {
    icon: CreditCard,
    title: 'Payment systems',
    body: 'Gateway integrations behind a common adapter, payment-intent validation, signed webhooks, refunds, reconciliation and order-journey tracking.',
  },
  {
    icon: Ticket,
    title: 'Cinema booking platforms',
    body: 'Seat holds, concessions and offers, payment callbacks that are safe to repeat, ticket generation from dynamic templates, QR codes and confirmation emails.',
  },
  {
    icon: LayoutDashboard,
    title: 'Admin & merchant panels',
    body: 'Angular consoles for operations teams: dashboards, role management, tenant onboarding, scheduler screens and exportable reports.',
  },
  {
    icon: Database,
    title: 'Databases',
    body: 'MongoDB with Mongoose and MySQL with Prisma: data models, migrations, filtered queries and audit tables.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & quality',
    body: 'Session controls, RBAC, IP whitelisting and request signing, backed by Jest and Vitest tests and SonarQube analysis.',
  },
];

const Expertise = () => (
  <div className="page-enter">
    <title>{`Expertise · ${profile.shortName}`}</title>
    <header className="page-head">
      <h1 className="page-title">My expertise</h1>
      <p className="page-lead">What I build day to day, across payments and ticket booking.</p>
    </header>

    <ul className="expertise-grid">
      {areas.map((area) => {
        const Icon = area.icon;
        return (
          <li key={area.title} className="card expertise-card">
            <span className="expertise-icon" aria-hidden="true">
              <Icon size={20} />
            </span>
            <h2 className="card-title">{area.title}</h2>
            <p>{area.body}</p>
          </li>
        );
      })}
    </ul>

    <Skills />
  </div>
);

export default Expertise;
