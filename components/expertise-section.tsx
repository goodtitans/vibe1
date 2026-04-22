import { Award, Briefcase, TrendingUp } from "lucide-react"

const milestones = [
  {
    icon: Award,
    title: "30 Years in Retirement Planning",
    description: "Three decades of dedicated service helping clients secure their financial futures and achieve their retirement goals.",
  },
  {
    icon: Briefcase,
    title: "Senior Financial Advisor",
    description: "Trusted advisor to hundreds of clients, providing personalized strategies tailored to individual needs and circumstances.",
  },
  {
    icon: TrendingUp,
    title: "Wealth Management Specialist",
    description: "Expert in comprehensive wealth management, portfolio optimization, and long-term financial security planning.",
  },
]

export function ExpertiseSection() {
  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
            Experience & Credentials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-primary tracking-tight text-balance">
            30 Years of Expertise & Integrity
          </h2>
        </div>

        {/* Milestone cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {milestones.map((milestone, index) => (
            <article
              key={index}
              className="group bg-card border border-border/50 rounded-lg p-8 transition-all duration-300 hover:shadow-lg hover:border-border"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <milestone.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-medium text-primary mb-3">
                {milestone.title}
              </h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-sm">
                {milestone.description}
              </p>
            </article>
          ))}
        </div>

        {/* Core value callout */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/5 rounded-lg transform rotate-1" />
          <div className="relative bg-card border border-primary/20 rounded-lg p-10 md:p-14 text-center">
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="h-px w-16 bg-primary/30" />
              <span className="text-xs font-sans uppercase tracking-[0.4em] text-muted-foreground">
                Core Value
              </span>
              <div className="h-px w-16 bg-primary/30" />
            </div>
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-primary tracking-tight mb-4">
              HONESTY
            </h3>
            <p className="font-sans text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Building lasting relationships through transparency, trust, and unwavering commitment to your best interests.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
