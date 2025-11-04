import Link from 'next/link';
import { restaurants } from '@/lib/sample';
import Header from '@/components/Header';
import { Button } from '@/components/ui/Button';
import { Rating } from '@/components/ui/Rating';

export default function RestaurantDetail({ params }: { params: { id: string } }) {
  const r = restaurants.find((x) => x.id === params.id) ?? restaurants[0];
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main>
        <section className="relative h-56 w-full bg-warm-gradient" aria-hidden>
          <div className="absolute inset-0" style={{
            background:
              'radial-gradient(80%_80%_at_100%_0%, color-mix(in hsl, hsl(var(--color-primary)) 18%, transparent), transparent)'
          }} />
        </section>
        <section className="container-safe -mt-8 space-y-4 px-3">
          <div className="rounded-2xl bg-surface p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1>{r.name}</h1>
                <div className="mt-1 text-sm opacity-80">{r.tags.join(' ? ')} ? {'$'.repeat(r.priceLevel)}</div>
                <div className="mt-1"><Rating value={r.rating} /></div>
              </div>
              <button className="btn btn-outline px-3">? Save</button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_8%,white)] px-3 py-2">ETA: {r.etaMins} min</div>
              <div className="rounded-xl bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_8%,white)] px-3 py-2">Distance: {r.distanceKm} km</div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Button className="flex-1">Order</Button>
              <Button variant="outline" className="flex-1">Book</Button>
            </div>
          </div>

          <div className="rounded-2xl bg-surface p-4">
            <h2>Highlights</h2>
            <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
              {['Best for brunch', 'Kid friendly', 'Outdoor seating', 'Vegan options', 'Fast delivery', 'Top rated'].map((t) => (
                <div key={t} className="rounded-xl bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_6%,white)] px-3 py-2">{t}</div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-surface p-4">
            <h2>About</h2>
            <p className="mt-2 text-sm opacity-80">A warm, modern spot known for seasonal menus and mindful sourcing. Designed for quick decisions and great experiences.</p>
          </div>

          <div className="flex items-center justify-between">
            <Link href="/" className="text-[color:hsl(var(--color-primary))]">? Back to Discover</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
