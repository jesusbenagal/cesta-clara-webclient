import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/shared/lib/format-money";

import type { ProductPriceTimelinePoint } from "../types/price-tracking.types";

type ProductPriceTimelineChartProps = {
  points: ProductPriceTimelinePoint[];
};

type ChartPoint = {
  date: string;
  label: string;
  price: number;
};

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value));
}

function formatFullDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function ProductPriceTimelineChart({
  points,
}: ProductPriceTimelineChartProps) {
  const chartData: ChartPoint[] = points.map((point) => ({
    date: point.recordedAt,
    label: formatShortDate(point.recordedAt),
    price: point.price,
  }));

  if (points.length === 0) {
    return (
      <Card className="rounded-3xl shadow-sm">
        <CardHeader>
          <CardTitle>Histórico de precio</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed text-center text-sm text-muted-foreground">
            Todavía no hay puntos de histórico para este producto.
          </div>
        </CardContent>
      </Card>
    );
  }

  if (points.length === 1) {
    return (
      <Card className="rounded-3xl shadow-sm">
        <CardHeader>
          <CardTitle>Histórico de precio</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex h-72 flex-col items-center justify-center rounded-3xl border border-dashed text-center">
            <p className="text-3xl font-semibold">
              {formatMoney(points[0].price)}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Primer precio registrado el {formatFullDate(points[0].recordedAt)}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Cuando haya más cambios, aquí aparecerá la gráfica.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl shadow-sm">
      <CardHeader>
        <CardTitle>Histórico de precio</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                fontSize={12}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                fontSize={12}
                tickFormatter={(value) => `${Number(value).toFixed(2)} €`}
                width={64}
              />

              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(value) => [formatMoney(Number(value)), "Precio"]}
                labelFormatter={(_, payload) => {
                  const point = payload?.[0]?.payload as ChartPoint | undefined;

                  return point ? formatFullDate(point.date) : "";
                }}
              />

              <Line
                type="monotone"
                dataKey="price"
                stroke="var(--primary)"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
