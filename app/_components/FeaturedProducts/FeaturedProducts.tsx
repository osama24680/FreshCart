import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import getFeaturedProducts, {
  getCatalog,
  getProductsPage,
} from "@/services/products.service";
import getCategories from "@/services/categories.service";
import getBrands from "@/services/brands.service";
import ProductFilters from "@/app/products/ProductFilters";
import { getFacets } from "@/app/products/facets";
import SortSelect from "@/app/products/SortSelect";
import {
  filtersToHref,
  hasActiveFilters,
  parseFilters,
  type RawSearchParams,
} from "@/app/products/filters";
import NoItems from "../NoItems/NoItems";
import Loading from "../Loading/Loading";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";
import { getWishlistIds } from "@/services/actions/wishlist.actions";

interface IProps {
  searchParams: Promise<RawSearchParams>;
}

async function RenderFeaturedProducts({ searchParams }: IProps) {
  // The same filters as /products, but they change the home page URL
  const filters = parseFilters(await searchParams);
  const filtered = hasActiveFilters(filters) || Boolean(filters.sort);

  // Everything at the same time; one wishlist request for all the cards
  const [featured, filteredPage, wishlistIds, categories, brands, catalog] =
    await Promise.all([
      filtered ? Promise.resolve([]) : getFeaturedProducts(),
      filtered
        ? getProductsPage({
            page: 1,
            categoryIds: filters.categories,
            brandIds: filters.brands,
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice,
            sort: filters.sort,
          })
        : Promise.resolve(null),
      getWishlistIds(),
      getCategories(),
      getBrands(),
      getCatalog(),
    ]);
  // Only the options that have products (with counts), for the sidebar
  const facets = getFacets(catalog, filters, categories, brands);
  // No filters: the featured products. Filters: the first page of matches
  const products = filteredPage?.products ?? featured;
  const total = filteredPage?.total ?? products.length;
  // The same filters on /products, with all pages
  const allResultsHref = filtersToHref({ ...filters, page: 1 });

  return (
    <section id="featured" className="scroll-mt-24 py-10 xl:scroll-mt-36">
      <div className="container">
        <SectionHeading
          title="Featured"
          highlight="Products"
          link={{ label: "View All Products", href: "/products" }}
        />

        <div className="grid items-start gap-6 lg:grid-cols-[16rem_1fr]">
          <ProductFilters
            // key: when the price changes from outside, the slider starts fresh
            key={`${filters.minPrice ?? ""}-${filters.maxPrice ?? ""}`}
            categories={facets.categories}
            brands={facets.brands}
            filters={filters}
            priceCeiling={facets.priceCeiling}
            basePath="/"
          />

          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-500">
                {filtered ? (
                  <>
                    <span className="font-semibold text-gray-800">{total}</span>{" "}
                    {total === 1 ? "product matches" : "products match"} your
                    filters
                  </>
                ) : (
                  "Hand-picked for you"
                )}
              </p>
              <SortSelect filters={filters} basePath="/" />
            </div>

            {!products.length ? (
              <NoItems
                icon={SearchX}
                title="No matching products"
                description="Try removing a filter or widening the price range."
                action={{ label: "Clear Filters", href: "/" }}
                className="rounded-2xl bg-white"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {products.map((product, i) => (
                  <Reveal
                    key={product._id}
                    delay={(i % 6) * 70}
                    className="h-full"
                  >
                    <ProductCard
                      product={product}
                      inWishlist={wishlistIds.includes(product._id)}
                    />
                  </Reveal>
                ))}
              </div>
            )}

            {/* More than one page of matches: send them to /products for the rest */}
            {filteredPage && total > products.length && (
              <div className="mt-8 flex justify-center">
                <Link
                  href={allResultsHref}
                  className="group flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-600/25"
                >
                  View all {total} results
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const FeaturedProducts = ({ searchParams }: IProps) => {
  return (
    <Suspense fallback={<Loading label="Loading products" />}>
      <RenderFeaturedProducts searchParams={searchParams} />
    </Suspense>
  );
};

export default FeaturedProducts;
