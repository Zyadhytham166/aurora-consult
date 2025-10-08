import { CheckCircle, Target, Users, TrendingUp, BookOpen, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import businessModel from '@/assets/business-model.png';

const methodologies = [
  {
    icon: Target,
    title: 'Qiyas',
    description: 'Digital transformation maturity enhancement, compliance measurement across technology, processes, and culture.',
    color: 'text-primary',
  },
  {
    icon: CheckCircle,
    title: 'National Enterprise Architecture (NEA)',
    description: 'Government-wide EA methodology for organizational readiness and e-services integration.',
    color: 'text-accent',
  },
  {
    icon: TrendingUp,
    title: 'National Overall Reference Architecture (NORA)',
    description: 'EA building and enablement activities for digital transformation alignment and certification readiness.',
    color: 'text-primary',
  },
  {
    icon: BookOpen,
    title: 'Project Management Method (PMI PMBOK)',
    description: 'Proven project management methodology for EA program and initiative governance.',
    color: 'text-accent',
  },
  {
    icon: Users,
    title: 'Change Management (ADKAR)',
    description: 'Individual and organizational change: Awareness, Desire, Knowledge, Ability, Reinforcement.',
    color: 'text-primary',
  },
  {
    icon: MessageSquare,
    title: 'Communications & Knowledge Transfer',
    description: 'Stakeholder analysis, tailored messaging, positive engagement, and training emphasis.',
    color: 'text-accent',
  },
];

export default function Approach() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Approach</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built on proven methodologies and internationally recognized frameworks
            </p>
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="section-padding bg-card/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              DTC <span className="text-primary">Business Model</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive service offerings across consulting and AI innovation
            </p>
          </div>

          <Card className="glass-card overflow-hidden animate-fade-in">
            <CardContent className="p-8 md:p-12">
              <img 
                src={businessModel} 
                alt="DTC Business Model" 
                className="w-full h-auto rounded-lg"
              />
              
              <div className="mt-8 grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground flex items-center">
                    <span className="w-3 h-3 bg-primary rounded-full mr-3" />
                    DTConsult®
                  </h3>
                  <ul className="space-y-3 text-muted-foreground ml-6">
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-primary mr-2 mt-1 flex-shrink-0" />
                      Management Consulting Services
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-primary mr-2 mt-1 flex-shrink-0" />
                      Business Apps (SaaS) Adoption
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground flex items-center">
                    <span className="w-3 h-3 bg-accent rounded-full mr-3" />
                    GENNIX AI Laps®
                  </h3>
                  <ul className="space-y-3 text-muted-foreground ml-6">
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-accent mr-2 mt-1 flex-shrink-0" />
                      Design & Develop AI Apps
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-accent mr-2 mt-1 flex-shrink-0" />
                      UX & UI Design
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-accent mr-2 mt-1 flex-shrink-0" />
                      Digital Marketing Services
                    </li>
                    <li className="flex items-start">
                      <CheckCircle size={16} className="text-accent mr-2 mt-1 flex-shrink-0" />
                      VR & AR Technology
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 p-6 bg-background/30 rounded-lg">
                <h4 className="text-lg font-semibold text-foreground mb-2">Foundation</h4>
                <p className="text-muted-foreground">
                  AI / RPA Technology • Platforms (IaaS, PaaS)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Methodologies */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Six Key <span className="text-primary">Methodologies</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Internationally recognized frameworks driving transformation success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologies.map((methodology, index) => {
              const Icon = methodology.icon;
              return (
                <Card
                  key={methodology.title}
                  className="glass-card hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 ${methodology.color} group-hover:glow-emerald transition-all duration-300`}>
                      <Icon size={32} />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {methodology.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {methodology.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="section-padding bg-card/20">
        <div className="max-w-5xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                Our Value Proposition
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Proven Deployment</h4>
                      <p className="text-muted-foreground">Methodologies validated across diverse organizations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">International Frameworks</h4>
                      <p className="text-muted-foreground">Global best practices adapted to regional context</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Strategic Collaboration</h4>
                      <p className="text-muted-foreground">Partnership approach for sustainable success</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Clear Path to Goals</h4>
                      <p className="text-muted-foreground">Structured roadmap for strategic objectives</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Advanced Tools</h4>
                      <p className="text-muted-foreground">Cutting-edge technological capabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">No Additional Costs</h4>
                      <p className="text-muted-foreground">Partnership benefits included in services</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
