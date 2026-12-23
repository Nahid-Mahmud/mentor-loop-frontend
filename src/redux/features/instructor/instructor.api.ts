import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";
import type { Course, Instructor } from "@/types";

export type InstructorWithCourses = Instructor & { courses: Course[] };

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
    }),
  }),
});

export const {
  useGetInstructorsQuery,
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
} = instructorApi;
