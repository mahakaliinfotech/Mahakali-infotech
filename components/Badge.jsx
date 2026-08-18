import clsx from 'clsx';

const TONE_CLASS = {
  neutral: 'bg-surface text-ink-700 border-border',
  circuit: 'bg-circuit-50 text-circuit-700 border-circuit-100',
  success: 'bg-success-50 text-success-500 border-success-50',
  error: 'bg-error-50 text-error-500 border-error-50',
};

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium',
        TONE_CLASS[tone] || TONE_CLASS.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
