import * as React from 'react';

export function Rating({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-1 text-[color:color-mix(in_hsl,hsl(var(--color-primary))_70%,black_30%)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          {i < full ? '?' : i === full && half ? '?' : '?'}
        </span>
      ))}
      <span className="ml-1 text-sm opacity-80">{value.toFixed(1)}</span>
    </div>
  );
}
