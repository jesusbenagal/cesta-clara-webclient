import { AlertCircle, BarChart3, TrendingDown, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMoney } from "@/shared/lib/format-money";

import {
  usePriceChanges,
  usePriceTrackingSummary,
} from "../api/price-tracking.queries";
import { PriceChangeCard } from "../components/price-change-card";
import type { PriceChangeItem } from "../types/price-tracking.types";

const DEFAULT_POSTAL_CODE = "28001";
const DEFAULT_DAYS = 30;
const DEFAULT_LIMIT = 50;

const queryParams = {
  postalCode: DEFAULT_POSTAL_CODE,
  days: DEFAULT_DAYS,
  limit: DEFAULT_LIMIT,
};

function SummarySkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="h-28 rounded-3xl" />
      ))}
    </div>
  );
}

function ChangesSkeleton() {
  return (
    <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="h-full rounded-3xl">
          <CardContent className="space-y-4 p-4">
            <div className="flex gap-4">
              <Skeleton className="h-20 w-20 rounded-3xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-6 w-32 rounded-full" />
              </div>
            </div>

            <Skeleton className="h-10 rounded-2xl" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function PriceTrackingError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="rounded-3xl border-destructive/30 shadow-sm">
      <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold">No se pudieron cargar los cambios</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que el backend esté arrancado y que exista histórico de
              precios.
            </p>
          </div>
        </div>

        <Button variant="outline" className="rounded-2xl" onClick={onRetry}>
          Reintentar
        </Button>
      </CardContent>
    </Card>
  );
}

function EmptyChanges() {
  return (
    <Card className="rounded-3xl border-dashed shadow-sm">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
          <BarChart3 className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          Sin cambios recientes
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Cuando el sync detecte cambios de precio, aparecerán aquí.
        </p>
      </CardContent>
    </Card>
  );
}

function SummaryCard({
  label,
  value,
  icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  tone?: "default" | "success" | "danger" | "accent";
}) {
  const toneClassName = {
    default: "bg-muted/70 text-foreground",
    success: "bg-secondary text-success",
    danger: "bg-destructive/10 text-destructive",
    accent: "bg-accent/70 text-accent-foreground",
  }[tone];

  return (
    <Card className="rounded-3xl shadow-sm">
      <CardContent className="p-4">
        <div
          className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ${toneClassName}`}
        >
          {icon}
        </div>

        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}

function ChangesGrid({ changes }: { changes: PriceChangeItem[] }) {
  if (changes.length === 0) {
    return <EmptyChanges />;
  }

  return (
    <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
      {changes.map((change) => (
        <PriceChangeCard
          key={`${change.productId}-${change.recordedAt}`}
          change={change}
        />
      ))}
    </div>
  );
}

export function PriceTrackingPage() {
  const summaryQuery = usePriceTrackingSummary(queryParams);
  const changesQuery = usePriceChanges("changes", queryParams);
  const increasesQuery = usePriceChanges("increases", queryParams);
  const decreasesQuery = usePriceChanges("decreases", queryParams);

  const summary = summaryQuery.data;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Precios
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Seguimiento de precios
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Consulta subidas, bajadas y evolución reciente del catálogo.
          </p>
        </div>

        <div className="rounded-2xl border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
          Últimos{" "}
          <span className="font-medium text-foreground">{DEFAULT_DAYS}</span>{" "}
          días · CP{" "}
          <span className="font-medium text-foreground">
            {DEFAULT_POSTAL_CODE}
          </span>
        </div>
      </div>

      {summaryQuery.isLoading ? <SummarySkeleton /> : null}

      {summaryQuery.isError ? (
        <PriceTrackingError onRetry={() => void summaryQuery.refetch()} />
      ) : null}

      {summary ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            label="Cambios"
            value={summary.totalChanges}
            icon={<BarChart3 className="h-5 w-5" />}
            tone="default"
          />

          <SummaryCard
            label="Subidas"
            value={summary.totalIncreases}
            icon={<TrendingUp className="h-5 w-5" />}
            tone="danger"
          />

          <SummaryCard
            label="Bajadas"
            value={summary.totalDecreases}
            icon={<TrendingDown className="h-5 w-5" />}
            tone="success"
          />

          <SummaryCard
            label="Impacto total"
            value={formatMoney(summary.totalDifference)}
            icon={<BarChart3 className="h-5 w-5" />}
            tone="accent"
          />
        </div>
      ) : null}

      <Tabs defaultValue="changes" className="space-y-4">
        <TabsList className="grid h-auto w-full grid-cols-3 rounded-3xl bg-muted/70 p-1 sm:w-fit">
          <TabsTrigger value="changes" className="rounded-2xl">
            Todos
          </TabsTrigger>

          <TabsTrigger value="increases" className="rounded-2xl">
            Subidas
          </TabsTrigger>

          <TabsTrigger value="decreases" className="rounded-2xl">
            Bajadas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="changes" className="space-y-4">
          {changesQuery.isLoading ? <ChangesSkeleton /> : null}

          {changesQuery.isError ? (
            <PriceTrackingError onRetry={() => void changesQuery.refetch()} />
          ) : null}

          {changesQuery.isSuccess ? (
            <ChangesGrid changes={changesQuery.data.data} />
          ) : null}
        </TabsContent>

        <TabsContent value="increases" className="space-y-4">
          {increasesQuery.isLoading ? <ChangesSkeleton /> : null}

          {increasesQuery.isError ? (
            <PriceTrackingError onRetry={() => void increasesQuery.refetch()} />
          ) : null}

          {increasesQuery.isSuccess ? (
            <ChangesGrid changes={increasesQuery.data.data} />
          ) : null}
        </TabsContent>

        <TabsContent value="decreases" className="space-y-4">
          {decreasesQuery.isLoading ? <ChangesSkeleton /> : null}

          {decreasesQuery.isError ? (
            <PriceTrackingError onRetry={() => void decreasesQuery.refetch()} />
          ) : null}

          {decreasesQuery.isSuccess ? (
            <ChangesGrid changes={decreasesQuery.data.data} />
          ) : null}
        </TabsContent>
      </Tabs>
    </section>
  );
}
