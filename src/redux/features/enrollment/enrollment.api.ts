import { baseApi } from "@/redux/baseApi";
import type { CourseLinks } from "@/redux/features/course/course.api";
import { refreshPages } from "@/redux/refresh-pages";
import type { ApiResponse } from "@/redux/types";
import type { Course, Enrollment, Payment } from "@/types";

/** An enrollment as its own student sees it. The links are empty unless the status is "paid". */
export type OwnEnrollment = Pick<Enrollment, "id" | "status" | "enrolledAt"> &
  CourseLinks & {
    /** Null when the instructor deleted the course after the student cancelled. */
    course: Course | null;
    payment: Pick<Payment, "amount" | "status" | "transactionId"> | null;
  };

export type EnrollmentSummary = {
  enrolledCourses: number;
  completedCourses: number;
  /** Whole US dollars. */
  totalSpent: number;
};

// Only a student can use these endpoints, and only for their own enrollments.
export const enrollmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** Newest first. */
    getMyEnrollments: builder.query<ApiResponse<OwnEnrollment[]>, void>({
      query: () => ({ url: "/enrollments/mine" }),
      providesTags: ["Enrollment"],
    }),

    getEnrollmentSummary: builder.query<ApiResponse<EnrollmentSummary>, void>({
      query: () => ({ url: "/enrollments/mine/summary" }),
      providesTags: ["Enrollment"],
    }),

    /** Fails with status 404 when the student is not enrolled in the course. */
    getEnrollmentByCourse: builder.query<ApiResponse<OwnEnrollment>, string>({
      query: (courseId) => ({ url: `/enrollments/mine/course/${courseId}` }),
      providesTags: ["Enrollment"],
    }),

    getMyEnrollment: builder.query<ApiResponse<OwnEnrollment>, string>({
      // The id comes from the page URL, so it must not be able to change the path.
      query: (id) => ({ url: `/enrollments/mine/${encodeURIComponent(id)}` }),
      providesTags: ["Enrollment"],
    }),

    /** Takes a seat, or returns the unpaid enrollment that the student already has. */
    createEnrollment: builder.mutation<
      ApiResponse<OwnEnrollment>,
      { courseId: string }
    >({
      query: (data) => ({
        url: "/enrollments",
        method: "POST",
        data,
      }),
      // The course and the list of instructors show how many seats are taken.
      invalidatesTags: ["Enrollment", "Payment", "Course", "Instructor"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["courses", "instructors"]),
    }),

    /** Returns the URL of the Stripe page where the student pays. */
    checkoutEnrollment: builder.mutation<ApiResponse<{ url: string }>, string>({
      query: (id) => ({
        url: `/enrollments/${id}/checkout`,
        method: "POST",
      }),
      // The backend can find out here that the student already paid.
      invalidatesTags: ["Enrollment", "Payment"],
    }),

    /** For the page after the payment. The status stays "pending" if Stripe has no payment. */
    confirmPayment: builder.mutation<ApiResponse<OwnEnrollment>, string>({
      query: (id) => ({
        // The id comes from the page URL, so it must not be able to change the path.
        url: `/enrollments/${encodeURIComponent(id)}/confirm-payment`,
        method: "POST",
      }),
      invalidatesTags: ["Enrollment", "Payment"],
    }),

    /** Cancels an unpaid enrollment and frees its seat. */
    cancelEnrollment: builder.mutation<ApiResponse<OwnEnrollment>, string>({
      query: (id) => ({
        url: `/enrollments/${id}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: ["Enrollment", "Payment", "Course", "Instructor"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["courses", "instructors"]),
    }),
  }),
});

export const {
  useGetMyEnrollmentsQuery,
  useGetEnrollmentSummaryQuery,
  useGetEnrollmentByCourseQuery,
  useGetMyEnrollmentQuery,
  useCreateEnrollmentMutation,
  useCheckoutEnrollmentMutation,
  useConfirmPaymentMutation,
  useCancelEnrollmentMutation,
} = enrollmentApi;
