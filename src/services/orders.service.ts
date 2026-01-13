import { postRequest } from "./apiClient";
import type { OrderRequest, OrderResponse } from "../types/api";

type OrderApiResponse = {
  status: string;
  data: OrderResponse;
};

export const createOrder = async (
  userId: string,
  orderData: OrderRequest
): Promise<OrderResponse> => {
  const response = await postRequest<OrderApiResponse, OrderRequest>(
    `/users/${userId}/orders`,
    orderData
  );
  return response.data;
};
