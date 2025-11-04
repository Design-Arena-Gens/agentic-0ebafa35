import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import SearchBar from '@/components/SearchBar';
import { Chip } from '@/components/ui/Chip';
import RestaurantCard from '@/components/RestaurantCard';
import { categories, restaurants } from '@/lib/sample';

export default function Page() {
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main className="space-y-6">
        <section className="mt-2">
          <SearchBar />
          <div className="container-safe mt-3 flex gap-2 overflow-x-auto px-3 pb-2">
            {categories.map((c, i) => (
              <Chip key={c} selected={i === 0}>{c}</Chip>
            ))}
          </div>
        </section>

        <section className="container-safe px-3">
          <div className="rounded-2xl bg-warm-gradient p-5 text-[color:white] shadow-soft">
            <div className="logo-font text-lg">Today?s Picks</div>
            <div className="mt-1 text-sm opacity-90">Curated for quick decisions near you</div>
            <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
              {restaurants.slice(0, 4).map((r) => (
                <div key={r.id} className="rounded-xl bg-[color:color-mix(in_hsl,white_85%,hsl(var(--color-primary))_15%)] px-3 py-2 text-sm text-[color:color-mix(in_hsl,black_20%,hsl(var(--color-primary))_80%)]">
                  {r.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container-safe space-y-3 px-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">Nearby for you</h2>
            <button className="text-sm text-[color:hsl(var(--color-primary))]">See all</button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} r={r} />
            ))}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
}
