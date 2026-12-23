import { baseApi } from "@/redux/baseApi";
import type { PaginatedResponse } from "@/redux/types";
import type { Course, Payment, User } from "@/types";

export type PaymentQuery = {
  page?: number;
  /** From 1 to 50. The backend uses 10 when this is left out. */
  limit?: number;
};

export type OwnPayment = Payment & {
  /** Null when the instructor deleted the course after the student cancelled. */
  course: Pick<Course, "id" | "title"> | null;
};

/** A payment as an admin sees it. */
export type PaymentWithStudent = OwnPayment & {
  student: Pick<User, "id" | "name">;
};

// To pay for a course, use the checkout in the enrollment API.
export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The student's own payments, newest first. Only a student can use this. */
    getMyPayments: builder.query<
      PaginatedResponse<OwnPayment>,
      PaymentQuery | void
    >({
      query: (params) => ({
        url: "/payments/mine",
        params: params ?? undefined,
      }),
      providesTags: ["Payment"],
    }),

    /** Everyone's payments, newest first. Only an admin can use this. */
    getPayments: builder.query<
      PaginatedResponse<PaymentWithStudent>,
      PaymentQuery | void
    >({
      query: (params) => ({ url: "/payments", params: params ?? undefined }),
      providesTags: ["Payment"],
    }),
  }),
});

export const { useGetMyPaymentsQuery, useGetPaymentsQuery } = paymentApi;
