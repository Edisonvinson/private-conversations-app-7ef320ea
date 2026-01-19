import { Button } from "@/components/ui/button";
import { WhatsAppLogo } from "@/components/icons/WhatsAppLogo";
import { LockIcon } from "@/components/icons/LockIcon";
import { PhoneMockup } from "@/components/PhoneMockup";
import { TrustBadge } from "@/components/TrustBadge";
import { Shield, Zap, Smartphone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="container relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 py-16 lg:py-24">
            {/* Content */}
            <div className="flex-1 text-center lg:text-left max-w-xl">
              {/* Logo */}
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-8 animate-fade-up">
                <WhatsAppLogo className="w-12 h-12" />
                <span className="text-2xl font-semibold text-foreground">WhatsApp</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-up-delay-1">
                Where private conversations{" "}
                <span className="text-gradient">stay private.</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 animate-fade-up-delay-2">
                Fast, reliable messaging across devices with end-to-end encryption 
                built into every chat and call.
              </p>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-up-delay-3">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Get WhatsApp
                </Button>
              </div>

              {/* Trust indicator */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mt-8 text-muted-foreground animate-fade-up-delay-3">
                <LockIcon className="w-4 h-4" />
                <span className="text-sm">End-to-end encrypted by default</span>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Built for privacy. Made for connection.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every message, photo, and call is protected so you can share freely with the people who matter most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <TrustBadge
              icon={<Shield className="w-6 h-6" />}
              title="Private by design"
              description="End-to-end encryption means only you and the person you're talking to can read or listen."
            />
            <TrustBadge
              icon={<Zap className="w-6 h-6" />}
              title="Fast & reliable"
              description="Messages delivered instantly, even on slow connections. Works when you need it most."
            />
            <TrustBadge
              icon={<Smartphone className="w-6 h-6" />}
              title="All your devices"
              description="Sync seamlessly across your phone, tablet, and computer. Your conversations follow you."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <WhatsAppLogo className="w-8 h-8" />
              <span className="font-medium text-foreground">WhatsApp</span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Features</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Help Center</a>
              <a href="#" className="hover:text-foreground transition-colors">Download</a>
            </div>
            
            <p className="text-sm text-muted-foreground">
              © 2024 WhatsApp
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
