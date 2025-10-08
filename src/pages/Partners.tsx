import { Award, Users, Globe, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const partners = [
  {
    category: 'Frameworks',
    icon: Award,
    partners: [
      { name: 'TOGAF', description: 'Enterprise Architecture Framework' },
      { name: 'APQC', description: 'Process & Performance Management' },
      { name: 'PMI', description: 'Project Management Institute' },
    ],
  },
  {
    category: 'Technology',
    icon: Zap,
    partners: [
      { name: 'Oracle', description: 'Cloud Infrastructure & ERP Solutions' },
      { name: 'Google Cloud', description: 'Cloud Platform & AI Services' },
      { name: 'Microsoft', description: 'Cloud & Enterprise Solutions' },
    ],
  },
];

const benefits = [
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'Leverage internationally recognized frameworks and best practices',
  },
  {
    icon: Users,
    title: 'Expert Network',
    description: 'Access to certified professionals and thought leaders worldwide',
  },
  {
    icon: Award,
    title: 'Proven Methodologies',
    description: 'Battle-tested approaches validated across industries',
  },
  {
    icon: Zap,
    title: 'Innovation Access',
    description: 'Early access to cutting-edge technologies and innovations',
  },
];

export default function Partners() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Partners</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic collaborations with global leaders in technology and methodology frameworks
            </p>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto space-y-16">
          {partners.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div key={category.category} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="flex items-center mb-8">
                  <Icon className="text-primary mr-3" size={32} />
                  <h2 className="text-3xl font-bold text-foreground">{category.category} Partners</h2>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {category.partners.map((partner, index) => (
                    <Card key={partner.name} className="glass-card hover-lift group">
                      <CardContent className="p-8 text-center">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-card flex items-center justify-center text-4xl font-bold text-primary group-hover:glow-emerald transition-all duration-300">
                          {partner.name.charAt(0)}
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {partner.name}
                        </h3>
                        <p className="text-muted-foreground">
                          {partner.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Partnership <span className="text-primary">Benefits</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Value delivered through our strategic alliances
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={benefit.title}
                  className="glass-card hover-lift group text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card mb-6 text-primary group-hover:glow-emerald transition-all duration-300">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Statement */}
      <section className="section-padding bg-card/20">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Strategic Collaboration
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Our partnerships enable us to deliver world-class solutions using proven methodologies 
                and cutting-edge technologies. We bring the best of global expertise to serve organizations 
                across the GCC, with no additional costs to our clients.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
