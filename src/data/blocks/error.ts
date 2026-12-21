// types
import { CategoryInfo } from "./types"

export const errorInfo: CategoryInfo = {
  title: "Error",
  description: [
    "Shadcn Error blocks turn a dead end or server failure into a helpful, on-brand page for 404, 500, and other error states.",
    "They combine clear status messaging, an optional illustration or status code, and quick links back to safety.",
    "Our Error blocks are responsive, accessible, and easily customizable via props and Tailwind CSS.",
  ],
  whatIsHeading: "What is a Shadcn Error Block?",
  whatIsDescription: [
    "An error block is a full-page section shown when a route isn't found or a server error occurs — replacing generic framework error screens with something on-brand.",
    "Each block supports configurable code, title, description, illustration, and primary action props so one layout covers 404, 500, and custom error pages.",
  ],
  whyUseHeading: "Why Use Shadcn Error Blocks?",
  whyUseDescription: [
    "Lower Bounce Rate. A helpful error page keeps visitors on your site instead of hitting back immediately.",
    "On-Brand Experience. Replaces generic browser or framework error pages with your own design language.",
    "Zero Setup Hassle. Pre-built with Tailwind CSS and Shadcn UI primitives, ready to drop into any Next.js application.",
  ],
  featuresHeading: "Key Features of Error Blocks",
  features: [
    "Configurable Props. Customize status code, illustration, heading, description, and action link.",
    "Primary Action Button. A clear call-to-action back to the homepage or a key section.",
    "Illustration & Code Slots. Clean layouts for both typographic status codes and SVG illustrations.",
    "Full Dark Mode. Automatic adaptation across light and dark theme modes.",
  ],
  integrationHeading: "Works Well With Other Sections",
  integrationDescription: [
    "Drop an <b>Error Block</b> straight into your framework's <code>not-found</code> or <code>error</code> page.",
    "Pair with your site's <b>Navbar</b> and <b>Footer</b> so the error page still feels part of the same site.",
  ],
  faqs: [
    {
      question: "How do I use this for both Next.js 404 and 500 pages?",
      answer:
        "Pass your desired code, title, and description (or illustration) props into the block inside your app's not-found.tsx or error.tsx file.",
    },
    {
      question: "Can I link the button directly to my homepage?",
      answer:
        'Yes. Pass actionHref="/" (and optionally actionLabel) to render the button as an anchor link.',
    },
  ],
}
