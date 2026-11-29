// Plain file (no "use client"): server components like ProductCard call
// toCompareItem, and functions from a "use client" file can't run on the server.
import type { IProduct } from "@/interfaces";

// What we keep per product: only what the compare table shows
export interface ICompareItem {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  sold: number;
  quantity: number; // stock
  brand?: string;
  category?: string;
}

export const MAX_COMPARE = 4;

export const toCompareItem = (product: IProduct): ICompareItem => ({
  _id: product._id,
  title: product.title,
  imageCover: product.imageCover,
  price: product.price,
  priceAfterDiscount: product.priceAfterDiscount,
  ratingsAverage: product.ratingsAverage,
  ratingsQuantity: product.ratingsQuantity,
  sold: product.sold,
  quantity: product.quantity,
  brand: product.brand?.name,
  category: product.category?.name,
});
