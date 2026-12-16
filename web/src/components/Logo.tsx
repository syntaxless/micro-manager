/** Two Ms stacked on top of each other: the Micro Manager mark. Inherits colour from the parent. */
export function Logo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 14V6l10 6 10-6v8" />
      <path d="M6 26v-8l10 6 10-6v8" />
    </svg>
  );
}
