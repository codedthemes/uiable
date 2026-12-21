// project-imports
import { WaylineAnimation } from "@/components/animation/wayline-animation"

const STEPS = [
  "Plan your route",
  "Book and collect",
  "Track every milestone",
  "Deliver with proof",
]

export default function Process35() {
  return (
    <section className="bg-slate-100 py-8 transition-colors md:py-14 lg:py-20 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <WaylineAnimation className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-bold tracking-wider text-yellow-700 uppercase dark:text-amber-400">
              <span className="h-0.5 w-7 bg-current" />
              <span>How it moves</span>
            </div>
            <h2 className="font-display mt-4 text-3xl leading-[1.08] font-medium tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Four steps.
              <br />
              Full visibility.
            </h2>
          </WaylineAnimation>

          <div className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-7 dark:divide-slate-800 dark:border-slate-800">
            {STEPS.map((step, index) => (
              <WaylineAnimation
                key={step}
                delay={index * 75}
                className="flex items-center gap-6 py-5"
              >
                <span className="w-8 shrink-0 text-xs font-bold tracking-wider text-yellow-700 dark:text-amber-400">
                  0{index + 1}
                </span>
                <p className="text-base font-medium text-slate-900 dark:text-white">
                  {step}
                </p>
              </WaylineAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
