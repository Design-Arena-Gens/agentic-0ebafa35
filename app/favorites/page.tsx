import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { favorites, restaurants } from '@/lib/sample';
import RestaurantCard from '@/components/RestaurantCard';

export default function FavoritesPage() {
  const favs = restaurants.filter((r) => favorites.includes(r.name));
  return (
    <div className="pb-24 md:pb-8">
      <Header />
      <main className="container-safe space-y-4 px-3">
        <h1 className="mt-3">Saved</h1>
        {favs.length === 0 ? (
          <p className="opacity-70">No favorites yet. Save places to find them quickly.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {favs.map((r) => (
              <RestaurantCard key={r.id} r={r} />
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
