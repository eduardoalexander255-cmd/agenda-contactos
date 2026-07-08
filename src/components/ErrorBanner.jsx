export default function ErrorBanner({ mensaje, onCerrar }) {
  if (!mensaje) return null;
  return (
    <div className="error-banner" role="alert">
      <span>{mensaje}</span>
      {onCerrar && (
        <button
          type="button"
          className="error-banner__cerrar"
          onClick={onCerrar}
          aria-label="Cerrar mensaje de error"
        >
          ×
        </button>
      )}
    </div>
  );
}
