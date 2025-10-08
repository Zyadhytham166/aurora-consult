import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Building, Zap, Target, Database, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Building,
    title: 'Establish EA Office',
    description: 'Develop comprehensive operating models and governance structures for enterprise architecture.',
  },
  {
    icon: Database,
    title: 'Implement EA Framework',
    description: 'Government Enterprise Architecture Framework aligned with national standards and NORA.',
  },
  {
    icon: Target,
    title: 'Drive Organizational Performance',
    description: 'Maintain architecture layers and develop future scenarios for strategic planning.',
  },
  {
    icon: Zap,
    title: 'Top EA Repository Software',
    description: 'AI-powered engine with web portal access for comprehensive architecture management.',
  },
  {
    icon: Users,
    title: 'Outsource EA Expertise',
    description: 'Access experienced consultants with deep Saudi market knowledge.',
  },
  {
    icon: CheckCircle,
    title: 'Managed EA Services',
    description: 'Comprehensive managed services for ongoing architecture excellence.',
  },
];

const benefits = [
  'Streamlined business processes across the organization',
  'Eliminated redundancies and improved efficiency',
  'Enhanced organizational agility and responsiveness',
  'Support for NORA certification requirements',
  'Alignment with Saudi Vision 2030 objectives',
  'Reduced technology costs and improved ROI',
];

export default function EnterpriseArchitecture() {
  return (
    <main className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <Button asChild variant="ghost" className="mb-4">
          <Link to="/services">
            <ArrowLeft className="mr-2" size={20} />
            Back to Services
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Enterprise <span className="text-primary">Architecture</span>
            </h1>
            <p className="text-2xl text-muted-foreground">
              Empowering organizations by aligning technology with business objectives
            </p>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Key <span className="text-primary">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive enterprise architecture solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 text-primary group-hover:glow-emerald transition-all duration-300">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                Business <span className="text-primary">Benefits</span>
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-lg text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Transform Your Enterprise Architecture
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how we can align your technology with business objectives
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Start Your Journey
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
