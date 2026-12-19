import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { User } from '../../types/user';
import { loginService } from '../../pages/Login/LoginService';
import {
  BrandDumbbellIcon,
  ChevronDownIcon,
  LogoutIcon,
  RoutineListIcon,
  SlidersIcon,
  UserCircleIcon,
} from '../Icons/AppleIcons';
import './TopBar.css';

export interface TopBarProps {
  user?: User | null;
  onLogout?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}

export function TopBar({
  user: initialUser,
  onLogout,
  onProfileClick,
  onSettingsClick,
}: TopBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser =
    initialUser !== undefined ? initialUser : loginService.getCurrentUser();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleItemClick = (action?: () => void) => {
    setIsOpen(false);
    if (action) {
      action();
    }
  };

  const handleLogoutAction = () => {
    setIsOpen(false);
    if (onLogout) {
      onLogout();
    } else {
      void loginService.logout();
      navigate('/');
    }
  };

  const userInitial = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : null;

  return (
    <header className="mt-topbar" role="banner">
      <div className="mt-topbar-container w-full max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="mt-topbar-left">
          <Link
            to="/dashboard"
            className="mt-topbar-brand"
            aria-label="Muscle Tracker — Ir al Dashboard"
          >
            <span className="mt-topbar-brand-mark">
              <BrandDumbbellIcon size={15} />
            </span>
            <span className="mt-topbar-brand-name">Muscle Tracker</span>
          </Link>

          <nav className="mt-topbar-nav hidden md:flex" aria-label="Secciones">
            <Link
              to="/"
              className={`mt-topbar-nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Inicio
            </Link>
            <Link
              to="/dashboard"
              className={`mt-topbar-nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
            >
              Resumen
            </Link>
            <Link
              to="/exercises"
              className={`mt-topbar-nav-link ${location.pathname === '/exercises' ? 'active' : ''}`}
            >
              Ejercicios
            </Link>
            <Link
              to="/onboarding"
              className={`mt-topbar-nav-link ${location.pathname === '/onboarding' ? 'active' : ''}`}
            >
              Perfil físico
            </Link>
          </nav>
        </div>

        <div className="mt-topbar-right" ref={dropdownRef}>
          <button
            type="button"
            className={`mt-topbar-user-btn ${isOpen ? 'active' : ''}`}
            onClick={handleToggleDropdown}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            aria-label="Menú de usuario"
          >
            <span className="mt-topbar-avatar">
              {userInitial ? userInitial : <UserCircleIcon size={16} />}
            </span>
            {currentUser?.name && (
              <span className="mt-topbar-username hidden sm:inline-block truncate max-w-[140px]">
                {currentUser.name}
              </span>
            )}
            <ChevronDownIcon
              size={14}
              className={`mt-topbar-chevron ${isOpen ? 'rotate' : ''}`}
            />
          </button>

          {isOpen && (
            <div
              className="mt-topbar-dropdown"
              role="menu"
              aria-label="Opciones de cuenta"
            >
              {currentUser && (
                <div className="mt-dropdown-header">
                  <p className="mt-dropdown-fullname">
                    {currentUser.name} {currentUser.lastName || ''}
                  </p>
                  <p className="mt-dropdown-email">{currentUser.email}</p>
                </div>
              )}

              <div className="mt-dropdown-menu-items">
                <button
                  type="button"
                  className="mt-dropdown-item"
                  role="menuitem"
                  onClick={() => handleItemClick(() => navigate('/exercises'))}
                >
                  <RoutineListIcon size={17} className="mt-dropdown-icon" />
                  <span>Biblioteca de ejercicios</span>
                </button>

                <button
                  type="button"
                  className="mt-dropdown-item"
                  role="menuitem"
                  onClick={() => handleItemClick(onProfileClick)}
                >
                  <UserCircleIcon size={17} className="mt-dropdown-icon" />
                  <span>Perfil físico</span>
                </button>

                <button
                  type="button"
                  className="mt-dropdown-item"
                  role="menuitem"
                  onClick={() => handleItemClick(onSettingsClick)}
                >
                  <SlidersIcon size={17} className="mt-dropdown-icon" />
                  <span>Ajustes de la aplicación</span>
                </button>

                <div className="mt-dropdown-divider" role="separator" />

                <button
                  type="button"
                  className="mt-dropdown-item mt-dropdown-item-danger"
                  role="menuitem"
                  onClick={handleLogoutAction}
                >
                  <LogoutIcon size={17} className="mt-dropdown-icon" />
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default TopBar;
