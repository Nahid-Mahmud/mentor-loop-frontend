import type { ReviewValues } from "@/lib/validations/review";
import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";
import type { Review, User } from "@/types";

/** The backend sends the student's name and photo with the review, not only the id. */
export type ReviewWithStudent = Omit<Review, "studentId"> & {
  student: Pick<User, "id" | "name" | "photoUrl">;
};

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** The reviews of one course, newest first. */
    getCourseReviews: builder.query<ApiResponse<ReviewWithStudent[]>, string>({
      query: (courseId) => ({ url: `/courses/${courseId}/reviews` }),
      providesTags: ["Review"],
    }),

    /** The reviews of several courses in one list, newest first. Sends one request per course. */
    getReviewsOfCourses: builder.query<ReviewWithStudent[], string[]>({
      queryFn: async (courseIds, _api, _extraOptions, baseQuery) => {
        const results = await Promise.all(
          courseIds.map((id) => baseQuery({ url: `/courses/${id}/reviews` }))
        );
        const failed = results.find(({ error }) => error);
        if (failed?.error) return { error: failed.error };

        return {
          data: results
            .flatMap(({ data }) => (data as ApiResponse<ReviewWithStudent[]>).data)
            // The dates are text such as "2026-12-10", so they sort as text.
            .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)),
        };
      },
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
  useGetReviewsOfCoursesQuery,
  useSaveReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
