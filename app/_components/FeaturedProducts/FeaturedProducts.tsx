import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Plus, SearchX } from "lucide-react";
import CompareButton from "../Compare/CompareButton";
import { toCompareItem } from "../Compare/compareItem";
import getFeaturedProducts, {
  getCatalog,
  getProductsPage,
} from "@/api/products.service";
import getCategories from "@/api/categories.service";
import getBrands from "@/api/brands.service";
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
import Rating from "../Rating/Rating";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";
import { AddButton } from "../AddButtonCart";
import { AddButtonWishlist } from "../AddButtonWishlist";
import { getWishlistIds } from "@/api/actions/wishlist.actions";

const actionClass =
  "flex size-7 items-center justify-center rounded-full bg-white text-gray-600 sm:size-8 shadow-sm transition-all duration-200 hover:scale-110";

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
    <section id="featured" className="scroll-mt-24 py-10">
      <div className="container mx-auto px-4">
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
                {products.map((product, i) => {
                  const { priceAfterDiscount: salePrice, price } = product;
                  const discount = salePrice
                    ? Math.round((1 - salePrice / price) * 100)
                    : 0;

                  return (
                    <Reveal
                      key={product._id}
                      delay={(i % 6) * 70}
                      className="h-full"
                    >
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10">
                        <div className="relative overflow-hidden">
                          <Link
                            href={`/products/${product._id}`}
                            className="relative block h-40 bg-white sm:h-60"
                          >
                            <Image
                              src={product.imageCover}
                              alt={product.title}
                              fill
                              sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                              className="object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          </Link>

                          {discount > 0 && (
                            <span className="absolute top-2 left-2 rounded-full bg-linear-to-r from-rose-500 to-orange-500 px-2 py-0.5 text-[11px] sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-xs font-bold text-white shadow-sm">
                              -{discount}%
                            </span>
                          )}

                          {/* Slide in on hover for mouse users, always visible on touch */}
                          <div className="absolute top-2 right-2 flex flex-col gap-1.5 transition-all sm:top-3 sm:right-3 sm:gap-2 duration-300 pointer-fine:translate-x-3 pointer-fine:opacity-0 pointer-fine:group-focus-within:translate-x-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100">
                            <AddButtonWishlist
                              type="button"
                              title="Add to wishlist"
                              itemId={product._id}
                              initialInWishlist={wishlistIds.includes(
                                product._id,
                              )}
                              ariaLabel={`Add ${product.title} to wishlist`}
                              className={`${actionClass} hover:text-red-500 [&:hover>svg]:fill-current`}
                            />
                            <CompareButton
                              item={toCompareItem(product)}
                              className={`${actionClass} hover:text-primary-600`}
                            />
                            <Link
                              href={`/products/${product._id}`}
                              title="View product"
                              aria-label={`View ${product.title}`}
                              className={`${actionClass} hover:text-primary-600`}
                            >
                              <Eye className="size-4" />
                            </Link>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-3 sm:p-4">
                          <p className="mb-1 text-xs text-gray-500">
                            {product.category.name}
                          </p>
                          <h3 className="mb-1 text-sm font-medium text-gray-800 transition-colors sm:text-base group-hover:text-primary-700">
                            <Link
                              href={`/products/${product._id}`}
                              title={product.title}
                              className="line-clamp-2"
                            >
                              {product.title}
                            </Link>
                          </h3>

                          <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <Rating value={product.ratingsAverage} />
                            <span className="text-xs text-gray-500">
                              {product.ratingsAverage} (
                              {product.ratingsQuantity})
                            </span>
                          </div>

                          <div className="mt-auto flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                              <span className="text-sm font-bold text-gray-800 sm:text-lg">
                                {salePrice ?? price} EGP
                              </span>
                              {salePrice && (
                                <span className="text-xs text-gray-400 line-through">
                                  {price} EGP
                                </span>
                              )}
                            </div>

                            <AddButton
                              type="button"
                              title="Add to cart"
                              ariaLabel={`Add ${product.title} to cart`}
                              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 sm:size-10 text-white shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30"
                              productId={product._id}
                            >
                              <Plus className="size-4" />
                            </AddButton>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}

            {/* More than one page of matches: send them to /products for the rest */}
            {filteredPage && total > products.length && (
              <div className="mt-8 flex justify-center">
                <Link
                  href={allResultsHref}
                  className="group flex items-center gap-2 rounded-full border-2 border-primary-600 px-6 py-2.5 font-semibold text-primary-700 transition-all hover:bg-primary-600 hover:text-white"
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
