import type { ReviewValues } from "@/lib/validations/review";
import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";
import type { Review, User } from "@/types";

/** The backend sends the student's name with the review, not only the id. */
export type ReviewWithStudent = Omit<Review, "studentId"> & {
  student: Pick<User, "id" | "name">;
};

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The reviews of one course, newest first. */
    getCourseReviews: builder.query<ApiResponse<ReviewWithStudent[]>, string>({
      query: (courseId) => ({ url: `/courses/${courseId}/reviews` }),
      providesTags: ["Review"],
    }),

    // Only a student can use the endpoints below.
    /** Creates the student's review of a course, or updates it if there is one. */
    saveReview: builder.mutation<
      ApiResponse<ReviewWithStudent>,
      { courseId: string; data: ReviewValues }
    >({
      query: ({ courseId, data }) => ({
        url: `/courses/${courseId}/reviews/mine`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Review"],
    }),

    /** Takes the id of the review, not of the course. */
    deleteReview: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const {
  useGetCourseReviewsQuery,
  useSaveReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
