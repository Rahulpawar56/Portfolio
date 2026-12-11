import { NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { cn } from '../utils/cn';
import { navItems } from '../data/navigation';
import './NavMenu.css';

export function NavMenu({ theme, onToggleTheme, onNavigate }) {
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <div className="nav-menu">
      <nav aria-label="Primary">
        <ul className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => cn('nav-item', isActive && 'is-active')}
                  onClick={onNavigate}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        className="nav-theme"
        onClick={onToggleTheme}
        aria-label={`Switch to ${nextTheme} theme`}
      >
        {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
        <span>{theme === 'light' ? 'Dark theme' : 'Light theme'}</span>
      </button>
    </div>
  );
}

export default NavMenu;
