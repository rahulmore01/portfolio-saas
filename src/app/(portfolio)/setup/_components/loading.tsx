// Skeleton Components for Loading States
export function DeskItemSkeleton() {
  return (
    <div className="flex animate-pulse flex-col items-center justify-start rounded-lg border border-border px-4 py-2 dark:bg-card vs:w-full">
      <div className="my-2 grid h-24 w-40 place-content-center rounded bg-muted-foreground"></div>
      <div className="mt-4 h-4 w-24 rounded bg-muted-foreground"></div>
    </div>
  );
}

export function AppSkeleton() {
  return (
    <div className="flex animate-pulse items-center justify-start gap-3 rounded-lg border border-border px-4 py-2 dark:bg-card vs:w-full">
      <div className="grid h-10 w-10 place-items-center rounded bg-muted-foreground"></div>
      <div className="hidden flex-col gap-[2px] vs:block">
        <div className="mb-2 h-4 w-16 rounded bg-muted-foreground"></div>
        <div className="h-4 w-32 rounded bg-muted-foreground"></div>
      </div>
    </div>
  );
}
