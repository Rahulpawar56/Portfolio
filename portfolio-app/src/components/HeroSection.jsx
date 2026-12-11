import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Send } from 'lucide-react';
import { profile } from '../data/profile';
import Terminal from './Terminal';
import './HeroSection.css';

const ROLES = ['Software Engineer', 'Backend Developer', 'Full-Stack Developer'];

// Decorative backdrop: an illustrative Express middleware, not code from any client project.
const BACKDROP = `// rahul-pawar/portfolio
import express from 'express';

const app = express();
app.use(express.json({ limit: '20kb' }));

app.post('/orders', verifySignature, async (req, res) => {
  const order = await orders.create(validate(req.body));
  res.status(201).json({ id: order.id, status: order.status });
});

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.status ?? 500).json({ message: err.message });
});`;

function useTypewriter(words) {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [state, setState] = useState({ word: 0, length: reduceMotion ? words[0].length : 0, deleting: false });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const current = words[state.word];
    let delay = state.deleting ? 45 : 95;
    if (!state.deleting && state.length === current.length) delay = 1800;
    if (state.deleting && state.length === 0) delay = 350;

    const timer = setTimeout(() => {
      setState((s) => {
        const word = words[s.word];
        if (!s.deleting && s.length === word.length) return { ...s, deleting: true };
        if (s.deleting && s.length === 0) return { word: (s.word + 1) % words.length, length: 0, deleting: false };
        return { ...s, length: s.length + (s.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [state, words, reduceMotion]);

  return words[state.word].slice(0, state.length);
}

export function HeroSection() {
  const role = useTypewriter(ROLES);

  return (
    <div className="hero">
      <pre className="hero-backdrop" aria-hidden="true">
        {BACKDROP}
      </pre>

      <div className="hero-copy">
        <p className="hero-greeting">Hi, I’m</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">
          <span className="visually-hidden">{profile.title}</span>
          <span aria-hidden="true">
            {role}
            <span className="hero-caret" />
          </span>
        </p>

        <p className="hero-lead">
          {profile.experience} building the systems behind payments and cinema ticket booking:
          REST APIs that validate and route transactions, services that hold seats and issue
          tickets, and the admin platforms that operate them.
        </p>

        <div className="hero-actions">
          <Link to="/projects" className="btn btn-primary">
            View projects
          </Link>
          <a href={profile.resumeUrl} className="btn btn-ghost" download>
            <Download size={16} aria-hidden="true" />
            Download resume
          </a>
          <Link to="/contact" className="btn-link hero-contact">
            <Send size={15} aria-hidden="true" />
            Contact me
          </Link>
        </div>
      </div>

      <div className="hero-terminal">
        <Terminal />
      </div>
    </div>
  );
}

export default HeroSection;
