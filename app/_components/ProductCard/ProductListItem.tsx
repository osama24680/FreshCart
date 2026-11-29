import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { AddButtonWishlist } from "../AddButtonWishlist";
import { IProduct } from "@/interfaces";
import CompareButton from "../Compare/CompareButton";
import { toCompareItem } from "../Compare/compareItem";
import Rating from "../Rating/Rating";
import { AddButton } from "../AddButtonCart";

const actionClass =
  "flex size-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all duration-200 hover:scale-110 hover:border-transparent hover:shadow-md";

// The "list" view of /products: image left, details middle, price + actions right
interface IProps {
  product: IProduct;
  inWishlist?: boolean;
}

const ProductListItem = ({ product, inWishlist = false }: IProps) => {
  const { priceAfterDiscount: salePrice, price } = product;
  const discount = salePrice ? Math.round((1 - salePrice / price) * 100) : 0;
  const href = `/products/${product._id}`;
  const inStock = product.quantity > 0;

  return (
    <article className="group relative flex gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 transition-all duration-300 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10 motion-safe:hover:translate-x-1 sm:gap-6 sm:p-4">
      {/* Green bar grows down the left edge on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-linear-to-b from-primary-500 to-emerald-500 transition-transform duration-500 group-hover:scale-y-100"
      />

      <Link
        href={href}
        className="relative size-28 shrink-0 overflow-hidden rounded-xl bg-white sm:size-40"
      >
        <Image
          src={product.imageCover}
          alt={product.title}
          fill
          sizes="160px"
          className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute top-1.5 left-1.5 rounded-full bg-linear-to-r from-rose-500 to-orange-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            -{discount}%
          </span>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        {/* Details */}
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-xs text-gray-500">
            {product.category.name}
            {product.brand?.name && (
              <>
                <span className="mx-1.5 text-gray-300">•</span>
                {product.brand.name}
              </>
            )}
          </p>
          <h3 className="mb-1.5 font-semibold text-gray-800 transition-colors group-hover:text-primary-700 sm:text-lg">
            <Link href={href} title={product.title} className="line-clamp-2">
              {product.title}
            </Link>
          </h3>
          <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <Rating value={product.ratingsAverage} />
            <span className="text-xs text-gray-500">
              {product.ratingsAverage} ({product.ratingsQuantity})
            </span>
            <span
              className={
                inStock
                  ? "text-xs font-medium text-primary-600"
                  : "text-xs font-medium text-red-500"
              }
            >
              • {inStock ? "In stock" : "Out of stock"}
            </span>
          </div>
          <p className="hidden text-sm text-gray-500 md:line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Price + actions */}
        <div className="flex items-center justify-between gap-3 sm:w-44 sm:shrink-0 sm:flex-col sm:items-end">
          <div className="flex flex-wrap items-baseline gap-x-2 sm:flex-col sm:items-end">
            <span className="text-lg font-bold text-gray-800 sm:text-xl">
              {(salePrice ?? price).toLocaleString()} EGP
            </span>
            {salePrice && (
              <span className="text-xs text-gray-400 line-through">
                {price.toLocaleString()} EGP
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <AddButtonWishlist
              type="button"
              title="Add to wishlist"
              ariaLabel={`Add ${product.title} to wishlist`}
              itemId={product._id}
              initialInWishlist={inWishlist}
              className={`${actionClass} hidden hover:text-red-500 sm:flex [&:hover>svg]:fill-current`}
            />
            <CompareButton
              item={toCompareItem(product)}
              className={`${actionClass} hidden hover:text-primary-600 sm:flex`}
            />
            <AddButton
              type="button"
              title="Add to cart"
              ariaLabel={`Add ${product.title} to cart`}
              productId={product._id}
              disabled={!inStock}
              className="flex size-9 items-center justify-center gap-2 rounded-full bg-primary-600 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-4"
            >
              <ShoppingCart
                className="size-4 transition-transform motion-safe:group-hover:-rotate-12"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Add</span>
            </AddButton>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductListItem;
