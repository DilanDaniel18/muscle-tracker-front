import { Link } from 'react-router-dom';
import type { LoginPageProps, UserSex } from './LoginTypes';
import {
  AlertCircleIcon,
  BrandDumbbellIcon,
  ChevronLeftIcon,
  LockIcon,
  MailIcon,
  RulerIcon,
  ScaleIcon,
  UserCircleIcon,
} from '../../components/Icons/AppleIcons';
import { DatePicker } from '../../components/DatePicker';
import './LoginScreen.css';

export function LoginScreen({
  mode,
  isLoading,
  notification,
  errors,
  currentUser,
  pendingUser,
  loginValues,
  registerValues,
  additionalValues,
  onModeChange,
  onLoginChange,
  onRegisterChange,
  onAdditionalChange,
  onLoginSubmit,
  onRegisterSubmit,
  onAdditionalSubmit,
  onSkipAdditional,
  onLogout,
  onDismissNotification,
  onNavigateToDashboard,
}: LoginPageProps) {
  const showModeSegment = mode === 'login' || mode === 'register';

  const headerCopy = (() => {
    if (mode === 'register') {
      return {
        title: 'Crea tu cuenta',
        subtitle: 'Empieza a registrar tu progreso en segundos.',
      };
    }
    if (mode === 'additional-data') {
      return {
        title: 'Datos adicionales',
        subtitle: pendingUser
          ? `Hola ${pendingUser.name}, ingresa tus medidas para calibrar tus cargas.`
          : 'Ingresa tus medidas para calibrar tus cargas.',
      };
    }
    if (mode === 'welcome') {
      return {
        title: 'Sesión activa',
        subtitle: 'Ya tienes una sesión iniciada en Muscle Tracker.',
      };
    }
    return {
      title: 'Inicia sesión',
      subtitle: 'Control y seguimiento de tus entrenamientos.',
    };
  })();

  return (
    <div className="mt-auth-page">
      {/* Translucent Top Bar */}
      <header className="mt-auth-topbar">
        <div className="mt-auth-topbar-inner">
          <Link to="/" className="mt-auth-back-link">
            <ChevronLeftIcon size={18} />
            <span>Muscle Tracker</span>
          </Link>
        </div>
      </header>

      <main className="mt-auth-main">
        <div className="mt-auth-stack">
          {/* Editorial Heading */}
          <div className="mt-auth-heading">
            <div className="mt-auth-brand-mark" aria-hidden="true">
              <BrandDumbbellIcon size={22} />
            </div>
            <h1 className="mt-auth-title">{headerCopy.title}</h1>
            <p className="mt-auth-subtitle">{headerCopy.subtitle}</p>
          </div>

          {/* White Editorial Card */}
          <section className="mt-auth-card" aria-label={headerCopy.title}>
            {showModeSegment && (
              <div
                className="mt-seg-control mb-6"
                role="tablist"
                aria-label="Modo de acceso"
                style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
              >
                <div
                  className="mt-seg-thumb"
                  style={{
                    width: 'calc(50% - 2px)',
                    transform:
                      mode === 'register' ? 'translateX(100%)' : 'translateX(0)',
                  }}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={`mt-seg-btn ${mode === 'login' ? 'active' : ''}`}
                  onClick={() => onModeChange('login')}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  className={`mt-seg-btn ${mode === 'register' ? 'active' : ''}`}
                  onClick={() => onModeChange('register')}
                >
                  Crear cuenta
                </button>
              </div>
            )}

            {notification && (
              <div
                className={`mt-auth-notice ${notification.type}`}
                role="alert"
                aria-live="polite"
              >
                <div className="mt-auth-notice-body">
                  <AlertCircleIcon size={17} className="shrink-0" />
                  <span>{notification.message}</span>
                </div>
                <button
                  type="button"
                  className="mt-auth-notice-close"
                  onClick={onDismissNotification}
                  aria-label="Cerrar notificación"
                >
                  ×
                </button>
              </div>
            )}

            {mode === 'login' && (
              <form className="mt-auth-form" onSubmit={onLoginSubmit} noValidate>
                <div className="mt-field">
                  <label htmlFor="login-email" className="mt-field-label">
                    Correo electrónico
                  </label>
                  <div className={`mt-input-box ${errors.email ? 'has-error' : ''}`}>
                    <MailIcon size={17} className="mt-input-icon" />
                    <input
                      id="login-email"
                      type="email"
                      className="mt-input"
                      placeholder="tu@correo.com"
                      value={loginValues.email}
                      onChange={(e) => onLoginChange('email', e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                  {errors.email && <span className="mt-field-error">{errors.email}</span>}
                </div>

                <div className="mt-field">
                  <label htmlFor="login-password" className="mt-field-label">
                    Contraseña
                  </label>
                  <div className={`mt-input-box ${errors.password ? 'has-error' : ''}`}>
                    <LockIcon size={17} className="mt-input-icon" />
                    <input
                      id="login-password"
                      type="password"
                      className="mt-input"
                      placeholder="Tu contraseña"
                      value={loginValues.password}
                      onChange={(e) => onLoginChange('password', e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                  </div>
                  {errors.password && (
                    <span className="mt-field-error">{errors.password}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-auth-primary-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="mt-auth-spinner" aria-hidden="true" />
                      <span>Iniciando sesión...</span>
                    </>
                  ) : (
                    'Iniciar sesión'
                  )}
                </button>
              </form>
            )}

            {mode === 'register' && (
              <form className="mt-auth-form" onSubmit={onRegisterSubmit} noValidate>
                <div className="mt-field-row">
                  <div className="mt-field">
                    <label htmlFor="register-name" className="mt-field-label">
                      Nombre
                    </label>
                    <div className={`mt-input-box ${errors.name ? 'has-error' : ''}`}>
                      <UserCircleIcon size={17} className="mt-input-icon" />
                      <input
                        id="register-name"
                        type="text"
                        className="mt-input"
                        placeholder="Tu nombre"
                        value={registerValues.name}
                        onChange={(e) => onRegisterChange('name', e.target.value)}
                        required
                      />
                    </div>
                    {errors.name && <span className="mt-field-error">{errors.name}</span>}
                  </div>

                  <div className="mt-field">
                    <label htmlFor="register-lastname" className="mt-field-label">
                      Apellido
                    </label>
                    <div className={`mt-input-box ${errors.lastName ? 'has-error' : ''}`}>
                      <input
                        id="register-lastname"
                        type="text"
                        className="mt-input mt-input-no-icon"
                        placeholder="Tu apellido"
                        value={registerValues.lastName}
                        onChange={(e) => onRegisterChange('lastName', e.target.value)}
                        required
                      />
                    </div>
                    {errors.lastName && (
                      <span className="mt-field-error">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="mt-field">
                  <label htmlFor="register-email" className="mt-field-label">
                    Correo electrónico
                  </label>
                  <div className={`mt-input-box ${errors.email ? 'has-error' : ''}`}>
                    <MailIcon size={17} className="mt-input-icon" />
                    <input
                      id="register-email"
                      type="email"
                      className="mt-input"
                      placeholder="tu@correo.com"
                      value={registerValues.email}
                      onChange={(e) => onRegisterChange('email', e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                  {errors.email && <span className="mt-field-error">{errors.email}</span>}
                </div>

                <div className="mt-field">
                  <label htmlFor="register-password" className="mt-field-label">
                    Contraseña
                  </label>
                  <div className={`mt-input-box ${errors.password ? 'has-error' : ''}`}>
                    <LockIcon size={17} className="mt-input-icon" />
                    <input
                      id="register-password"
                      type="password"
                      className="mt-input"
                      placeholder="Mínimo 6 caracteres"
                      value={registerValues.password}
                      onChange={(e) => onRegisterChange('password', e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                  </div>
                  {errors.password && (
                    <span className="mt-field-error">{errors.password}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-auth-primary-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="mt-auth-spinner" aria-hidden="true" />
                      <span>Creando cuenta...</span>
                    </>
                  ) : (
                    'Registrarme'
                  )}
                </button>
              </form>
            )}

            {mode === 'additional-data' && (
              <form className="mt-auth-form" onSubmit={onAdditionalSubmit} noValidate>
                <div className="mt-field">
                  <label htmlFor="add-birthdate" className="mt-field-label">
                    Fecha de nacimiento
                  </label>
                  <DatePicker
                    id="add-birthdate"
                    variant="field"
                    value={additionalValues.birthDate}
                    onChange={(iso) => onAdditionalChange('birthDate', iso)}
                    placeholder="Seleccionar fecha"
                    hasError={Boolean(errors.birthDate)}
                  />
                  {errors.birthDate && (
                    <span className="mt-field-error">{errors.birthDate}</span>
                  )}
                </div>

                <div className="mt-field-row">
                  <div className="mt-field">
                    <label htmlFor="add-weight" className="mt-field-label">
                      Peso (kg)
                    </label>
                    <div className={`mt-input-box ${errors.weight ? 'has-error' : ''}`}>
                      <ScaleIcon size={17} className="mt-input-icon" />
                      <input
                        id="add-weight"
                        type="number"
                        step="0.1"
                        className="mt-input tabular"
                        placeholder="75.5"
                        value={additionalValues.weight}
                        onChange={(e) => onAdditionalChange('weight', e.target.value)}
                        required
                      />
                    </div>
                    {errors.weight && (
                      <span className="mt-field-error">{errors.weight}</span>
                    )}
                  </div>

                  <div className="mt-field">
                    <label htmlFor="add-height" className="mt-field-label">
                      Altura (cm)
                    </label>
                    <div className={`mt-input-box ${errors.height ? 'has-error' : ''}`}>
                      <RulerIcon size={17} className="mt-input-icon" />
                      <input
                        id="add-height"
                        type="number"
                        step="1"
                        className="mt-input tabular"
                        placeholder="175"
                        value={additionalValues.height}
                        onChange={(e) => onAdditionalChange('height', e.target.value)}
                        required
                      />
                    </div>
                    {errors.height && (
                      <span className="mt-field-error">{errors.height}</span>
                    )}
                  </div>
                </div>

                <div className="mt-field">
                  <span className="mt-field-label">Sexo biológico</span>
                  <div
                    className="mt-seg-control"
                    role="radiogroup"
                    aria-label="Sexo biológico"
                    style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
                  >
                    {additionalValues.sex && (
                      <div
                        className="mt-seg-thumb"
                        style={{
                          width: 'calc(33.333% - 2px)',
                          transform: `translateX(${
                            (['M', 'F', 'O'] as UserSex[]).indexOf(
                              additionalValues.sex
                            ) * 100
                          }%)`,
                        }}
                      />
                    )}
                    {(['M', 'F', 'O'] as UserSex[]).map((sexKey) => {
                      const labels: Record<UserSex, string> = {
                        M: 'Masculino',
                        F: 'Femenino',
                        O: 'Otro',
                      };
                      const isSelected = additionalValues.sex === sexKey;
                      return (
                        <button
                          key={sexKey}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          className={`mt-seg-btn ${isSelected ? 'active' : ''}`}
                          onClick={() => onAdditionalChange('sex', sexKey)}
                        >
                          {labels[sexKey]}
                        </button>
                      );
                    })}
                  </div>
                  {errors.sex && <span className="mt-field-error">{errors.sex}</span>}
                </div>

                <button
                  type="submit"
                  className="mt-auth-primary-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="mt-auth-spinner" aria-hidden="true" />
                      <span>Guardando datos...</span>
                    </>
                  ) : (
                    'Guardar datos'
                  )}
                </button>

                <button
                  type="button"
                  className="mt-auth-secondary-btn"
                  onClick={onSkipAdditional}
                >
                  Omitir por ahora
                </button>
              </form>
            )}

            {mode === 'welcome' && currentUser && (
              <div className="mt-welcome-stack">
                <div className="mt-welcome-profile">
                  <div className="mt-welcome-avatar">
                    {(currentUser.name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h2 className="mt-welcome-name truncate">
                      {currentUser.name} {currentUser.lastName || ''}
                    </h2>
                    <p className="mt-welcome-email truncate">{currentUser.email}</p>
                  </div>
                </div>

                {(currentUser.weight || currentUser.height || currentUser.sex) && (
                  <div className="mt-welcome-metrics">
                    <div className="mt-welcome-metric">
                      <span>Peso</span>
                      <strong className="tabular">
                        {currentUser.weight ? `${currentUser.weight} kg` : '—'}
                      </strong>
                    </div>
                    <div className="mt-welcome-metric">
                      <span>Altura</span>
                      <strong className="tabular">
                        {currentUser.height ? `${currentUser.height} cm` : '—'}
                      </strong>
                    </div>
                    <div className="mt-welcome-metric">
                      <span>Sexo</span>
                      <strong>{currentUser.sex || '—'}</strong>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="mt-auth-primary-btn"
                  onClick={onNavigateToDashboard}
                >
                  Ir al Dashboard
                </button>

                <button
                  type="button"
                  className="mt-auth-secondary-btn"
                  onClick={onLogout}
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </section>

          {showModeSegment && (
            <p className="mt-auth-switch-hint">
              {mode === 'login' ? '¿Aún no tienes una cuenta? ' : '¿Ya tienes una cuenta? '}
              <button
                type="button"
                className="mt-auth-link"
                onClick={() =>
                  onModeChange(mode === 'login' ? 'register' : 'login')
                }
              >
                {mode === 'login' ? 'Regístrate' : 'Inicia sesión'}
              </button>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export const LoginPage = LoginScreen;
export default LoginScreen;
