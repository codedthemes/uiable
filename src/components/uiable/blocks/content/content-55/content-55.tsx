"use client"

// third-party
import { motion, useReducedMotion } from "framer-motion"

// assets
import { ArrowUpRight } from "lucide-react"

interface CaseStudy {
  metric: string
  company: string
  title: string
  desc: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    metric: "90% Settle Squeeze",
    company: "GlobalTech",
    title: "How GlobalTech reduced settlement latency by 90%",
    desc: "By migrating custom batch transfers to Housiq payout rails, GlobalTech automated vendor distributions, routing clearance in real-time.",
  },
  {
    metric: "24-Hour Checkout Deploy",
    company: "MerchantCo",
    title: "Scaling checkouts to 12 countries in 24 hours",
    desc: "Using modular checkout component widgets, MerchantCo rolled out localized pricing grids with multi-gateway card authorizations.",
  },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
}

//  ------------------------------ | CONTENT 55 | ------------------------------  //

export default function Content55() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="container mx-auto flex flex-col gap-12 border-t border-border bg-muted/40 px-4 py-16 md:gap-20 md:px-8 md:py-32">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
        <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-xs font-bold tracking-widest text-primary uppercase shadow-sm">
          Success Stories
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          How We Make a Difference
        </h2>
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 md:gap-8"
      >
        {CASE_STUDIES.map((caseStudy) => (
          <motion.div
            key={caseStudy.company}
            variants={fadeInUp}
            whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.01 }}
            className="group relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 md:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex flex-col items-start gap-4">
              <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary shadow-sm">
                {caseStudy.metric}
              </span>
              <h3 className="text-2xl leading-snug font-bold text-card-foreground transition-colors group-hover:text-primary">
                {caseStudy.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {caseStudy.desc}
              </p>
            </div>

            <a
              href="#"
              className="group/link relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/60 px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:border-primary/30 hover:bg-primary/10"
            >
              Read Case Study
              <ArrowUpRight
                className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
