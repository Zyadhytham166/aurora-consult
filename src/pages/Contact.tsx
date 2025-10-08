import { useState } from 'react';
import { MapPin, Mail, Globe, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const locations = [
  { city: 'Riyadh', country: 'Saudi Arabia', icon: '🇸🇦' },
  { city: 'Madinah', country: 'Saudi Arabia', icon: '🇸🇦' },
  { city: 'Cairo', country: 'Egypt', icon: '🇪🇬' },
  { city: 'Doha', country: 'Qatar', icon: '🇶🇦' },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to start your digital transformation journey? Contact us today
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="glass-card animate-fade-in">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-background/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        Company
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-background/50 border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a service</option>
                      <option value="enterprise-architecture">Enterprise Architecture</option>
                      <option value="data-management">Data Management & Governance</option>
                      <option value="erp-solutions">ERP Solutions</option>
                      <option value="business-process-mining">Business Process Mining</option>
                      <option value="cloud-migration">Cloud Migration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="bg-background/50"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-background font-semibold">
                    <Send className="mr-2" size={20} />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {/* Locations */}
              <Card className="glass-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                    <MapPin className="mr-3 text-primary" size={24} />
                    Our Locations
                  </h3>
                  <div className="space-y-4">
                    {locations.map((location) => (
                      <div key={location.city} className="flex items-start space-x-3 p-4 rounded-lg bg-background/30 hover:bg-background/50 transition-colors">
                        <span className="text-2xl">{location.icon}</span>
                        <div>
                          <div className="text-lg font-semibold text-foreground">{location.city}</div>
                          <div className="text-muted-foreground">{location.country}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Details */}
              <Card className="glass-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-4 rounded-lg bg-background/30">
                      <Globe className="text-primary flex-shrink-0" size={20} />
                      <a 
                        href="https://dt-consult.org/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        dt-consult.org
                      </a>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-lg bg-background/30">
                      <Mail className="text-primary flex-shrink-0" size={20} />
                      <a 
                        href="mailto:info@dt-consult.org"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        info@dt-consult.org
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vision Statement */}
              <Card className="glass-card bg-primary/5 border-primary/20">
                <CardContent className="p-8">
                  <p className="text-lg text-foreground/90 leading-relaxed">
                    Aligned with <span className="text-primary font-semibold">Saudi Vision 2030</span>, 
                    we're committed to driving digital transformation and building a knowledge-based society across the GCC region.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
