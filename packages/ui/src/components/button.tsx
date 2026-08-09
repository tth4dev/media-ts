import type { ButtonHTMLAttributes, ReactElement } from 'react';
import { cloneElement, forwardRef } from 'react';
import { cn } from '../lib/utils';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  render?: ReactElement<{ className?: string }>;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, render, type = 'button', ...props }, ref) => {
    const classes = cn(
      'inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50',
      className,
    );

    if (render) {
      return cloneElement(
        render,
        { className: cn(classes, render.props.className) },
        children,
      );
    }

    return (
      <button ref={ref} className={classes} type={type} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
