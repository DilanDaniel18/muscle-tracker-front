import { Link, useLocation } from 'react-router-dom';
import {
  BrandDumbbellIcon,
  HomeIcon,
  UserCircleIcon,
} from '../Icons/AppleIcons';
import './BottomNav.css';

interface NavTab {
  to: string;
  label: string;
  renderIcon: () => React.ReactNode;
}

const NAV_TABS: NavTab[] = [
  {
    to: '/dashboard',
    label: 'Hoy',
    renderIcon: () => <HomeIcon size={22} />,
  },
  {
    to: '/exercises',
    label: 'Ejercicios',
    renderIcon: () => <BrandDumbbellIcon size={22} />,
  },
  {
    to: '/onboarding',
    label: 'Perfil',
    renderIcon: () => <UserCircleIcon size={22} />,
  },
];

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="mt-bottom-nav" aria-label="Navegación principal móvil">
      <div className="mt-bottom-nav-inner">
        {NAV_TABS.map((tab) => {
          const isActive = pathname === tab.to;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`mt-bottom-nav-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="mt-bottom-nav-icon" aria-hidden="true">
                {tab.renderIcon()}
              </span>
              <span className="mt-bottom-nav-label">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;

