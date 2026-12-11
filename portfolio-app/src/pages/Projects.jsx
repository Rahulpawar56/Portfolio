import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { portfolioSite, projects } from '../data/projects';
import { profile } from '../data/profile';
import SequenceFlow from '../components/SequenceFlow';
import Modal from '../components/Modal';
import './Projects.css';

/** Miniature architecture view used as the card's preview image. */
function FlowPreview({ project }) {
  return (
    <div className="preview-window" aria-hidden="true">
      <div className="preview-bar">
        <span />
        <span />
        <span />
        <em>{project.slug}.flow</em>
      </div>
      <div className="preview-body">
        <div className="preview-lanes">
          {project.flow.lanes.map((lane) => (
            <span key={lane.id} className="preview-lane">
              {lane.label}
            </span>
          ))}
        </div>
        <ol className="preview-steps">
          {project.flow.steps.slice(0, 4).map((step) => (
            <li key={step.title}>{step.label}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function TerminalPreview() {
  return (
    <div className="preview-window" aria-hidden="true">
      <div className="preview-bar">
        <span />
        <span />
        <span />
        <em>portfolio.exe</em>
      </div>
      <div className="preview-body preview-term">
        <p>
          <b>$</b> whoami
        </p>
        <p>{profile.name}</p>
        <p>
          <b>$</b> stack
        </p>
        <p>react · vite · router · emailjs</p>
        <p>
          <b>$</b> <i />
        </p>
      </div>
    </div>
  );
}

const Projects = () => {
  const [previewSlug, setPreviewSlug] = useState(null);
  const previewed = projects.find((p) => p.slug === previewSlug);

  return (
    <div className="page-enter">
      <title>{`Projects · ${profile.shortName}`}</title>
      <header className="page-head">
        <h1 className="page-title">Portfolio</h1>
        <p className="page-lead">
          Platforms I build at work, and this site. Preview a flow to see how a request moves
          through the system.
        </p>
      </header>

      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.slug} className="card project-card">
            <FlowPreview project={project} />
            <div className="project-card-body">
              <p className="project-kind">{project.kind}</p>
              <h2 className="project-card-title">{project.name}</h2>
              <p className="project-card-text">{project.tagline}</p>
              <ul className="tag-list" aria-label="Technologies">
                {project.stack.slice(0, 4).map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project-card-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setPreviewSlug(project.slug)}
                aria-haspopup="dialog"
              >
                <Maximize2 size={15} aria-hidden="true" />
                Preview flow
              </button>
              <Link to={`/projects/${project.slug}`} className="btn btn-ghost">
                <ArrowUpRight size={15} aria-hidden="true" />
                Case study
              </Link>
            </div>
          </li>
        ))}

        <li className="card project-card">
          <TerminalPreview />
          <div className="project-card-body">
            <p className="project-kind">{portfolioSite.kind}</p>
            <h2 className="project-card-title">{portfolioSite.name}</h2>
            <p className="project-card-text">{portfolioSite.tagline}</p>
            <ul className="tag-list" aria-label="Technologies">
              {portfolioSite.stack.slice(0, 4).map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className="project-card-actions">
            <a
              href={portfolioSite.repo}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={15} aria-hidden="true" />
              View code
            </a>
          </div>
        </li>
      </ul>

      <p className="project-note">
        VePay and Vecinema are private company platforms, so there is no public demo or source
        code. The flows and case studies describe what I built.
      </p>

      <Modal
        open={Boolean(previewed)}
        title={previewed ? `${previewed.name}: ${previewed.kind}` : ''}
        onClose={() => setPreviewSlug(null)}
      >
        {previewed && (
          <>
            <SequenceFlow
              title={previewed.flow.title}
              lanes={previewed.flow.lanes}
              steps={previewed.flow.steps}
            />
            <div className="modal-actions">
              <Link to={`/projects/${previewed.slug}`} className="btn btn-primary">
                Read the {previewed.name} case study
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Projects;
