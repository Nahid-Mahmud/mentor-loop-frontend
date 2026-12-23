import type { CourseValues, MeetingLinkValues } from "@/lib/validations/course";
import { baseApi } from "@/redux/baseApi";
import { refreshPages } from "@/redux/refresh-pages";
import type { ApiResponse, PaginatedResponse } from "@/redux/types";
import type { Course, CourseLevel, Instructor } from "@/types";

export type CourseQuery = {
  /** Matches the course title and the instructor's name. */
  search?: string;
  /** The id of a category. */
  category?: string;
  level?: CourseLevel;
  sort?: "price-asc" | "price-desc" | "seats";
  page?: number;
  /** From 1 to 50. The backend uses 6 when this is left out. */
  limit?: number;
};

/** The public course page also shows the instructor's profile. */
export type CourseDetails = Omit<Course, "instructor"> & {
  instructor: Instructor;
};

/** Private. Only the instructor and paid students get these. */
export type CourseLinks = {
  /** Empty when there is no link. */
  meetingLink: string;
  /** Links by session number, for sessions that do not use the course link. */
  sessionLinks: Record<number, string>;
};

/** A course as its own instructor sees it. */
export type OwnCourse = Course & CourseLinks;

export const courseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<PaginatedResponse<Course>, CourseQuery | void>({
      query: (params) => ({ url: "/courses", params: params ?? undefined }),
      providesTags: ["Course"],
    }),

    getCourse: builder.query<ApiResponse<CourseDetails>, string>({
      query: (id) => ({ url: `/courses/${id}` }),
      providesTags: ["Course"],
    }),

    // Only an instructor can use the endpoints below, and only for their own courses.
    getMyCourses: builder.query<ApiResponse<OwnCourse[]>, void>({
      query: () => ({ url: "/courses/mine" }),
      providesTags: ["Course"],
    }),

    getMyCourse: builder.query<ApiResponse<OwnCourse>, string>({
      query: (id) => ({ url: `/courses/mine/${id}` }),
      providesTags: ["Course"],
    }),

    // The list of instructors contains their courses, and a category counts its courses.
    createCourse: builder.mutation<ApiResponse<OwnCourse>, CourseValues>({
      query: (data) => ({
        url: "/courses",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Course", "Instructor", "Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["courses", "instructors", "categories"]),
    }),

    updateCourse: builder.mutation<
      ApiResponse<OwnCourse>,
      { id: string; data: CourseValues }
    >({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Course", "Instructor", "Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["courses", "instructors", "categories"]),
    }),

    /** Changes the link of one session, or of the course when there is no session number. */
    updateMeetingLink: builder.mutation<
      ApiResponse<OwnCourse>,
      { id: string; data: MeetingLinkValues & { sessionNumber?: number } }
    >({
      query: ({ id, data }) => ({
        url: `/courses/${id}/meeting-link`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Course"],
    }),

    /** Fails with status 409 when students hold seats in the course. */
    deleteCourse: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Course", "Instructor", "Category"],
      onQueryStarted: (_, { queryFulfilled }) =>
        refreshPages(queryFulfilled, ["courses", "instructors", "categories"]),
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseQuery,
  useGetMyCoursesQuery,
  useGetMyCourseQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useUpdateMeetingLinkMutation,
  useDeleteCourseMutation,
} = courseApi;
