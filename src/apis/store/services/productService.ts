import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { DataType } from "../../types/product";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://hiring-test.stag.tekoapis.net/api/",
  }),
  endpoints: (build) => ({
    getDataProduct: build.query<DataType, void>({
      query: () => "products/management",
    }),
  }),
});
export const { useGetDataProductQuery } = productApi;
