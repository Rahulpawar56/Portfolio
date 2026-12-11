import { Briefcase, GraduationCap, Route, UserRound } from 'lucide-react';
import { profile } from '../data/profile';
import './Background.css';

const responsibilities = [
  'Build and maintain REST APIs, middleware and business logic for payment and booking workflows.',
  'Build Angular admin and merchant consoles and connect them to Express backends.',
  'Design data models and queries in MongoDB (Mongoose) and MySQL (Prisma).',
  'Secure services with session controls, RBAC, request signatures, IP whitelisting and audit logs.',
  'Debug issues across services, write Jest and Vitest tests, and fix SonarQube findings.',
  'Work with teammates through feature branches, code reviews and Jira-tracked sprints.',
];

// Ordered by when I first contributed to each codebase.
const journey = [
  { app: 'VePay Admin Panel', work: 'Sessions, acquirer configuration, webhook logs, velocity monitoring, audit.' },
  { app: 'VePay Merchant Panel', work: 'Reconciliation, refunds, webhooks, dashboards, activity audit.' },
  { app: 'VePay Hosted Payment Page', work: 'Gateway integrations with tests, order-journey and saved-card tracking.' },
  { app: 'Cinema Engine', work: 'POS integration, concessions, Zod validation, IP whitelisting, audit logs.' },
  { app: 'Cinema Admin', work: 'Scheduler screens, email templates, roles wizard, auth flows, bookings.' },
  { app: 'Vecinema Admin', work: 'Ticket templates, IP whitelisting, confirmation emails, activity logs.' },
  { app: 'Vecinema Engine', work: 'Ticket download, QR codes, transactions API, direct-intent payments.' },
];

function CardHeading({ icon, children, id }) {
  const Icon = icon;
  return (
    <h2 className="bg-heading" id={id}>
      <span className="bg-heading-icon" aria-hidden="true">
        <Icon size={18} />
      </span>
      {children}
    </h2>
  );
}

function TimelineEntry({ item }) {
  return (
    <li className="timeline-item">
      <div className="timeline-entry">
        <h3 className="timeline-title">{item.title}</h3>
        <p className="timeline-org">{item.institution}</p>
        {item.detail && <p className="timeline-detail">{item.detail}</p>}
        <ul className="bg-pills">
          <li className="bg-pill">{item.period}</li>
          <li className="bg-pill bg-pill--outline">{item.result}</li>
        </ul>
      </div>
    </li>
  );
}

const Background = () => (
  <div className="page-enter">
    <title>{`Background · ${profile.shortName}`}</title>
    <header className="page-head">
      <h1 className="page-title">Background</h1>
      <p className="page-lead">Who I am, where I studied and what I work on.</p>
    </header>

    <div className="bg-grid">
      <section className="card bg-about" aria-labelledby="bg-about">
        <CardHeading icon={UserRound} id="bg-about">
          About me
        </CardHeading>
        <div className="bg-about-text">
          <p>
            I’m a software engineer with {profile.experience} of experience at {profile.company}.
            I work across the full stack of two platforms: VePay, a payment orchestration
            platform, and Vecinema, a white-label cinema ticket booking platform.
          </p>
          <p>
            Most of my work is on the backend. I write REST APIs and middleware in Node.js and
            Express and design data models in MongoDB and MySQL. I also handle the details that
            matter when money and seats are involved: input validation, signed requests,
            idempotent callbacks and audit trails. On the frontend, I build the Angular admin and
            merchant consoles that operations teams use every day.
          </p>
          <p>
            Before I change an existing system, I read how it actually works. I count tests,
            SonarQube findings and useful logs as part of a feature, and when something breaks I
            trace it through the whole request rather than patching the symptom.
          </p>
        </div>
      </section>

      <section className="card bg-timeline-card" aria-labelledby="bg-education">
        <CardHeading icon={GraduationCap} id="bg-education">
          Education
        </CardHeading>
        <div className="bg-scroll" tabIndex={0} role="region" aria-labelledby="bg-education">
          <ol className="timeline">
            {profile.education.map((item) => (
              <TimelineEntry key={item.title} item={item} />
            ))}
          </ol>
          <h3 className="timeline-group">Certification</h3>
          <ol className="timeline">
            {profile.certifications.map((item) => (
              <TimelineEntry key={item.title} item={item} />
            ))}
          </ol>
        </div>
      </section>

      <section className="card bg-timeline-card" aria-labelledby="bg-experience">
        <CardHeading icon={Briefcase} id="bg-experience">
          Professional experience
        </CardHeading>
        <div className="bg-scroll" tabIndex={0} role="region" aria-labelledby="bg-experience">
          <ol className="timeline">
            <li className="timeline-item">
              <div className="timeline-entry">
                <h3 className="timeline-title">{profile.title}</h3>
                <p className="timeline-org">{profile.company}</p>
                <ul className="bg-pills">
                  <li className="bg-pill">{profile.experience} · Present</li>
                </ul>
                <ul className="bg-list">
                  {responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="card bg-journey" aria-labelledby="bg-journey">
        <CardHeading icon={Route} id="bg-journey">
          Engineering journey
        </CardHeading>
        <p className="bg-journey-note">Codebases in the order I started contributing to them.</p>
        <ol className="journey">
          {journey.map((step) => (
            <li key={step.app} className="journey-step">
              <span className="journey-app">{step.app}</span>
              <span className="journey-work">{step.work}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  </div>
);

export default Background;
