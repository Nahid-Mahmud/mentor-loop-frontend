import { baseApi } from "@/redux/baseApi";
import type { ApiResponse } from "@/redux/types";

export type AdminStats = {
  users: number;
  courses: number;
  enrollments: number;
  /** Whole US dollars. */
  revenue: number;
  /** The last 6 months, oldest first. The month looks like "2026-12". */
  enrollmentsPerMonth: { month: string; enrollments: number }[];
};

export type InstructorStats = {
  courses: number;
  /** A student in two courses counts once. */
  paidStudents: number;
  /** Whole US dollars. */
  revenue: number;
};

export const statsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /** Only an admin can use this. */
    getAdminStats: builder.query<ApiResponse<AdminStats>, void>({
      query: () => ({ url: "/stats/admin" }),
      providesTags: ["User", "Course", "Enrollment", "Payment"],
    }),

    /** The numbers of the instructor's own courses. */
    getInstructorStats: builder.query<ApiResponse<InstructorStats>, void>({
      query: () => ({ url: "/stats/instructor" }),
      providesTags: ["Course", "Enrollment", "Payment"],
    }),
  }),
});

export const { useGetAdminStatsQuery, useGetInstructorStatsQuery } = statsApi;
