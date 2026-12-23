import { addTints } from "@/lib/categories/tints";
import type { CategoryValues } from "@/lib/validations/category";
import { baseApi } from "@/redux/baseApi";
import { refreshPages } from "@/redux/refresh-pages";
import type { ApiResponse } from "@/redux/types";
import type { ApiCategory, Category } from "@/types";

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<ApiResponse<Category[]>, void>({
      query: () => ({ url: "/categories" }),
      transformResponse: (response: ApiResponse<ApiCategory[]>) => ({
        ...response,
        data: addTints(response.data),
      }),
      providesTags: ["Category"],
    }),

    // Only an admin can use the endpoints below.
    createCategory: builder.mutation<ApiResponse<ApiCategory>, CategoryValues>({
      query: (data) => ({
        url: "/categories",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["categories"]),
    }),

    updateCategory: builder.mutation<
      ApiResponse<ApiCategory>,
      { id: string; data: CategoryValues }
    >({
      query: ({ id, data }) => ({
        url: `/categories/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["categories"]),
    }),

    /** Fails with status 409 when the category has courses. */
    deleteCategory: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["categories"]),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
