import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { bookings } from '@/lib/sample';

export default function BookingsPage() {
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main className="container-safe space-y-4 px-3">
        <h1 className="mt-3">Bookings</h1>
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="rounded-2xl bg-surface p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{b.vendor}</div>
                  <div className="text-sm opacity-70">{b.when} ? Party {b.party}</div>
                  {b.note && <div className="text-xs opacity-70">{b.note}</div>}
                </div>
                <button className="btn btn-outline">Modify</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
