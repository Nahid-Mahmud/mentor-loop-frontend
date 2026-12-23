import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = { label: string; value: string | number };

export function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1">
        <p className="text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  );
}
