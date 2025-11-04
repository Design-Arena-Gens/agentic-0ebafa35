import * as React from 'react';

export default function SearchBar() {
  return (
    <div className="container-safe px-3">
      <label className="sr-only" htmlFor="search">Search</label>
      <div className="relative">
        <input id="search" className="input pr-10" placeholder="Search dishes, places, or cuisines" />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-60" aria-hidden>?</div>
      </div>
    </div>
  );
}
