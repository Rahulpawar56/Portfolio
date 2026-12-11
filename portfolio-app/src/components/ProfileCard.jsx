import { Briefcase, Download, Github, Mail, MapPin, Phone } from 'lucide-react';
import profileImage from '../assets/images/photo1.jpeg';
import { profile } from '../data/profile';
import { coreSkills } from '../data/navigation';
import './ProfileCard.css';

export function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="profile-id">
        <img
          src={profileImage}
          alt={`Portrait of ${profile.name}`}
          className="profile-photo"
          width="160"
          height="200"
        />
        <p className="profile-name">{profile.name}</p>
        <p className="profile-role">{profile.title}</p>
        <p className="profile-company">{profile.company}</p>
      </div>

      <ul className="profile-contact">
        <li>
          <Mail size={16} aria-hidden="true" />
          <a href={`mailto:${profile.email}`} className="profile-email">
            {profile.email}
          </a>
        </li>
        <li>
          <Phone size={16} aria-hidden="true" />
          <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
        </li>
        <li>
          <MapPin size={16} aria-hidden="true" />
          <span>{profile.location}</span>
        </li>
        <li>
          <Briefcase size={16} aria-hidden="true" />
          <span>{profile.experience} experience</span>
        </li>
      </ul>

      <div className="profile-skills">
        <p className="profile-skills-title">Core skills</p>
        <ul className="profile-skill-list">
          {coreSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="profile-links">
        <a
          href={profile.github}
          className="profile-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          title="GitHub"
        >
          <Github size={18} aria-hidden="true" />
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="profile-link"
          aria-label="Send an email"
          title="Email"
        >
          <Mail size={18} aria-hidden="true" />
        </a>
        <a
          href={profile.resumeUrl}
          className="profile-link"
          download
          aria-label="Download resume"
          title="Download resume"
        >
          <Download size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default ProfileCard;
