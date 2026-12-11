import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import './Terminal.css';

const PROMPT = 'rahul@portfolio:~$';
const INTRO_COMMAND = 'whoami';

const COMMANDS = {
  help: {
    hint: 'list available commands',
    run: () => [
      'Available commands:',
      ...Object.entries(COMMANDS).map(([name, cmd]) => (
        <span key={name}>
          <span className="term-cmd">{name.padEnd(10)}</span>
          {cmd.hint}
        </span>
      )),
    ],
  },
  whoami: {
    hint: 'who I am',
    run: () => [
      `${profile.name}`,
      `${profile.title} · ${profile.experience} experience`,
      'Payments, cinema booking, REST APIs, admin platforms.',
    ],
  },
  projects: {
    hint: 'featured projects',
    run: () =>
      projects.map((project) => (
        <span key={project.slug}>
          <Link className="term-link" to={`/projects/${project.slug}`}>
            {project.slug.padEnd(10)}
          </Link>
          {project.kind}
        </span>
      )),
  },
  stack: {
    hint: 'technologies I use',
    run: () =>
      skillGroups.map(({ group, skills }) => (
        <span key={group}>
          <span className="term-cmd">{group.toLowerCase().padEnd(18)}</span>
          {skills.map((s) => s.name).join(', ')}
        </span>
      )),
  },
  vepay: {
    hint: 'payment platform summary',
    run: () => projectSummary('vepay'),
  },
  vecinema: {
    hint: 'cinema booking summary',
    run: () => projectSummary('vecinema'),
  },
  contact: {
    hint: 'how to reach me',
    run: () => [
      <span key="email">
        email{'    '}
        <a className="term-link" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </span>,
      <span key="phone">
        phone{'    '}
        <a className="term-link" href={profile.phoneHref}>
          {profile.phoneDisplay}
        </a>
      </span>,
      <span key="github">
        github{'   '}
        <a className="term-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          {profile.githubHandle}
        </a>
      </span>,
    ],
  },
  resume: {
    hint: 'download my resume',
    run: () => [
      <a key="resume" className="term-link" href={profile.resumeUrl} download>
        Download Rahul-Pawar-Resume.pdf
      </a>,
    ],
  },
  clear: {
    hint: 'clear the screen',
    run: () => null,
  },
};

function projectSummary(slug) {
  const project = projects.find((p) => p.slug === slug);
  return [
    `${project.name}: ${project.kind}`,
    `apps     ${project.apps.map((a) => a.name).join(', ')}`,
    `stack    ${project.stack.join(', ')}`,
    <Link key="link" className="term-link" to={`/projects/${slug}`}>
      Open the case study
    </Link>,
  ];
}

function execute(raw) {
  const name = raw.trim().toLowerCase();
  if (!name) return [];
  const command = COMMANDS[name];
  if (!command) return [`command not found: ${name}. Type "help" to see what's available.`];
  return command.run();
}

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function Terminal() {
  const [reduceMotion] = useState(prefersReducedMotion);
  const [entries, setEntries] = useState(() =>
    reduceMotion ? [{ command: INTRO_COMMAND, output: execute(INTRO_COMMAND) }] : [],
  );
  const [input, setInput] = useState('');
  const [typed, setTyped] = useState(reduceMotion ? null : '');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  // One orchestrated moment: type the intro command once, then hand over to the visitor.
  useEffect(() => {
    if (typed === null) return undefined;
    if (typed.length < INTRO_COMMAND.length) {
      const timer = setTimeout(() => setTyped(INTRO_COMMAND.slice(0, typed.length + 1)), 110);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setEntries([{ command: INTRO_COMMAND, output: execute(INTRO_COMMAND) }]);
      setTyped(null);
    }, 350);
    return () => clearTimeout(timer);
  }, [typed]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [entries]);

  const run = (command) => {
    const output = execute(command);
    if (command.trim().toLowerCase() === 'clear') {
      setEntries([]);
    } else {
      setEntries((prev) => [...prev, { command, output }].slice(-30));
    }
    if (command.trim()) setHistory((prev) => [command, ...prev].slice(0, 20));
    setHistoryIndex(-1);
    setInput('');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    run(input);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(Math.max(next, -1));
      setInput(next >= 0 ? history[next] : '');
    } else if (e.key === 'Tab' && input) {
      const match = Object.keys(COMMANDS).find((name) =>
        name.startsWith(input.trim().toLowerCase()),
      );
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const isTyping = typed !== null;

  return (
    <div
      className="term"
      onClick={() => !isTyping && inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="term-bar">
        <span className="term-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="term-title">Interactive terminal</span>
      </div>

      <div
        ref={bodyRef}
        className="term-body"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {entries.map((entry, i) => (
          <div key={i} className="term-entry">
            <p>
              <span className="term-prompt">{PROMPT}</span> {entry.command}
            </p>
            {entry.output?.map((line, j) => (
              <p key={j} className="term-output">
                {line}
              </p>
            ))}
          </div>
        ))}

        {isTyping ? (
          <p aria-hidden="true">
            <span className="term-prompt">{PROMPT}</span> {typed}
            <span className="term-caret" />
          </p>
        ) : (
          <form className="term-input-row" onSubmit={onSubmit}>
            <label htmlFor="term-input" className="term-prompt">
              {PROMPT}
            </label>
            <input
              ref={inputRef}
              id="term-input"
              className="term-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="send"
              aria-describedby="term-hint"
            />
          </form>
        )}
      </div>

      <div className="term-suggestions" id="term-hint">
        <span className="visually-hidden">Type a command and press Enter. Try:</span>
        {['help', 'projects', 'stack', 'contact'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="term-chip"
            onClick={(e) => {
              e.stopPropagation();
              if (!isTyping) run(cmd);
            }}
            disabled={isTyping}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Terminal;
