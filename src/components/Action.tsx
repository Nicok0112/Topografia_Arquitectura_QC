import type { ComponentPropsWithoutRef } from 'react';

type ActionVariant = 'primary' | 'outline-dark' | 'text';

type ActionProps =
  | ({ as: 'a'; variant: ActionVariant } & ComponentPropsWithoutRef<'a'>)
  | ({ as: 'button'; variant: ActionVariant } & ComponentPropsWithoutRef<'button'>);

const variantClasses: Record<ActionVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md bg-light-primary hover:bg-light-on-surface border border-light-primary text-light-on-primary font-body text-[14px] font-semibold tracking-wide transition-colors',
  'outline-dark':
    'inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md border border-light-surface text-light-surface hover:bg-light-surface hover:text-light-secondary font-body text-[14px] font-semibold tracking-wide transition-colors',
  text:
    "relative font-mono text-[11px] font-medium tracking-widest uppercase text-light-surface/90 hover:text-light-surface cursor-pointer text-center py-gutter-sm after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:bg-light-surface/50 hover:after:bg-light-surface transition-colors",
};

const linkFocusClasses =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-surface focus-visible:ring-offset-2 focus-visible:ring-offset-light-secondary';

export function Action(props: ActionProps) {
  if (props.as === 'a') {
    const { as, variant, className, ...anchorProps } = props;
    return (
      <a
        {...anchorProps}
        className={`${variantClasses[variant]} ${linkFocusClasses} ${className ?? ''}`}
      />
    );
  }

  const { as, variant, className, ...buttonProps } = props;
  return (
    <button
      {...buttonProps}
      className={`${variantClasses[variant]} ${className ?? ''}`}
    />
  );
}
