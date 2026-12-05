import { PRODUCTS } from "@/constants/constants";
import { Product } from "@/types/product";

export async function getProducts(): Promise<Product[]> {
  return Promise.resolve(PRODUCTS);
}

export async function getProductById(
  productId: number,
): Promise<Product | undefined> {
  const product = PRODUCTS.find((p) => p.id === productId);
  return Promise.resolve(product);
}
