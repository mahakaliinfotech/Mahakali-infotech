import Link from 'next/link';
import clsx from 'clsx';

const VARIANT_CLASS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
};

export default function Button({
  variant = 'primary',
  href,
  className,
  children,
  type = 'button',
  ...props
}) {
  const classes = clsx(VARIANT_CLASS[variant] || VARIANT_CLASS.primary, className);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
