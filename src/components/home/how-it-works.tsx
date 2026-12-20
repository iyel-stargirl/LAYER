const steps = [
  {
    index: "01",
    title: "Discover a product",
    description:
      "Browse a small, curated catalog of physical technologies and choose what you want to understand.",
  },
  {
    index: "02",
    title: "Enter the workshop",
    description:
      "Open a dedicated Layer workspace. Products without a verified 3D model are clearly identified.",
  },
  {
    index: "03",
    title: "Explore how it works",
    description:
      "Where a verified model is available, inspect its documented components and engineering choices.",
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-border bg-secondary/60"
    >
      <div className="layer-container grid gap-10 py-section lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="max-w-md">
          <p className="layer-technical-label">A simple way in</p>
          <h2 className="mt-3 text-section text-foreground">
            From first glance to deeper understanding.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Layer turns product curiosity into a clear, visual journey—one
            useful detail at a time.
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {steps.map((step) => (
            <li
              key={step.index}
              className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr] sm:gap-5 sm:py-7"
            >
              <span className="layer-technical-label pt-1">{step.index}</span>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-lg text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
