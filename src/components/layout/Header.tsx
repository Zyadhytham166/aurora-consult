import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import dtcLogo from '@/assets/dtc-logo.png';
const navigation = [{
  name: 'Home',
  href: '/'
}, {
  name: 'About',
  href: '/about'
}, {
  name: 'Services',
  href: '/services'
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
  name: 'Contact',
  href: '/contact'
}];
export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              src={dtcLogo} 
              alt="DTConsult Logo" 
              className="h-10 w-auto transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(2,108,74,0.6)]"
            />
            <div className="hidden md:block">
              <div className="text-xl font-bold text-foreground">DTConsult</div>
              <div className="text-xs text-muted-foreground">Digital Transformation Content</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map(item => <Link key={item.name} to={item.href} onClick={() => window.scrollTo(0, 0)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${location.pathname === item.href ? 'text-primary bg-primary/10' : 'text-foreground/80 hover:text-primary hover:bg-white/5'}`}>
                {item.name}
              </Link>)}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild variant="secondary" className="font-semibold">
              <a href="https://dtc-fluence.vercel.app/login" target="_blank" rel="noopener noreferrer">
                Employee Portal
              </a>
            </Button>
            <Button asChild variant="default" className="bg-primary hover:bg-primary/90 text-background font-semibold">
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg text-foreground hover:bg-white/5 transition-colors">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && <div className="lg:hidden py-4 space-y-2 border-t border-white/10 animate-fade-in">
            {navigation.map(item => <Link key={item.name} to={item.href} onClick={() => { setIsMobileMenuOpen(false); window.scrollTo(0, 0); }} className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${location.pathname === item.href ? 'text-primary bg-primary/10' : 'text-foreground/80 hover:text-primary hover:bg-white/5'}`}>
                {item.name}
              </Link>)}
            <div className="pt-2 space-y-2">
              <Button asChild variant="secondary" className="w-full font-semibold">
                <a href="https://dtc-fluence.vercel.app/login" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                  Employee Portal
                </a>
              </Button>
              <Button asChild variant="default" className="w-full bg-primary hover:bg-primary/90 text-background font-semibold">
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
              </Button>
            </div>
          </div>}
      </nav>
    </header>;
}