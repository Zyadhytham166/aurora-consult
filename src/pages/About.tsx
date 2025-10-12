import { Award, Globe, Users, Target, Shield, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import riyadhImage from '@/assets/riyadh-skyline.jpg';

const expertise = [
  { icon: Target, title: 'Digital Transformation', color: 'text-primary' },
  { icon: Shield, title: 'Data Management & Governance', color: 'text-accent' },
  { icon: Lightbulb, title: 'Artificial Intelligence', color: 'text-primary' },
  { icon: Globe, title: 'Enterprise Architecture', color: 'text-accent' },
  { icon: Award, title: 'IT Governance', color: 'text-primary' },
];

const values = [
  {
    icon: Users,
    title: 'Customer-Centric',
    description: 'Partnership approach focused on your success',
  },
  {
    icon: Target,
    title: 'Business Value First',
    description: 'Outcome-driven solutions with measurable ROI',
  },
  {
    icon: Award,
    title: 'Tailored Expertise',
    description: 'Industry-specific solutions for your unique needs',
  },
];

export default function About() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              About <span className="text-primary">DTC</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Regional digital transformation experts driving innovation across the GCC
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Image */}
            <div className="animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden">
                <img 
                  src={riyadhImage} 
                  alt="DTConsult in Riyadh - Saudi Vision 2030" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-bold text-foreground">
                Empowering Organizations Since Early 2000s
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                DTC is a regional joint venture established by digital transformation experts with a vision driven by <span className="text-primary font-semibold">Saudi Vision 2030</span>.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                With regional presence across KSA and the GCC, combined with global experience spanning the US, Canada, and Europe, we bring world-class expertise to your doorstep.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our certified consultants have contributed to EA methodologies globally and have been serving the Kingdom since the early days of the Yesser Program, bringing decades of proven expertise to every engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive capabilities across digital transformation domains
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.title}
                  className="glass-card hover-lift text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card mb-4 ${item.color}`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Core <span className="text-primary">Values</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={value.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-card mb-6 text-primary group-hover:glow-emerald transition-all duration-300">
                      <Icon size={40} />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Sectors */}
      <section className="section-padding bg-card/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Sectors We <span className="text-primary">Serve</span>
          </h2>
          
          <div className="glass-card p-8 mb-8">
            <ul className="grid md:grid-cols-2 gap-6 text-left">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Government Entities</h3>
                  <p className="text-muted-foreground">Ministries and public institutions</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Large Enterprises</h3>
                  <p className="text-muted-foreground">Telecoms, healthcare, energy sectors</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Private Sector</h3>
                  <p className="text-muted-foreground">Medium to large businesses</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Consultancy Partners</h3>
                  <p className="text-muted-foreground">Strategic collaborations</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
