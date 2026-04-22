import { Phone, MessageCircle } from "lucide-react"

export function ContactSection() {
  return (
    <footer className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-primary-foreground/60 mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight mb-4">
            Consultation
          </h2>
          <p className="font-sans text-primary-foreground/70 max-w-md mx-auto">
            Ready to plan your future? Reach out for a personalized consultation.
          </p>
        </div>

        {/* Contact methods */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16 mb-12 md:mb-16">
          {/* Phone */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
              <Phone className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-left">
              <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 block mb-1 font-sans">
                Phone
              </span>
              <span className="font-sans text-lg text-primary-foreground">
                [Insert Number]
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-12 bg-primary-foreground/20" />

          {/* KakaoTalk */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
              <MessageCircle className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <div className="text-left">
              <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60 block mb-1 font-sans">
                KakaoTalk ID
              </span>
              <span className="font-sans text-lg text-primary-foreground">
                [Insert ID]
              </span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button className="inline-flex items-center justify-center px-8 py-4 bg-primary-foreground text-primary font-sans font-medium tracking-wide rounded-lg hover:bg-primary-foreground/90 transition-colors">
          Schedule Your Consultation
        </button>

        {/* Footer note */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-primary-foreground/10">
          <p className="font-sans text-sm text-primary-foreground/50">
            Hong Gil-dong · Retirement Planning Expert
          </p>
        </div>
      </div>
    </footer>
  )
}
