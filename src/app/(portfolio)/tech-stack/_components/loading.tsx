"use client";
export function TechStackPageSkeleton() {
  return (
    <section className="flex w-full flex-col">
      <div className="mb-6">
        <div className="mb-4 h-6 w-48 animate-pulse rounded bg-muted-foreground"></div>
        <div className="h-4 w-full max-w-[600px] animate-pulse rounded bg-muted-foreground"></div>
      </div>

      <div className="flex flex-col">
        {["favourite", "frontend", "backend", "auth", "other"].map((tag) => (
          <div key={tag} className="mb-6">
            <div className="mb-4 h-6 w-32 animate-pulse rounded bg-muted-foreground"></div>
            <div className="grid w-full grid-cols-4 gap-4 gap-x-4 vs:grid-cols-2 sm:gap-x-12 md:grid-cols-3 lg:grid-cols-4">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="h-14 w-full animate-pulse rounded bg-muted-foreground"
                ></div>
              ))}
            </div>
            <div className="my-4 h-[1px] w-full bg-muted-foreground"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
