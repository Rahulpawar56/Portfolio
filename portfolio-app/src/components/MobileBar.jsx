import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, UserRound, X } from 'lucide-react';
import { profile } from '../data/profile';
import ProfileCard from './ProfileCard';
import NavMenu from './NavMenu';
import './MobileBar.css';

/** Side drawer built on <dialog>: native focus trap, Escape to close, inert background. */
function Drawer({ open, side, label, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`drawer drawer--${side}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="drawer-inner">
        <button type="button" className="drawer-close icon-btn" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function MobileBar({ theme, onToggleTheme }) {
  const [openDrawer, setOpenDrawer] = useState(null);
  const close = () => setOpenDrawer(null);

  return (
    <div className="mobile-bar">
      <button
        type="button"
        className="mobile-bar-btn"
        onClick={() => setOpenDrawer('profile')}
        aria-label="Open profile"
        aria-haspopup="dialog"
      >
        <UserRound size={20} />
      </button>
      <Link to="/" className="mobile-bar-name">
        {profile.shortName}
      </Link>
      <button
        type="button"
        className="mobile-bar-btn"
        onClick={() => setOpenDrawer('menu')}
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu size={20} />
      </button>

      <Drawer open={openDrawer === 'profile'} side="left" label="Profile" onClose={close}>
        <ProfileCard />
      </Drawer>
      <Drawer open={openDrawer === 'menu'} side="right" label="Menu" onClose={close}>
        <NavMenu theme={theme} onToggleTheme={onToggleTheme} onNavigate={close} />
      </Drawer>
    </div>
  );
}

export default MobileBar;
