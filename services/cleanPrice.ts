// The API sends priceAfterDiscount: 0 on some products (TVs, a laptop) to mean
// "no discount". Left as is, the site shows "0 EGP" and sorts them as the cheapest.
// So every product passes through here on the way in: a sale price only stays
// if it's a real discount (above 0 and below the original price).

interface IPriced {
  price: number;
  priceAfterDiscount?: number;
}

export function cleanPrice<T extends IPriced>(product: T): T {
  const sale = product.priceAfterDiscount;
  if (sale === undefined || (sale > 0 && sale < product.price)) return product;
  return { ...product, priceAfterDiscount: undefined };
}
