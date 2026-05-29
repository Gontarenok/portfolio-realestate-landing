type ToastProps = {
  message: string;
  visible: boolean;
  onDismiss: () => void;
};

export function Toast({ message, visible, onDismiss }: ToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-[fadeIn_0.3s_ease-out]"
    >
      <div className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-900 px-4 py-3 text-white shadow-elevated sm:px-5 sm:py-4">
        <svg
          className="mt-0.5 h-5 w-5 shrink-0 text-accent-warm"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="flex-1 text-sm font-medium leading-snug">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded p-1 text-brand-300 transition-colors hover:text-white focus-visible:outline-white"
          aria-label="Закрыть уведомление"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
