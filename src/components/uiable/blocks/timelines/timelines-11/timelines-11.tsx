"use client"

// third-party
import { motion, Variants } from "framer-motion"

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
}

//  ------------------------------ | TIMELINES 11 | ------------------------------  //

export default function Timelines11() {
  return (
    <section className="container mx-auto flex flex-col gap-12 border-y border-border bg-muted/40 px-4 py-16 md:gap-20 md:px-8 md:py-32">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
        <span className="inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-emerald-700 uppercase shadow-xs dark:border-emerald-500/30 dark:text-emerald-400">
          Our Story
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Milestones of Progress
        </h2>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative mx-auto flex max-w-3xl flex-col gap-10 md:gap-16"
      >
        <div className="absolute start-4 top-0 bottom-0 w-0.5 bg-emerald-200 max-md:hidden sm:left-1/2 dark:bg-emerald-900/40" />

        {[
          {
            year: "2023",
            title: "Housiq Founded",
            desc: "Started with a core team of three engineers aiming to rebuild payment reconciliation ledgers.",
          },
          {
            year: "2024",
            title: "APIs & Checkout Launch",
            desc: "Launched optimized checkout components supporting 50+ localized payment methods.",
          },
          {
            year: "2025",
            title: "Going Global",
            desc: "Expanded cross-border rails to support auto-conversions across 135+ major currencies.",
          },
          {
            year: "2026",
            title: "$500M+ Monthly Scale",
            desc: "Successfully scaled infrastructure to handle half a billion monthly secure transactions.",
          },
        ].map((mil, idx) => (
          <motion.div
            key={mil.year}
            variants={popIn}
            className="group relative flex flex-col items-start justify-between sm:flex-row sm:items-center"
          >
            <div className="absolute start-2.5 z-10 size-3.5 -translate-x-1.5 rounded-full border-4 border-background bg-emerald-600 shadow-xs transition-transform duration-300 group-hover:scale-150 max-md:hidden sm:left-1/2 dark:bg-emerald-400" />

            <div
              className={`w-full text-start sm:w-[45%] sm:ps-0 sm:text-end md:ps-8 ${idx % 2 !== 0 ? "pointer-events-none hidden sm:block sm:opacity-0" : ""}`}
            >
              <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-xs transition-all duration-300 group-hover:border-emerald-500/30 group-hover:shadow-md md:p-6 dark:group-hover:border-emerald-500/40 dark:group-hover:shadow-emerald-500/10">
                <span className="block text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {mil.year}
                </span>
                <h4 className="text-xl font-bold text-foreground transition-colors duration-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                  {mil.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {mil.desc}
                </p>
              </div>
            </div>

            <div
              className={`w-full text-start sm:w-[45%] sm:ps-0 md:ps-8 ${idx % 2 === 0 ? "pointer-events-none hidden sm:block sm:opacity-0" : ""}`}
            >
              <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-xs transition-all duration-300 group-hover:border-emerald-500/30 group-hover:shadow-md md:p-6 dark:group-hover:border-emerald-500/40 dark:group-hover:shadow-emerald-500/10">
                <span className="block text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {mil.year}
                </span>
                <h4 className="text-xl font-bold text-foreground transition-colors duration-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                  {mil.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {mil.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
