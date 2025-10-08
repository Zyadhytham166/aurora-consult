import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Shield, Target, FileCheck, Database, TrendingUp, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const pillars = [
  {
    icon: Target,
    title: 'Define Robust Data Strategy',
    description: 'Actionable, future-proof strategy aligned with national regulations, governance, and ownership emphasis.',
    color: 'text-primary',
  },
  {
    icon: Shield,
    title: 'Design & Activate DMO Capabilities',
    description: 'World-class operating models, foundational governance structures, policies, standards, and roles.',
    color: 'text-accent',
  },
  {
    icon: FileCheck,
    title: 'Ensure Compliance',
    description: 'NDMO data management standards, personal data protection, and compliance risk minimization.',
    color: 'text-accent-secondary',
  },
  {
    icon: Database,
    title: 'Deliver Comprehensive Data Solutions',
    description: 'End-to-end data platform, integration, quality, advanced analytics, and AI enablement.',
    color: 'text-primary',
  },
];

const achievements = [
  'Multiple DMO establishment programs in KSA and Qatar',
  'Enabled informed, data-driven decision-making',
  'SDAIA and NDMO compliance expertise',
  'Personal data protection frameworks',
  'Advanced analytics and AI integration',
  'Strategic data value unlocking',
];

export default function DataManagement() {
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
              Data Management & <span className="text-primary">Governance</span>
            </h1>
            <p className="text-2xl text-muted-foreground">
              Meeting SDAIA and NDMO compliance requirements while unlocking strategic data value
            </p>
          </div>
        </div>
      </section>

      {/* Four Service Pillars */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Four Service <span className="text-primary">Pillars</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive approach to data management excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 ${pillar.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12">
              <div className="flex items-center justify-center mb-8">
                <TrendingUp className="text-primary mr-3" size={40} />
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Proven Track <span className="text-primary">Record</span>
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <span className="text-lg text-muted-foreground">{achievement}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10 text-center">
                <p className="text-xl text-muted-foreground">
                  <span className="text-primary font-semibold">Multiple DMO establishment programs</span> successfully 
                  delivered across KSA and Qatar, enabling organizations to make informed, data-driven decisions
                </p>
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
              Unlock Your Data's Strategic Value
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how we can help you achieve SDAIA and NDMO compliance while maximizing data value
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Start Your Data Journey
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
