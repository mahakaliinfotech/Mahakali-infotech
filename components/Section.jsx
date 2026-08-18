import clsx from 'clsx';

export default function Section({ className, containerClassName, children, ...props }) {
  return (
    <section className={clsx('py-14 sm:py-20', className)} {...props}>
      <div className={clsx('container-shop', containerClassName)}>{children}</div>
    </section>
  );
}
