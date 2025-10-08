import { Heart, Target, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Heart,
    title: 'Customer-Centric Approach',
    description: 'We build lasting partnerships, treating your success as our own and delivering solutions that truly matter.',
    gradient: 'from-primary/20 to-transparent',
  },
  {
    icon: Target,
    title: 'Business Value First',
    description: 'Every solution is designed with measurable outcomes in mind, ensuring tangible ROI and strategic impact.',
    gradient: 'from-accent/20 to-transparent',
  },
  {
    icon: Award,
    title: 'Tailored Expertise',
    description: 'Industry-specific solutions backed by certified consultants with deep regional knowledge and global experience.',
    gradient: 'from-primary/20 to-transparent',
  },
  {
    icon: TrendingUp,
    title: 'Proven Track Record',
    description: 'Decades of successful digital transformation projects across government and enterprise sectors in the GCC.',
    gradient: 'from-accent/20 to-transparent',
  },
];

export default function WhyChoose() {
  return (
    <section className="section-padding bg-card/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose <span className="text-primary">DTC</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner for digital transformation excellence in the GCC region
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={value.title}
                className="glass-card hover-lift group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${value.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 text-primary group-hover:glow-emerald transition-all duration-300">
                      <Icon size={32} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {value.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
