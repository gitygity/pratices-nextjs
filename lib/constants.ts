import { ProductItem } from "./types";


export const PRODUCTS: ProductItem[] = Array.from({ length: 100 }).map((_, index) => {
  const id = (index + 1).toString();

  return {
    id,
    name: `product-${id}`,
    image: `https://picsum.photos/seed/product-${id}/300/300`,
    url: `/products/${id}`,
  };
});