import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProject, projects } from '../data/projects';
import { profile } from '../data/profile';
import SequenceFlow from '../components/SequenceFlow';
import NotFound from './NotFound';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const other = projects.find((p) => p.slug !== project.slug);

  return (
    <article className="case page-enter">
      <title>{`${project.name}: ${project.kind} · ${profile.shortName}`}</title>
      <meta name="description" content={project.summary} />

      <header className="case-hero">
        <Link to="/projects" className="case-back">
          <ArrowLeft size={16} aria-hidden="true" />
          All projects
        </Link>
        <p className="project-kind">{project.kind}</p>
        <h1 className="case-title">{project.name}</h1>
        <p className="case-summary">{project.summary}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </header>

      <section className="case-section" aria-labelledby="case-role">
        <h2 id="case-role" className="case-heading">
          My role
        </h2>
        <p className="case-role">{project.role}</p>
      </section>

      <section className="case-section" aria-labelledby="case-arch">
        <h2 id="case-arch" className="case-heading">
          Architecture
        </h2>
        <div className="case-apps">
          {project.apps.map((app) => (
            <div key={app.name} className="case-app">
              <h3>{app.name}</h3>
              <p className="case-app-stack">{app.stack}</p>
              <p>{app.description}</p>
            </div>
          ))}
        </div>
        <SequenceFlow title={project.flow.title} lanes={project.flow.lanes} steps={project.flow.steps} />
      </section>

      <section className="case-section" aria-labelledby="case-built">
        <h2 id="case-built" className="case-heading">
          What I built
        </h2>
        <div className="case-contrib">
          {project.contributions.map((group) => (
            <div key={group.area} className="case-contrib-group">
              <h3>{group.area}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-challenges">
        <h2 id="case-challenges" className="case-heading">
          Problems and solutions
        </h2>
        <dl className="case-challenges">
          {project.challenges.map((c) => (
            <div key={c.problem} className="case-challenge">
              <dt>{c.problem}</dt>
              <dd>{c.solution}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="case-next">
        <p>Next case study</p>
        <Link to={`/projects/${other.slug}`} className="case-next-link">
          {other.name}: {other.kind}
        </Link>
      </footer>
    </article>
  );
};

export default ProjectDetail;
