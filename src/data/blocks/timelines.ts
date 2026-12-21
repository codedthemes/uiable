// types
import { CategoryInfo } from "./types"

export const timelinesInfo: CategoryInfo = {
  title: "Timelines",
  description: [
    "Shadcn Timelines blocks present milestones, company history, product roadmaps, and chronological events in a structured layout.",
    "They pair clear date/year markers with concise milestone cards that guide readers step by step.",
    "Our Timelines blocks are responsive, accessible, and built with Tailwind CSS and Framer Motion.",
  ],
  whatIsHeading: "What is a Shadcn Timelines Block?",
  whatIsDescription: [
    "A timelines block arranges sequential events along a vertical or horizontal axis.",
    "It helps visitors quickly scan progress, company milestones, or project phases.",
  ],
  whyUseHeading: "Why Use Shadcn Timelines Blocks?",
  whyUseDescription: [
    "Clear Chronology. Visual connectors make sequences effortless to follow.",
    "Responsive Stacking. Alternates cleanly on desktop and stacks neatly on mobile.",
    "Easy to Customize. Update milestones from a simple data array.",
  ],
  featuresHeading: "Key Features of Timelines Blocks",
  features: [
    "Alternating Milestone Cards. Balanced left/right layout on wider screens.",
    "Scroll-Triggered Animations. Smooth entrance effects as milestones enter view.",
    "Full Dark Mode. Semantic color tokens adapt automatically.",
  ],
  integrationHeading: "Works Well With Other Sections",
  integrationDescription: [
    "Combine a <b>Timelines Block</b> with <b>Content</b>, <b>Process</b>, and <b>Team</b> sections on About or Roadmap pages.",
  ],
  faqs: [
    {
      question: "How do I add or remove timeline milestones?",
      answer:
        "Edit the milestones array inside the component—the alternating layout adjusts automatically.",
    },
  ],
}
