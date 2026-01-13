import { http } from "../api/http";
import {AxiosError} from "axios";

export type ApiError = {
  message: string;
  status?: number;
};

export const getRequest = async <T>(url: string): Promise<T> => {
  try {
    const response = await http.get<T>(url);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<unknown>;
    const errorData = axiosError.response?.data as { message?: string; error?: string } | undefined;

    throw {
      message:
        errorData?.message
        || errorData?.error
        || (axiosError.response ? "API error" : "Network error"),
      status: axiosError.response?.status,
    } satisfies ApiError;
  }
};

export const postRequest = async <TResponse, TBody>(
  url: string,
  body: TBody
): Promise<TResponse> => {
  try {
    const response = await http.post<TResponse>(url, body);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<unknown>;
    const errorData = axiosError.response?.data as { message?: string; error?: string } | undefined;

    throw {
      message:
        errorData?.message
        || errorData?.error
        || (axiosError.response ? "API error" : "Network error"),
      status: axiosError.response?.status,
    } satisfies ApiError;
  }
};