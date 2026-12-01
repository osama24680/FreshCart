import Image from "next/image";
import Link from "next/link";
import { Eye, Plus, Star } from "lucide-react";
import { AddButtonWishlist } from "../AddButtonWishlist";
import { IProduct } from "@/interfaces";
import CompareButton from "../Compare/CompareButton";
import { toCompareItem } from "../Compare/compareItem";
import { AddButton } from "../AddButtonCart";

const actionClass =
  "flex size-8 items-center justify-center rounded-xl bg-white/95 text-gray-600 shadow-soft backdrop-blur-sm transition-all duration-200 hover:scale-110";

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
    // Vendora card: the photo sits on a soft "stage" inset in the card,
    // the price uses the heading font, and the cart button is an ink tile.
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-2 ring-1 ring-gray-200/70 transition-all duration-300 hover:shadow-lift hover:ring-gray-300 motion-safe:hover:-translate-y-1">
      <div className="relative overflow-hidden rounded-2xl bg-gray-50">
        <Link href={href} className="relative block aspect-square">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-contain p-3 mix-blend-multiply transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 rounded-lg bg-primary-500 px-2 py-1 text-[11px] leading-none font-bold text-white shadow-sm shadow-primary-600/30 sm:text-xs">
            -{discount}%
          </span>
        )}

        {/* Slide in on hover for mouse users, always visible on touch */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 transition-all duration-300 pointer-fine:translate-x-3 pointer-fine:opacity-0 pointer-fine:group-focus-within:translate-x-0 pointer-fine:group-focus-within:opacity-100 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:opacity-100">
          <AddButtonWishlist
            type="button"
            title="Add to wishlist"
            ariaLabel={`Add ${product.title} to wishlist`}
            itemId={product._id}
            initialInWishlist={inWishlist}
            className={`${actionClass} hover:text-primary-500 [&:hover>svg]:fill-current`}
          />
          <CompareButton
            item={toCompareItem(product)}
            className={`${actionClass} hover:text-iris-600`}
          />
          <Link
            href={href}
            title="View product"
            aria-label={`View ${product.title}`}
            className={`${actionClass} hover:text-gray-900`}
          >
            <Eye className="size-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-2 sm:px-3">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <p className="truncate text-[11px] font-semibold tracking-wider text-gray-500 uppercase">
            {product.category.name}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-xs text-gray-500">
            <Star aria-hidden="true" className="size-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-700">
              {product.ratingsAverage}
            </span>
            <span className="text-gray-500">({product.ratingsQuantity})</span>
          </span>
        </div>
        <h3 className="mb-3 text-sm font-medium text-gray-800 sm:text-[15px]">
          <Link
            href={href}
            title={product.title}
            className="line-clamp-2 bg-linear-to-r from-gray-900 to-gray-900 bg-size-[0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-size-[100%_1px]"
          >
            {product.title}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {salePrice && (
              <span className="text-xs text-gray-500 line-through">
                {price} EGP
              </span>
            )}
            <span className="font-heading text-base font-bold text-gray-900 sm:text-lg">
              {salePrice ?? price}
              <span className="ml-1 text-xs font-semibold text-gray-500">EGP</span>
            </span>
          </div>

          <AddButton
            type="button"
            title="Add to cart"
            ariaLabel={`Add ${product.title} to cart`}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white transition-all duration-300 hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-600/30 motion-safe:hover:rotate-90 sm:size-10"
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
