import { getRequest } from "./apiClient";
import type { Tag, ProductListItem } from "../types/api";

type ProductsByTagApiResponse = {
  status: string;
  data: {
    id: number;
    name: string;
    slug: string;
    products: ProductListItem[];
  };
};

export const getTags = (): Promise<Tag[]> => {
  return getRequest<Tag[]>("/tags");
};

export const getProductsByTag = async(tagId: number): Promise<ProductListItem[]> => {
  const response = await getRequest<ProductsByTagApiResponse>(`/tags/${tagId}`);
  return response.data.products;
};