export function DeskItemSkeleton() {
  return (
    <div className="vs:w-full flex animate-pulse flex-col items-center justify-start rounded-lg border border-border px-4 py-2 dark:bg-card">
      <div className="my-2 h-24 w-40 rounded-sm bg-gray-300 dark:bg-gray-700"></div>
      <div className="vs:block mt-2 hidden h-4 w-full rounded bg-gray-300 dark:bg-gray-700"></div>
    </div>
  );
}

export function AppSkeleton() {
  return (
    <div className="vs:w-full flex animate-pulse items-center justify-start gap-3 rounded-lg border border-border px-4 py-2 dark:bg-card">
      <div className="h-10 w-10 rounded-sm bg-gray-300 dark:bg-gray-700"></div>
      <div className="vs:block hidden w-full flex-col gap-[2px]">
        <div className="h-4 w-3/4 rounded bg-gray-300 dark:bg-gray-700"></div>
        <div className="mt-1 h-3 w-1/2 rounded bg-gray-300 dark:bg-gray-700"></div>
      </div>
    </div>
  );
}
