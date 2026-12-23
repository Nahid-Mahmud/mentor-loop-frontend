import type { CategoryValues } from "@/lib/validations/category";
import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";
import type { Category } from "@/types";

/** The backend does not store the color, so the frontend has to add the tint. */
export type ApiCategory = Omit<Category, "tint">;

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<ApiResponse<ApiCategory[]>, void>({
      query: () => ({ url: "/categories" }),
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
    }),

    /** Fails with status 409 when the category has courses. */
    deleteCategory: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
