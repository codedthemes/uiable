// shadcn
import { Button } from "@/components/ui/button"

// third-party
import { cn } from "cn"

// types
interface Error2Props {
  image?: string
  imageAlt?: string
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

//  ------------------------------ | ERROR 2 | ------------------------------  //

export default function Error2({
  image = "https://cdn.uiable.com/block/img-error-500.svg",
  imageAlt = "500 Internal Server Error Illustration",
  title = "Internal Server Error",
  description = "Server error 500. We are fixing the problem. Please try again at a later stage.",
  actionLabel = "Back to Home",
  actionHref,
  className,
}: Error2Props) {
  return (
    <section
      className={cn(
        "flex h-[700px] min-h-[100vh] flex-col items-center justify-center gap-6 px-4 py-16 text-center",
        className
      )}
    >
      <div className="mb-8">
        <img
          src={image}
          alt={imageAlt}
          className="h-auto max-w-full select-none"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h1>{title}</h1>
        <p className="text-muted-foreground">{description}</p>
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
