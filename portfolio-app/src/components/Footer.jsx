import { profile } from '../data/profile';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>Built with React and Vite</p>
    </footer>
  );
}

export default Footer;
