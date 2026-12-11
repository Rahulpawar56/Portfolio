import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
import './NotFound.css';

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="not-found page-enter">
      <title>{`Page not found · ${profile.shortName}`}</title>
      <meta name="robots" content="noindex" />
      <p className="not-found-code" aria-hidden="true">
        GET {pathname} <span>404</span>
      </p>
      <h1 className="not-found-title">This page doesn’t exist</h1>
      <p className="not-found-text">
        The link may be out of date, or the address may have a typo. Try the home page or one of
        the case studies.
      </p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/projects/vepay" className="btn btn-ghost">
          VePay case study
        </Link>
        <Link to="/projects/vecinema" className="btn btn-ghost">
          Vecinema case study
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
