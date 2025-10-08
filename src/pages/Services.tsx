import { Link } from 'react-router-dom';
import { Network, Database, Settings, GitBranch, Cloud, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Network,
    title: 'Enterprise Architecture',
    description: 'Empowering organizations by aligning technology with business objectives through comprehensive EA frameworks.',
    href: '/services/enterprise-architecture',
    color: 'text-primary',
    highlights: [
      'Establish EA Office & Operating Model',
      'Implement Government EA Framework',
      'Drive Organizational Performance',
      'Top EA Repository Software',
    ],
  },
  {
    icon: Database,
    title: 'Data Management & Governance',
    description: 'Meeting SDAIA and NDMO compliance requirements while unlocking strategic data value for your organization.',
    href: '/services/data-management',
    color: 'text-accent',
    highlights: [
      'Define Robust Data Strategy',
      'Design & Activate DMO Capabilities',
      'Ensure NDMO Compliance',
      'Comprehensive Data Solutions',
    ],
  },
  {
    icon: Settings,
    title: 'ERP Solutions Adoption',
    description: 'Transforming ERP from transactional platforms to strategic enablers that drive business value.',
    href: '/services/erp-solutions',
    color: 'text-secondary',
    highlights: [
      'ERP Readiness Assessment',
      'ERP Architecture Advisory',
      'ERP Governance & Oversight',
      'Implementation Health Check',
    ],
  },
  {
    icon: GitBranch,
    title: 'Business Process Mining',
    description: 'Strategic lever for transformation through fact-based transparency and data-driven process optimization.',
    href: '/services/business-process-mining',
    color: 'text-primary',
    highlights: [
      'Optimize Operations',
      'Enhance Compliance',
      'Drive Continuous Improvement',
      'Real-time Process Insights',
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud Migration Assessment',
    description: 'End-to-end migration services on leading hyperscalers for secure, scalable digital transformation.',
    href: '/services/cloud-migration',
    color: 'text-accent',
    highlights: [
      'Legacy System Assessment',
      'Cloud Readiness Planning',
      'Seamless Migration Execution',
      'Oracle & GCP Expertise',
    ],
  },
];

export default function Services() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive digital transformation solutions designed to drive measurable business outcomes
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto space-y-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <Card
                key={service.title}
                className={`glass-card overflow-hidden animate-fade-in ${isEven ? '' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
                    {/* Content */}
                    <div className="space-y-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card ${service.color}`}>
                        <Icon size={32} />
                      </div>

                      <h2 className="text-3xl font-bold text-foreground">
                        {service.title}
                      </h2>

                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>

                      <Button asChild className="bg-primary hover:bg-primary/90 text-background font-semibold group">
                        <Link to={service.href}>
                          Learn More
                          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                      </Button>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-4 lg:pl-8 lg:border-l border-white/10">
                      <h3 className="text-xl font-semibold text-foreground mb-6">
                        Key Capabilities
                      </h3>
                      {service.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start space-x-3">
                          <CheckCircle size={20} className="text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Transform Your Organization?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how our expertise can drive your digital transformation journey
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
