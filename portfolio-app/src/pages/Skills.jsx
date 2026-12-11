import { useState } from 'react';
import { cn } from '../utils/cn';
import { skillGroups } from '../data/skills';
import './Skills.css';

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const Skills = () => {
  const [selected, setSelected] = useState(skillGroups[0].skills[0]);

  return (
    <section className="skills" aria-labelledby="skills-title">
      <div className="skills-head">
        <h2 id="skills-title" className="skills-title">
          Technology explorer
        </h2>
        <p className="skills-lead">
          Only what I’ve used in real code. Select a technology to see where it shows up.
        </p>
      </div>

      <div className="skills-detail" aria-live="polite">
        <p className="skills-detail-name">{selected.name}</p>
        <p className="skills-detail-where">{selected.usedIn}</p>
        <p className="skills-detail-note">{selected.note}</p>
      </div>

      <div className="skills-groups">
        {skillGroups.map(({ group, skills }) => (
          <div
            key={group}
            className="card skills-group"
            role="group"
            aria-labelledby={`skills-${slug(group)}`}
          >
            <h3 id={`skills-${slug(group)}`} className="skills-group-title">
              {group}
            </h3>
            <ul className="skills-chips">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <button
                    type="button"
                    className={cn('skill-chip', selected.name === skill.name && 'is-selected')}
                    aria-pressed={selected.name === skill.name}
                    onClick={() => setSelected(skill)}
                  >
                    {skill.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
