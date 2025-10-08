import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, TrendingUp, Shield, Repeat, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const capabilities = [
  {
    icon: TrendingUp,
    title: 'Optimize Operations',
    points: [
      'Deep, data-driven visibility into processes',
      'Bottleneck and redundancy identification',
      'Real-time process insights and analytics',
      'Cost reduction and improved time-to-value',
    ],
    color: 'text-primary',
  },
  {
    icon: Shield,
    title: 'Enhance Compliance',
    points: [
      'End-to-end process execution visibility',
      'Early deviation identification and alerts',
      'Regulatory framework adherence tracking',
      'Proactive risk reduction measures',
    ],
    color: 'text-accent',
  },
  {
    icon: Repeat,
    title: 'Drive Continuous Improvement',
    points: [
      'Continuous monitoring and analytics',
      'Culture of agility and innovation',
      'Dynamic process adaptation capabilities',
      'Sustained competitive advantage',
    ],
    color: 'text-accent-secondary',
  },
];

export default function BusinessProcessMining() {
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
              Business Process <span className="text-primary">Mining</span>
            </h1>
            <p className="text-2xl text-muted-foreground">
              Strategic lever for transformation through fact-based transparency
            </p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section-padding bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Core <span className="text-primary">Capabilities</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive process mining solutions for operational excellence
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <Card
                  key={capability.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 ${capability.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={32} />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-6 group-hover:text-primary transition-colors">
                      {capability.title}
                    </h3>
                    <ul className="space-y-4">
                      {capability.points.map((point, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="text-primary mt-0.5 flex-shrink-0" size={18} />
                          <span className="text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration with EA */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12">
              <div className="flex items-start space-x-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center text-primary flex-shrink-0">
                  <Eye size={32} />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    Integrated with <span className="text-primary">Enterprise Architecture</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Business Process Mining is a core pillar of our Enterprise Architecture solutions, 
                    providing the visibility and insights needed to align business processes with strategic objectives.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-background/30 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Strategic Alignment</h4>
                  <p className="text-muted-foreground">
                    Connect process insights directly to enterprise architecture frameworks for holistic transformation
                  </p>
                </div>
                <div className="p-6 bg-background/30 rounded-lg">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Data-Driven Decisions</h4>
                  <p className="text-muted-foreground">
                    Leverage real-time process data to inform architectural decisions and optimization strategies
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
              Unlock Process Excellence
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Discover how business process mining can transform your operations with fact-based insights
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-background font-semibold px-8">
              <Link to="/contact">
                Explore Process Mining
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
