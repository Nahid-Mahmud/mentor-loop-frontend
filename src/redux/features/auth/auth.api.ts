import type { ForgotPasswordValues, LoginValues, RegisterValues, ResetPasswordValues } from "@/lib/validations/auth";
import { baseApi } from "@/redux/baseApi";
import { tagTypes } from "@/redux/tagTypes";
import type { ApiResponse } from "@/redux/types";
import type { User } from "@/types";

type WithCaptcha<T> = T & { captchaToken?: string };
// Google login is not here: the browser must open /auth/google as a page.
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** Creates the account. The user still has to log in. */
    register: builder.mutation<ApiResponse<{ user: User }>, WithCaptcha<RegisterValues>>({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        data,
      }),
    }),

    login: builder.mutation<ApiResponse<{ user: User }>, WithCaptcha<LoginValues>>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        data,
      }),
      invalidatesTags: tagTypes,
    }),

    logout: builder.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          // Clears the cache, so the next user never sees this user's data.
          dispatch(baseApi.util.resetApiState());
        } catch {
          // The logout failed, so the user is still logged in. The caller gets the error.
        }
      },
    }),

    /** Emails a reset link. */
    forgetPassword: builder.mutation<ApiResponse<null>, WithCaptcha<ForgotPasswordValues>>({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        data,
      }),
    }),

    /** The token comes from the link in the email. */
    resetPassword: builder.mutation<ApiResponse<null>, ResetPasswordValues & { token: string }>({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        data,
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
} = authApi;
