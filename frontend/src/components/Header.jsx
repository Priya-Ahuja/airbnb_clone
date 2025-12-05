import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const links = [
  { to: '/login', key: 'nav.login' },
  { to: '/signup', key: 'nav.signup' },
];

export default function Header() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  return (
    <header className="header">
      <div className="brand">{t('brand')}</div>
      <nav>
        <ul className="nav">
          {links.map((link) => (
            <li key={link.to}>
              <Link className={pathname === link.to ? 'active' : ''} to={link.to}>
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

