import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/login', label: 'Login' },
  { to: '/signup', label: 'Sign Up' },
];

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="brand">Airbnb Clone</div>
      <nav>
        <ul className="nav">
          {links.map((link) => (
            <li key={link.to}>
              <Link className={pathname === link.to ? 'active' : ''} to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

