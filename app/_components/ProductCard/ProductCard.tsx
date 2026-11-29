import Image from "next/image";
import Link from "next/link";
import { Eye, Plus } from "lucide-react";
import { AddButtonWishlist } from "../AddButtonWishlist";
import { IProduct } from "@/interfaces";
import CompareButton from "../Compare/CompareButton";
import { toCompareItem } from "../Compare/compareItem";
import Rating from "../Rating/Rating";
import { AddButton } from "../AddButtonCart";

const actionClass =
  "flex size-7 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-all duration-200 hover:scale-110 sm:size-8";

interface IProps {
  product: IProduct;
  inWishlist?: boolean; // the page passes it, so the heart starts filled
}

// Same card as Featured Products, as its own component so any section can reuse it
const ProductCard = ({ product, inWishlist = false }: IProps) => {
  const { priceAfterDiscount: salePrice, price } = product;
  const discount = salePrice ? Math.round((1 - salePrice / price) * 100) : 0;
  const href = `/products/${product._id}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-600/10">
      <div className="relative overflow-hidden">
        <Link href={href} className="relative block h-40 bg-white sm:h-60">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute top-2 left-2 rounded-full bg-linear-to-r from-rose-500 to-orange-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-xs">
            -{discount}%
          </span>
        )}

        {/* Slide in on hover for mouse users, always visible on touch */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 transition-all duration-300 sm:top-3 sm:right-3 sm:gap-2 pointer-fine:translate-x-3 pointer-fine:opacity-0 pointer-fine:group-focus-within:translate-x-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100">
          <AddButtonWishlist
            type="button"
            title="Add to wishlist"
            ariaLabel={`Add ${product.title} to wishlist`}
            itemId={product._id}
            initialInWishlist={inWishlist}
            className={`${actionClass} hover:text-red-500 [&:hover>svg]:fill-current`}
          />
          <CompareButton
            item={toCompareItem(product)}
            className={`${actionClass} hover:text-primary-600`}
          />
          <Link
            href={href}
            title="View product"
            aria-label={`View ${product.title}`}
            className={`${actionClass} hover:text-primary-600`}
          >
            <Eye className="size-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-1 text-xs text-gray-500">{product.category.name}</p>
        <h3 className="mb-1 text-sm font-medium text-gray-800 transition-colors group-hover:text-primary-700 sm:text-base">
          <Link href={href} title={product.title} className="line-clamp-2">
            {product.title}
          </Link>
        </h3>

        <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <Rating value={product.ratingsAverage} />
          <span className="text-xs text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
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
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30 sm:size-10"
            productId={product._id}
          >
            <Plus className="size-4" />
          </AddButton>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
