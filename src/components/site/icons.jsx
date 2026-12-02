/** Telegram paper-plane mark (lucide has no brand icons). */
export function TelegramIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M21.94 4.66a1.2 1.2 0 0 0-1.62-1.27L2.9 10.1c-1.18.46-1.17 1.12-.2 1.42l4.47 1.4 1.72 5.3c.22.6.11.84.74.84.49 0 .7-.22.97-.48l2.16-2.1 4.5 3.32c.83.46 1.42.22 1.63-.77l2.95-13.9.1-.47ZM9.3 13.6l8.42-7.04c.42-.37-.09-.55-.64-.2l-9.9 6.24" />
    </svg>
  );
}
