import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../data/navigation';

const COOKIE_STORAGE_KEY = 'qc_cookie_consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAcknowledge = () => {
    if (storageError) {
      setVisible(false);
      return;
    }

    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, 'essential');
    } catch {
      setStorageError(true);
      return;
    }
    setVisible(false);
  };

  return (
    <aside
      id="qc-cookie-banner"
      role="region"
      aria-label="Aviso sobre uso de cookies"
      className="fixed bottom-gutter-md left-gutter-md right-gutter-md md:left-auto md:right-gutter-lg md:max-w-md z-50 bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-primary rounded-sm shadow-xl p-gutter-lg flex flex-col gap-gutter-sm"
    >
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-mono-sm text-light-secondary uppercase">
          Cookies y Privacidad
        </span>
      </div>
      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
        Utilizamos únicamente cookies técnicas esenciales para el funcionamiento del sitio. No
        empleamos rastreadores publicitarios. Consulta nuestro{' '}
        <Link
          to={`${ROUTES.privacy}#cookies`}
          className="text-light-primary underline underline-offset-4 hover:text-light-secondary"
        >
          Aviso de Privacidad
        </Link>
        .
      </p>
      {storageError && (
        <p className="font-body text-body-sm text-light-error" role="status">
          No pudimos guardar esta preferencia. Puedes cerrar el aviso; volverá a aparecer al actualizar.
        </p>
      )}
      <div className="flex justify-end pt-gutter-xs">
        <button
          type="button"
          onClick={handleAcknowledge}
          className="inline-flex min-h-11 items-center justify-center rounded bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-md hover:bg-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
        >
          {storageError ? 'Cerrar aviso' : 'Entendido'}
        </button>
      </div>
    </aside>
  );
}
