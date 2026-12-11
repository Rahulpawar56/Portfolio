import { profile } from '../data/profile';
import './Approach.css';

const principles = [
  {
    title: 'Understand the system first',
    body: 'I trace a request through every service it touches before I change anything.',
    example: 'Mapped the booking flow across two engines, a POS and a payment service before adding signed order completion.',
  },
  {
    title: 'Design the API, then the screen',
    body: 'Clear contracts, consistent errors and validated inputs come before UI work.',
    example: 'Zod schemas generated from data models, so filters and queries are validated in one place.',
  },
  {
    title: 'Treat security as a feature',
    body: 'Authentication, authorization and auditability are part of the definition of done.',
    example: 'Single-session enforcement, per-tenant IP whitelisting and audit logs for every API call.',
  },
  {
    title: 'Make failures safe to retry',
    body: 'Payments and bookings must survive duplicate callbacks and partial failures.',
    example: 'Callbacks re-verify payment status and skip orders that are already final.',
  },
  {
    title: 'Keep code reusable and readable',
    body: 'Small modules, shared utilities and adapters instead of copy-pasted branches.',
    example: 'Gateway integrations written against one client interface, each with its own tests.',
  },
  {
    title: 'Prove it with tests and tooling',
    body: 'Unit tests, SonarQube and readable logs let the next person move quickly.',
    example: 'Jest suites for middleware and gateway clients, SonarQube setup, and journey logs for support.',
  },
];

const Approach = () => (
  <div className="page-enter">
    <title>{`Approach · ${profile.shortName}`}</title>
    <header className="page-head">
      <h1 className="page-title">How I work</h1>
      <p className="page-lead">The habits behind the code, each with an example from my projects.</p>
    </header>

    <ul className="principles">
      {principles.map((p) => (
        <li key={p.title} className="card principle">
          <h2 className="card-title">{p.title}</h2>
          <p className="principle-body">{p.body}</p>
          <p className="principle-example">
            <span className="visually-hidden">Example: </span>
            {p.example}
          </p>
        </li>
      ))}
    </ul>

    <p className="card approach-note">
      I keep learning on the job: reading unfamiliar codebases, picking up new tools such as
      Prisma and SonarQube when a project needs them, and using AI coding assistants for
      exploration and test scaffolding while reviewing everything they produce.
    </p>
  </div>
);

export default Approach;
