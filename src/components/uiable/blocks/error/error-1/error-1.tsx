// shadcn
import { Button } from "@/components/ui/button"

// third-party
import { cn } from "cn"

// types
interface Error1Props {
  code?: string
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

//  ------------------------------ | ERROR 1 | ------------------------------  //

export default function Error1({
  code = "500",
  title = "Internal Server Error",
  description = "Server error 500. We are fixing the problem. Please try again at a later stage.",
  actionLabel = "Back to Home",
  actionHref,
  className,
}: Error1Props) {
  return (
    <section
      className={cn(
        "flex h-[400px] min-h-[100vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center",
        className
      )}
    >
      <h1 className="text-7xl tracking-tight text-primary sm:text-8xl md:text-8xl">
        {code}
      </h1>
      <div className="flex max-w-md flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
      <div>
        {actionHref ? (
          <Button nativeButton={false} render={<a href={actionHref} />}>
            {actionLabel}
          </Button>
        ) : (
          <Button>{actionLabel}</Button>
        )}
      </div>
    </section>
  )
}
