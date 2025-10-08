import { Link } from 'react-router-dom';
import { Network, Database, Settings, GitBranch, Cloud, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Network,
    title: 'Enterprise Architecture',
    description: 'Aligning technology with business objectives through comprehensive EA frameworks and governance.',
    href: '/services/enterprise-architecture',
    color: 'text-primary',
  },
  {
    icon: Database,
    title: 'Data Management & Governance',
    description: 'SDAIA and NDMO compliance while unlocking strategic value from your data assets.',
    href: '/services/data-management',
    color: 'text-accent',
  },
  {
    icon: Settings,
    title: 'ERP Solutions Adoption',
    description: 'Transforming ERP from transactional platforms to strategic business enablers.',
    href: '/services/erp-solutions',
    color: 'text-secondary',
  },
  {
    icon: GitBranch,
    title: 'Business Process Mining',
    description: 'Data-driven transparency and optimization through advanced process analytics.',
    href: '/services/business-process-mining',
    color: 'text-primary',
  },
  {
    icon: Cloud,
    title: 'Cloud Migration Assessment',
    description: 'End-to-end migration services on leading hyperscalers for secure, scalable transformation.',
    href: '/services/cloud-migration',
    color: 'text-accent',
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-card/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital transformation solutions tailored to your organization's unique needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link 
                key={service.title} 
                to={service.href}
                className="group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card className="glass-card h-full hover-lift group-hover:border-primary/50 transition-all duration-300">
                  <CardContent className="p-8">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 ${service.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={32} />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
