import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Cloud, FileSearch, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: FileSearch,
    title: 'Document Goals & Objectives',
    description: 'Define clear migration goals, objectives, KPIs, roles, responsibilities, and comprehensive workshop plans.',
  },
  {
    icon: Cloud,
    title: 'Define Deployment Models',
    description: 'Determine optimal deployment models including private, hybrid, and public cloud configurations.',
  },
  {
    icon: Zap,
    title: 'Identify Suitable Cloud Model',
    description: 'Match your workloads to the most appropriate cloud services and architecture patterns.',
  },
];

const process = [
  {
    icon: FileSearch,
    title: 'Legacy System Assessment',
    description: 'Comprehensive evaluation of existing infrastructure, applications, and dependencies',
    color: 'text-primary',
  },
  {
    icon: CheckCircle,
    title: 'Cloud Readiness Planning',
    description: 'Strategic roadmap development with risk assessment and mitigation strategies',
    color: 'text-accent',
  },
  {
    icon: Cloud,
    title: 'Seamless Migration Execution',
    description: 'Phased migration approach with minimal disruption to business operations',
    color: 'text-accent-secondary',
  },
  {
    icon: TrendingUp,
    title: 'Workload Optimization',
    description: 'Post-migration optimization for performance, cost, and security excellence',
    color: 'text-primary',
  },
];

const hyperscalers = [
  {
    name: 'Oracle Cloud',
    features: ['Enterprise applications', 'Database migration', 'Autonomous services'],
  },
  {
    name: 'Google Cloud Platform',
    features: ['AI & ML capabilities', 'Data analytics', 'Kubernetes expertise'],
  },
];

export default function CloudMigration() {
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Cloud Migration <span className="text-primary">Assessment</span>
            </h1>
            <p className="text-2xl text-muted-foreground">
              End-to-end migration services on leading hyperscalers for secure, scalable transformation
            </p>
          </div>
        </div>
      </section>

      {/* Services Include */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Services <span className="text-primary">Include</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 text-primary group-hover:glow-green transition-all duration-300">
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

      {/* Migration Process */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Migration <span className="text-primary">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Structured approach to cloud transformation success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card
                  key={step.title}
                  className="glass-card hover-lift group text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-card mb-4 text-muted-foreground text-xl font-bold">
                      {index + 1}
                    </div>
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card mb-6 ${step.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hyperscalers */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Leading <span className="text-primary">Hyperscalers</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Expert services on Oracle Cloud and Google Cloud Platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {hyperscalers.map((provider, index) => (
              <Card
                key={provider.name}
                className="glass-card hover-lift group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Cloud className="text-primary mr-3 group-hover:glow-emerald transition-all duration-300" size={40} />
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {provider.name}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {provider.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="text-primary flex-shrink-0" size={18} />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Begin Your Cloud Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's assess your cloud readiness and plan your migration to leading hyperscalers
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Schedule Assessment
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
