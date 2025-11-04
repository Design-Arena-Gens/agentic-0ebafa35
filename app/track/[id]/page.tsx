import Header from '@/components/Header';
import { orders } from '@/lib/sample';
import Link from 'next/link';

export default function TrackPage({ params }: { params: { id: string } }) {
  const o = orders.find((x) => x.id === params.id) ?? orders[0];
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main className="container-safe space-y-4 px-3">
        <div className="mt-3 flex items-center justify-between">
          <h1>Tracking</h1>
          <Link href="/orders" className="text-[color:hsl(var(--color-primary))]">Back to orders</Link>
        </div>

        <div className="rounded-2xl bg-surface p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">{o.vendor}</div>
              <div className="text-sm opacity-70">ETA {o.eta}</div>
            </div>
            <div className="rounded-full bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_14%,white)] px-3 py-1 text-sm">{o.status}</div>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_30%,white)]" />
              <div className="space-y-6">
                {o.steps.map((s, i) => (
                  <div key={s} className="relative flex items-start gap-3">
                    <div className="relative z-10 mt-0.5 size-3 rounded-full bg-[color:hsl(var(--color-primary))]" />
                    <div>
                      <div className="font-medium">{s}</div>
                      <div className="text-sm opacity-70">{i === 0 ? 'Just now' : i === 1 ? '5 min ago' : 'Earlier'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
