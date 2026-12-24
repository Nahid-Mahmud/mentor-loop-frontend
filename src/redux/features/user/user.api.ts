import { baseApi } from "@/redux/baseApi";
import { refreshPages } from "@/redux/refresh-pages";
import type { ApiResponse, PaginatedResponse } from "@/redux/types";
import type { AccountValues } from "@/lib/validations/profile";
import type { Role, User } from "@/types";

export type UserQuery = {
  /** Matches the name and the email. */
  search?: string;
  role?: Role;
  page?: number;
  /** From 1 to 50. The backend uses 10 when this is left out. */
  limit?: number;
};

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The logged-in user. Fails with status 401 for a guest. */
    getMe: builder.query<ApiResponse<User>, void>({
      query: () => ({ url: "/users/me" }),
      providesTags: ["User"],
    }),

    /** Changes the own name. Without a new photo, the current one stays. */
    updateMe: builder.mutation<ApiResponse<User>, AccountValues>({
      query: ({ name, photo }) => {
        const data = new FormData();
        data.append("name", name);
        if (photo) data.append("photo", photo);
        return { url: "/users/me", method: "PATCH", data };
      },
      // All of these show names of users.
      invalidatesTags: [
        "User",
        "Instructor",
        "Course",
        "Review",
        "Enrollment",
        "Payment",
      ],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["instructors", "courses"]),
    }),

    // Only an admin can use the endpoints below.
    /** Newest first. */
    getUsers: builder.query<PaginatedResponse<User>, UserQuery | void>({
      query: (params) => ({ url: "/users", params: params ?? undefined }),
      providesTags: ["User"],
    }),

    // The public pages show only instructors, and hide the ones that are blocked.
    /** Fails with status 403 for the admin's own account. */
    changeRole: builder.mutation<
      ApiResponse<User>,
      { id: string; data: { role: Role } }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/role`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["User"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["instructors"]),
    }),

    /** Blocks or unblocks. Fails with status 403 for the admin's own account. */
    setBlocked: builder.mutation<
      ApiResponse<User>,
      { id: string; data: { isBlocked: boolean } }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/block`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["User", "Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["instructors", "courses", "categories"]),
    }),
  }),
});

export const {
  useGetMeQuery,
  useUpdateMeMutation,
  useGetUsersQuery,
  useChangeRoleMutation,
  useSetBlockedMutation,
} = userApi;
