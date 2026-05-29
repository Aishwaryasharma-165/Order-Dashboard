interface ErrorFallbackProps {
  onReset?: () => void;
}

export function ErrorFallback({ onReset }: ErrorFallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center h-screen gap-4 px-6 text-center bg-zinc-50"
    >
      <h1 className="text-lg font-semibold text-zinc-800">
        Something went wrong
      </h1>
      <p className="text-sm text-zinc-500 max-w-sm">
        An unexpected error occurred. Please try refreshing the page.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-2 px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          Try again
        </button>
      )}
    </div>
  );
}