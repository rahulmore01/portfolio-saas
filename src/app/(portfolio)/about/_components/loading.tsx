export function ProfileSectionSkeleton() {
  return (
    <div className="mx-auto flex w-full animate-pulse flex-col justify-items-center gap-4 overflow-hidden rounded-xl border border-border p-4 sm:flex-row md:gap-8 md:p-6">
      <div className="h-[230px] w-full max-w-[230px] rounded-xl bg-muted-foreground"></div>
      <div className="flex w-full flex-col items-start justify-center space-y-3 rounded-md text-start sm:max-w-[400px] md:max-w-full">
        <div className="flex w-full flex-col items-start justify-center md:flex-row md:items-center md:justify-between">
          <div className="mb-2 h-6 w-48 rounded bg-muted-foreground"></div>
          <div className="flex gap-2">
            <div className="h-4 w-16 rounded bg-muted-foreground"></div>
            <div className="h-4 w-16 rounded bg-muted-foreground"></div>
          </div>
        </div>

        <div className="h-4 w-full rounded bg-muted-foreground"></div>
        <div className="h-4 w-5/6 rounded bg-muted-foreground"></div>
        <div className="flex gap-4 pt-2">
          <div className="h-8 w-24 rounded bg-muted-foreground"></div>
          <div className="h-8 w-24 rounded bg-muted-foreground"></div>
        </div>
      </div>
    </div>
  );
}

export function ProfessionalCareerSectionSkeleton() {
  const skeletonItems = Array.from({ length: 3 });

  return (
    <section className="w-full">
      <div className="flex flex-col gap-8">
        {skeletonItems.map((_, index) => (
          <div
            key={index}
            className={`flex w-full max-w-[800px] animate-pulse flex-col gap-2 rounded-lg border border-border p-4 ${
              index % 2 === 0 ? "self-start" : "self-end"
            }`}
          >
            <div className="flex flex-col items-start justify-between vs:flex-row vs:items-center">
              <div className="h-6 w-32 rounded bg-muted-foreground" />
              <div className="mt-2 h-4 w-24 rounded bg-muted-foreground" />
            </div>
            <div className="flex flex-col items-start justify-between vs:flex-row vs:items-center">
              <div className="h-4 w-40 rounded bg-muted-foreground" />
              <div className="mt-2 h-4 w-20 rounded bg-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
