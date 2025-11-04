"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/', label: 'Discover' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/orders', label: 'Orders' },
  { href: '/favorites', label: 'Saved' },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[color:color-mix(in_hsl,hsl(var(--color-primary))_18%,transparent)] bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:hidden">
      <div className="mx-auto grid max-w-[600px] grid-cols-4">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="touch-target flex flex-col items-center justify-center gap-1 py-2 text-sm"
            >
              <span
                className={
                  active
                    ? 'text-[color:hsl(var(--color-primary))]'
                    : 'text-[color:color-mix(in_hsl,hsl(var(--color-primary))_35%,black_65%)]'
                }
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
