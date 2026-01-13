import { getRequest } from "./apiClient";
import type { ProductListItem, ProductDetails } from "../types/api";

type ProductsApiResponse = {
  status: string;
  data: ProductListItem[];
};

type ProductApiResponse = {
  status: string;
  data: ProductDetails;
};

export const getProducts = async (): Promise<ProductListItem[]> => {
  const response = await getRequest<ProductsApiResponse>("/products");
  return response.data;
}
  

export const getProduct = async (
  productId: number
): Promise<ProductDetails> => {
  const response = await getRequest<ProductApiResponse>(
    `/products/${productId}`
  );
  return response.data; 
};
 
