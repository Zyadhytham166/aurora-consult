import { Link } from 'react-router-dom';
import { MapPin, Mail, Globe } from 'lucide-react';
import dtcLogo from '@/assets/dtc-logo.png';
const services = [{
  name: 'Enterprise Architecture',
  href: '/services/enterprise-architecture'
}, {
  name: 'Data Management',
  href: '/services/data-management'
}, {
  name: 'ERP Solutions',
  href: '/services/erp-solutions'
}, {
  name: 'Business Process Mining',
  href: '/services/business-process-mining'
}, {
  name: 'Cloud Migration',
  href: '/services/cloud-migration'
}];
const company = [{
  name: 'About Us',
  href: '/about'
}, {
  name: 'Our Approach',
  href: '/approach'
}, {
  name: 'Partners',
  href: '/partners'
}, {
  name: 'Customers',
  href: '/customers'
}, {
  name: 'Employee Portal',
  href: 'https://dtc-fluence.vercel.app/login',
  external: true
}, {
  name: 'Contact',
  href: '/contact'
}];
const locations = [{
  city: 'Riyadh',
  country: 'Saudi Arabia'
}, {
  city: 'Madinah',
  country: 'Saudi Arabia'
}, {
  city: 'Cairo',
  country: 'Egypt'
}, {
  city: 'Doha',
  country: 'Qatar'
}];
export default function Footer() {
  return <footer className="bg-card/30 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src={dtcLogo} 
                alt="DTConsult Logo" 
                className="h-10 w-auto drop-shadow-[0_0_15px_rgba(2,108,74,0.4)]"
              />
              <div>
                <div className="text-lg font-bold text-foreground">DTConsult</div>
                <div className="text-xs text-muted-foreground">Digital Transformation Content</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Empowering governments and businesses across the GCC to excel in the digital age.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Globe size={16} />
              <a href="https://dtconsult.ai/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">dtconsult.ai
            </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">Services</h3>
            <ul className="space-y-3">
              {services.map(item => <li key={item.name}>
                  <Link to={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item.name}
                  </Link>
                </li>)}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">Company</h3>
            <ul className="space-y-3">
              {company.map(item => <li key={item.name}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.name}
                    </a>
                  ) : (
                    <Link to={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.name}
                    </Link>
                  )}
                </li>)}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">Our Locations</h3>
            <ul className="space-y-3">
              {locations.map(location => <li key={location.city} className="flex items-start space-x-2">
                  <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <div className="text-foreground font-medium">{location.city}</div>
                    <div className="text-muted-foreground">{location.country}</div>
                  </div>
                </li>)}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DTC. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Aligned with <span className="text-primary font-semibold">Saudi Vision 2030</span>
          </p>
        </div>
      </div>
    </footer>;
}