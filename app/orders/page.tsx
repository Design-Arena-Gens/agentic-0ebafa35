import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { orders } from '@/lib/sample';
import Link from 'next/link';

export default function OrdersPage() {
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main className="container-safe space-y-4 px-3">
        <h1 className="mt-3">Your Orders</h1>
        <div className="space-y-3">
          {orders.map((o) => (
            <Link key={o.id} href={`/track/${o.id}`} className="block rounded-2xl bg-surface p-4 hover:shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{o.vendor}</div>
                  <div className="text-sm opacity-70">{o.status} ? ETA {o.eta}</div>
                </div>
                <div className="text-[color:hsl(var(--color-primary))]">Track ?</div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 text-xs">
                {o.steps.map((s, i) => (
                  <div key={s} className="rounded-full bg-[color:color-mix(in_hsl,hsl(var(--color-primary))_10%,white)] px-3 py-2 text-center">
                    {i + 1}. {s}
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
