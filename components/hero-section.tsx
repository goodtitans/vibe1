export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-muted/50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-muted-foreground/5 rounded-full blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Small decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-primary/30" />
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-muted-foreground">
            Retirement Planning Expert
          </span>
          <div className="h-px w-12 bg-primary/30" />
        </div>
        
        {/* Main heading */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-primary mb-6 text-balance">
          Hong Gil-dong
        </h1>
        
        {/* Subheading */}
        <p className="font-sans text-lg md:text-xl lg:text-2xl text-muted-foreground font-light tracking-wide">
          Your Partner for a Second Life
        </p>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-sans">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  )
}
