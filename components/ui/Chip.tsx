import * as React from 'react';
import clsx from 'clsx';

type ChipProps = React.HTMLAttributes<HTMLDivElement> & {
  selected?: boolean;
};

export function Chip({ className, selected, ...props }: ChipProps) {
  return (
    <div
      className={clsx(
        'chip select-none cursor-pointer whitespace-nowrap',
        selected && 'ring-1 ring-[color:color-mix(in_hsl,hsl(var(--color-primary))_50%,transparent)] bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_16%,white)]',
        className
      )}
      {...props}
    />
  );
}
