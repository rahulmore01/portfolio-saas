// Skeleton Component for ResourceCard during Loading
export function ResourceCardSkeleton({ index }: { index: number }) {
  return (
    <div className="flex animate-pulse flex-col items-center justify-center rounded-lg border border-border p-4">
      <div className="mb-4 h-14 w-14 rounded-md bg-muted-foreground"></div>
      <div className="mb-2 h-4 w-3/4 rounded bg-muted-foreground"></div>
    </div>
  );
}
export function ImageSkeleton() {
  return <div className="h-14 w-14 animate-pulse rounded-md bg-muted"></div>;
}
