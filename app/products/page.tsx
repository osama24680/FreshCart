import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, PackageOpen, SearchX } from "lucide-react";
import getCategories from "@/api/categories.service";
import { getProductsPage, PRODUCTS_PER_PAGE } from "@/api/products.service";
import Loading from "../_components/Loading/Loading";
import Pagination from "../_components/Pagination/Pagination";
import ProductCard from "../_components/ProductCard/ProductCard";
import Reveal from "../_components/Reveal/Reveal";

interface IProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

// ?page= comes as text and anyone can type it: anything that isn't
// a whole number from 1 up falls back to page 1
const parsePage = (page?: string): number => {
  const number = Number(page);
  return Number.isInteger(number) && number >= 1 ? number : 1;
};

export async function generateMetadata({
  searchParams,
}: IProps): Promise<Metadata> {
  const { category: categoryId } = await searchParams;
  if (!categoryId) return { title: "All Products | FreshCart" };

  const category = (await getCategories()).find((c) => c._id === categoryId);
  return {
    title: `${category?.name ?? "Category Not Found"} | FreshCart`,
  };
}

const RenderDesign = async ({ searchParams }: IProps) => {
  const { category: categoryId, page } = await searchParams;

  const category = categoryId
    ? (await getCategories()).find((c) => c._id === categoryId)
    : undefined;
  if (categoryId && !category) notFound();

  const { products, total, currentPage, numberOfPages } = await getProductsPage(
    { page: parsePage(page), categoryId: category?._id },
  );
  // ?page=99 when there are only 3 pages → 404 instead of an empty grid
  if (!products.length && currentPage > 1) notFound();

  // Same URL with another page number. Page 1 has no ?page= (cleaner link)
  const getPageHref = (pageNumber: number) => {
    const query = new URLSearchParams();
    if (category) query.set("category", category._id);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    const queryString = query.toString();
    return queryString ? `/products?${queryString}` : "/products";
  };

  // "Showing 21–40 of 56"
  const from = (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
  const to = from + products.length - 1;

  const title = category?.name ?? "All Products";

  return (
    <main className="min-h-screen bg-white">
      {/* ===== Header (Figma: green gradient, breadcrumb, icon + title) ===== */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        {/* Soft light circles for depth */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] size-72 rounded-full bg-white/10 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[30%] size-80 rounded-full bg-primary-300/20 blur-3xl"
        />

        <div className="relative container mx-auto px-4 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className="text-white/70 transition-colors hover:text-white"
            >
              Home
            </Link>
            <ChevronRight
              className="size-3.5 text-white/50"
              aria-hidden="true"
            />
            {category ? (
              <>
                <Link
                  href="/categories"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  Categories
                </Link>
                <ChevronRight
                  className="size-3.5 text-white/50"
                  aria-hidden="true"
                />
                <span className="font-medium">{category.name}</span>
              </>
            ) : (
              <span className="font-medium">All Products</span>
            )}
          </nav>

          <div className="flex items-center gap-5">
            <span className="group flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
              {category ? (
                <Image
                  src={category.image}
                  alt=""
                  width={64}
                  height={64}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <PackageOpen className="size-7" aria-hidden="true" />
              )}
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
              <p className="mt-1 text-white/80">
                {category
                  ? `Browse our ${category.name} collection`
                  : "Explore our complete product collection"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Products ===== */}
      <section className="container mx-auto px-4 py-8">
        {products.length ? (
          <>
            <p className="mb-6 text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {from}–{to}
              </span>{" "}
              of <span className="font-semibold text-gray-800">{total}</span>{" "}
              products
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product, i) => (
                <Reveal
                  key={product._id}
                  delay={(i % 5) * 70}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              numberOfPages={numberOfPages}
              getHref={getPageHref}
            />
          </>
        ) : (
          // Empty category (or the API failed): a friendly dead end with a way out
          <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
            <span className="mb-5 flex size-20 items-center justify-center rounded-full bg-primary-50 text-primary-600 motion-safe:animate-float">
              <SearchX className="size-9" aria-hidden="true" />
            </span>
            <h2 className="mb-2 text-2xl font-bold text-gray-800">
              No products here yet
            </h2>
            <p className="mb-6 text-gray-500">
              {category
                ? `We're restocking ${category.name}. Check back soon or explore other products.`
                : "We couldn't load the products. Please try again in a moment."}
            </p>
            <Link
              href={category ? "/products" : "/"}
              className="rounded-full bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
            >
              {category ? "Browse All Products" : "Back to Home"}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

const ProductsPage = ({ searchParams }: IProps) => {
  return (
    <Suspense
      fallback={<Loading label="Loading products" className="min-h-screen" />}
    >
      <RenderDesign searchParams={searchParams} />
    </Suspense>
  );
};

export default ProductsPage;
