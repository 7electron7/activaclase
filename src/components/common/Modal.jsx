function Modal({
  abierto,
  titulo,
  descripcion,
  children,
  cerrar,
}) {
  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6">
      <div
        className="absolute inset-0"
        onClick={cerrar}
        aria-hidden="true"
      />

      <section
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-lg bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <header className="flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-5">
          <div>
            <h2
              id="modal-title"
              className="text-xl font-semibold text-gray-900"
            >
              {titulo}
            </h2>

            {descripcion ? (
              <p className="mt-1 text-sm text-gray-500">
                {descripcion}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={cerrar}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            title="Cerrar"
            aria-label="Cerrar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </header>

        <div className="max-h-[calc(90vh-88px)] overflow-y-auto px-6 py-5">
          {children}
        </div>
      </section>
    </div>
  );
}

export default Modal;
