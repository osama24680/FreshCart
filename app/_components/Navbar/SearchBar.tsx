"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SearchBar = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState<string>("");

  function submitSearchValue(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const term = searchValue.trim();
    if (!term) return;
    router.push(`/products?q=${encodeURIComponent(term)}`);
  }

  return (
    <form
      action="/products"
      role="search"
      onSubmit={submitSearchValue}
      className="hidden max-w-xl flex-1 lg:flex"
    >
      <div className="group/search relative w-full">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gray-500 transition-colors group-focus-within/search:text-primary-500" />
        <input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          type="search"
          name="q"
          placeholder="Search for products, brands and more..."
          aria-label="Search products"
          className="w-full h-12 rounded-xl border border-transparent bg-gray-100 pr-24 pl-11 text-sm text-gray-800 transition-all placeholder:text-gray-500 focus:border-primary-300 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute top-1/2 right-1.5 flex h-9 -translate-y-1/2 items-center justify-center rounded-lg bg-gray-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-600"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
