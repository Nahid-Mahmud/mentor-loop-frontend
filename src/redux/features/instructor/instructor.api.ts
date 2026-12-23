import { baseApi } from "@/redux/baseApi";
import { refreshPages } from "@/redux/refresh-pages";
import type { ApiResponse, PaginatedResponse } from "@/redux/types";
import type { Course, Enrollment, Instructor, User } from "@/types";

export type InstructorWithCourses = Instructor & { courses: Course[] };

export type CourseEnrollmentQuery = {
  /** The id of one of the instructor's courses. Leave it out to see every course. */
  course?: string;
  page?: number;
  /** From 1 to 50. The backend uses 10 when this is left out. */
  limit?: number;
};

/** An enrollment as the instructor of the course sees it. */
export type CourseEnrollment = Pick<
  Enrollment,
  "id" | "status" | "enrolledAt"
> & {
  course: Pick<Course, "id" | "title">;
  student: Pick<User, "id" | "name">;
};

export const instructorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** Leaves out instructors who have not filled in their profile. */
    getInstructors: builder.query<ApiResponse<InstructorWithCourses[]>, void>({
      query: () => ({ url: "/instructors" }),
      providesTags: ["Instructor"],
    }),

    // Only an instructor can use the endpoints below.
    /** The expertise and bio are empty until the instructor fills them in. */
    getMyProfile: builder.query<ApiResponse<Instructor>, void>({
      query: () => ({ url: "/instructors/me" }),
      providesTags: ["Instructor"],
    }),

    // The course page shows the instructor's profile, so it changes too.
    updateMyProfile: builder.mutation<
      ApiResponse<Instructor>,
      Pick<Instructor, "expertise" | "bio">
    >({
      query: (data) => ({
        url: "/instructors/me",
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Instructor", "Course"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["instructors", "courses"]),
    }),

    /** The enrollments in the instructor's own courses, newest first. */
    getCourseEnrollments: builder.query<
      PaginatedResponse<CourseEnrollment>,
      CourseEnrollmentQuery | void
    >({
      query: (params) => ({
        url: "/instructors/me/enrollments",
        params: params ?? undefined,
      }),
      providesTags: ["Enrollment"],
    }),

    /** Marks paid enrollments as completed. If one of them cannot change, none do. */
    completeEnrollments: builder.mutation<
      ApiResponse<null>,
      { ids: string[] }
    >({
      query: (data) => ({
        url: "/instructors/me/enrollments/complete",
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Enrollment"],
    }),
  }),
});

export const {
  useGetInstructorsQuery,
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
  useGetCourseEnrollmentsQuery,
  useCompleteEnrollmentsMutation,
} = instructorApi;
