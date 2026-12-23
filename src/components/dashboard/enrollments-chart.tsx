"use client";

import { Bar, BarChart, CartesianGrid, Label, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  enrollments: { label: "Enrollments", color: "var(--chart-1)" },
} satisfies ChartConfig;

type EnrollmentsChartProps = {
  /** One item per month, oldest first. */
  data: { month: string; enrollments: number }[];
};

export function EnrollmentsChart({ data }: EnrollmentsChartProps) {
  return (
    <>
      <ChartContainer
        config={chartConfig}
        aria-hidden="true"
        className="aspect-auto h-72 w-full"
      >
        <BarChart
          data={data}
          // The table below has the same numbers for keyboards and screen readers.
          accessibilityLayer={false}
          margin={{ top: 8, right: 8, bottom: 20, left: 8 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            // "Dec 2026" becomes "Dec", so every label fits on a phone. The tooltip keeps the year.
            tickFormatter={(month: string) => month.split(" ")[0]}
            interval={0}
            tickLine={false}
            tickMargin={8}
          >
            <Label value="Month" position="bottom" offset={4} />
          </XAxis>
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            width={52}
          >
            <Label
              value="Enrollments"
              angle={-90}
              position="insideLeft"
              className="[text-anchor:middle]"
            />
          </YAxis>
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey="enrollments"
            fill="var(--color-enrollments)"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
      <table className="sr-only">
        <caption>Enrollments per month</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Enrollments</th>
          </tr>
        </thead>
        <tbody>
          {data.map(({ month, enrollments }) => (
            <tr key={month}>
              <th scope="row">{month}</th>
              <td>{enrollments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
