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
      className="hidden max-w-2xl flex-1 lg:flex"
    >
      <div className="relative w-full">
        <input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          type="search"
          name="q"
          placeholder="Search for products, brands and more..."
          aria-label="Search products"
          className="w-full rounded-full border border-gray-200 bg-gray-50/50 px-5 py-3 pr-12 text-sm transition-all focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700"
        >
          <Search className="size-3.5" />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
