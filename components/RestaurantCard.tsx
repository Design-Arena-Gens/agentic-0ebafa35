import Link from 'next/link';
import { Button } from './ui/Button';
import { Rating } from './ui/Rating';
import type { Restaurant } from '@/lib/sample';

export default function RestaurantCard({ r }: { r: Restaurant }) {
  const price = '?'.repeat(r.priceLevel);
  return (
    <div className="overflow-hidden rounded-2xl bg-surface">
      <div
        className="relative h-40 w-full bg-warm-gradient"
        style={{ backgroundImage: r.coverGradient }}
        aria-hidden
      >
        <div className="absolute inset-0" style={{
          background:
            'radial-gradient(80%_80%_at_100%_0%, color-mix(in hsl, hsl(var(--color-primary)) 18%, transparent), transparent)'
        }} />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{r.name}</h3>
            <div className="text-sm opacity-70">{r.tags.join(' ? ')} {price && `? ${price}`}</div>
          </div>
          <div className="text-right">
            <Rating value={r.rating} />
            <div className="text-xs opacity-70">{r.etaMins} min ? {r.distanceKm} km</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/restaurant/${r.id}`} className="flex-1">
            <Button className="w-full">Order</Button>
          </Link>
          <Link href={`/restaurant/${r.id}`} className="flex-1">
            <Button variant="outline" className="w-full">Book</Button>
          </Link>
          <button aria-label="Save" className="btn btn-outline px-3">?</button>
        </div>
      </div>
    </div>
  );
}
