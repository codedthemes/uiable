// shadcn
import { Button } from "@/components/ui/button"

// project-imports
import { WaylineAnimation } from "@/components/animation/wayline-animation"

// assets
import { ArrowRight } from "lucide-react"

export default function Cta47() {
  return (
    <section id="contact" className="bg-slate-800 text-white">
      <WaylineAnimation className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center md:py-14 lg:px-8 lg:py-20">
        <div>
          <p className="text-xs font-bold tracking-wider text-amber-400 uppercase">
            Let’s move forward
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your next shipment starts here.
          </h2>
        </div>

        <Button
          size="lg"
          className="group h-12 shrink-0 rounded-full bg-amber-400 px-7 text-[11px] font-bold tracking-wider text-slate-900 uppercase transition-all hover:bg-amber-500"
        >
          <span>Get a free quote</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </WaylineAnimation>
    </section>
  )
}
