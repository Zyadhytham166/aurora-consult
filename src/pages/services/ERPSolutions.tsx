import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ClipboardCheck, Network, Shield, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const levers = [
  {
    icon: ClipboardCheck,
    title: 'ERP Readiness Assessment & Process Benchmarking',
    description: 'Organizational maturity evaluation, technology landscape assessment, industry benchmarking, and gap identification.',
    color: 'text-primary',
  },
  {
    icon: Network,
    title: 'ERP Architecture Advisory',
    description: 'Future-proof architecture design, regulatory compliance balance, scalability and integration, digital transformation backbone.',
    color: 'text-accent',
  },
  {
    icon: Shield,
    title: 'ERP Governance & Implementation Oversight',
    description: 'Structured governance frameworks, decision-making mechanisms, independent program assurance, and risk mitigation.',
    color: 'text-accent-secondary',
  },
  {
    icon: Search,
    title: 'ERP Implementation Health Check',
    description: 'Diagnostic assessments, performance and quality evaluation, risk identification, and actionable recommendations.',
    color: 'text-primary',
  },
];

export default function ERPSolutions() {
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
              ERP Solutions <span className="text-primary">Adoption</span>
            </h1>
            <p className="text-2xl text-muted-foreground">
              Transforming ERP from transactional platforms to strategic business enablers
            </p>
          </div>
        </div>
      </section>

      {/* Four Value Levers */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Four Value <span className="text-primary">Levers</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Strategic approach to ERP excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {levers.map((lever, index) => {
              const Icon = lever.icon;
              return (
                <Card
                  key={lever.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 ${lever.color} group-hover:glow-green transition-all duration-300`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {lever.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {lever.description}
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
                Strategic <span className="text-primary">Benefits</span>
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <CheckCircle className="text-primary mr-3" size={24} />
                    Maximize ROI
                  </h3>
                  <p className="text-muted-foreground ml-9">
                    Transform your ERP investment from cost center to strategic value driver
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <CheckCircle className="text-primary mr-3" size={24} />
                    Reduce Risk
                  </h3>
                  <p className="text-muted-foreground ml-9">
                    Independent oversight and governance frameworks minimize implementation risks
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <CheckCircle className="text-primary mr-3" size={24} />
                    Enable Growth
                  </h3>
                  <p className="text-muted-foreground ml-9">
                    Future-proof architecture designed for scalability and digital transformation
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                    <CheckCircle className="text-primary mr-3" size={24} />
                    Ensure Compliance
                  </h3>
                  <p className="text-muted-foreground ml-9">
                    Regulatory compliance balanced with operational efficiency and innovation
                  </p>
                </div>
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
              Transform Your ERP Investment
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how we can help you maximize the strategic value of your ERP platform
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Get Expert Guidance
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
