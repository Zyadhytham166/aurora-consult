import { Building2, Landmark, Factory, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const sectors = [
  {
    icon: Landmark,
    title: 'Government Entities',
    description: 'Ministries and public institutions',
    projects: '50+',
    color: 'text-primary',
  },
  {
    icon: Building2,
    title: 'Large Enterprises',
    description: 'Telecommunications, Healthcare, Energy',
    projects: '30+',
    color: 'text-accent',
  },
  {
    icon: Factory,
    title: 'Private Sector',
    description: 'Medium to large businesses',
    projects: '40+',
    color: 'text-primary',
  },
  {
    icon: Users,
    title: 'Consultancy Partners',
    description: 'Strategic collaborations',
    projects: '20+',
    color: 'text-accent',
  },
];

export default function Customers() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Customers</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Impressive track record of national strategic projects and digital transformation initiatives across the GCC
            </p>
          </div>
        </div>
      </section>

      {/* Sectors Served */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sectors We <span className="text-primary">Serve</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Diverse portfolio spanning government and enterprise sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <Card
                  key={sector.title}
                  className="glass-card hover-lift group text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card mb-6 ${sector.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={40} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {sector.projects}
                    </h3>
                    
                    <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {sector.title}
                    </h4>
                    
                    <p className="text-muted-foreground">
                      {sector.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Statement */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Trusted by Leading Organizations
                </h2>
              </div>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Our impressive track record spans <span className="text-primary font-semibold">national strategic projects</span> and 
                  transformative digital initiatives across the GCC region.
                </p>
                
                <p>
                  From government ministries modernizing their operations to large enterprises 
                  embarking on digital transformation journeys, we've been the trusted partner 
                  delivering excellence at every step.
                </p>
                
                <p>
                  Our industry-leading practices and innovative approaches have consistently 
                  supported customer success across diverse sectors, earning us recognition 
                  as a premier digital transformation partner in the region.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">140+</div>
                    <div className="text-muted-foreground">Total Projects</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">8+</div>
                    <div className="text-muted-foreground">Industry Sectors</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">4</div>
                    <div className="text-muted-foreground">Countries</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Regional Presence */}
      <section className="section-padding bg-card/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
            Regional <span className="text-primary">Presence</span>
          </h2>
          
          <div className="glass-card p-8">
            <p className="text-xl text-muted-foreground mb-8">
              Operating across the GCC region with offices in:
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Riyadh 🇸🇦', 'Madinah 🇸🇦', 'Cairo 🇪🇬', 'Doha 🇶🇦'].map((location) => (
                <div key={location} className="px-6 py-3 bg-background/30 rounded-full text-lg font-medium text-foreground">
                  {location}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
