import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";
import type { User } from "@/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The logged-in user. Fails with status 401 for a guest. */
    getMe: builder.query<ApiResponse<User>, void>({
      query: () => ({ url: "/users/me" }),
      providesTags: ["User"],
    }),
  }),
});

export const { useGetMeQuery } = userApi;
