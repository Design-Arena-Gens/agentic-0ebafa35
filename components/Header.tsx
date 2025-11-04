import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container-safe mx-auto flex items-center justify-between gap-3 px-3 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-warm-gradient flex items-center justify-center" aria-hidden>
            <span className="logo-font text-lg" style={{ color: 'white' }}>F</span>
          </div>
          <div className="leading-tight">
            <div className="logo-font text-base">Feastly</div>
            <div className="text-xs opacity-70">Find ? Book ? Enjoy</div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/favorites" className="btn btn-outline px-3 py-2 text-sm">Saved</Link>
          <Link href="/orders" className="btn btn-primary px-3 py-2 text-sm">Orders</Link>
        </div>
      </div>
    </header>
  );
}
