import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroBackground from '@/assets/hero-background.jpg';

export default function Hero() {
  const locations = ['Riyadh', 'Madinah', 'Cairo', 'Doha'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Aurora Effect Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] animate-aurora" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32 text-center">
        {/* Location Badge */}
        <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-8 animate-fade-in">
          <MapPin size={16} className="text-primary" />
          <span className="text-sm text-foreground/80">
            {locations.map((loc, i) => (
              <span key={loc}>
                {loc}
                {i < locations.length - 1 && ' | '}
              </span>
            ))}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in-up leading-tight">
          Unlocking Business Potential <br />
          Through{' '}
          <span className="text-primary glow-emerald">Digital Transformation</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Regional IT advisory services empowering governments and businesses across the GCC to excel in the digital age
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8 py-6 text-lg group">
            <Link to="/services">
              Explore Our Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg">
            <Link to="/contact">
              Contact Us
            </Link>
          </Button>
        </div>

        {/* Vision Statement */}
        <div className="mt-20 glass-card max-w-3xl mx-auto p-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Aligned with <span className="text-primary font-semibold">Saudi Vision 2030</span>, 
            we drive digital transformation and build a knowledge-based society across the region
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-glow-pulse" />
        </div>
      </div>
    </section>
  );
}
