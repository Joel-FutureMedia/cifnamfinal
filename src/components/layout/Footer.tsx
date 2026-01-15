import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import logo from '@/assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="CIF Namibia" className="h-16 w-auto object-contain bg-white rounded p-1" />
            </div>
            <p className="text-sm text-secondary-foreground/80 leading-relaxed">
              The Construction Industries Federation of Namibia (CIF) is the national voice of Namibia's construction industry, serving members since 1952.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-primary/20 rounded-full hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-primary/20 rounded-full hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-primary/20 rounded-full hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary font-display">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About CIF', href: '/about' },
                { name: 'Become a Member', href: '/membership' },
                { name: 'Training Courses', href: '/training' },
                { name: 'Member Directory', href: '/membership#directory' },
                { name: 'News & Events', href: '/news' },
                { name: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary font-display">Our Services</h4>
            <ul className="space-y-3">
              {[
                'Employment Legislation',
                'Labour Relations',
                'Pension Fund',
                'Government Relations',
                'Health & Safety',
                'Training & Development',
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-secondary-foreground/80">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary font-display">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-secondary-foreground/80">
                  Corner of Stein & Schwabe Street,<br />
                  Klein Windhoek, Namibia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+264614173000" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  +264 (0) 61 417300
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:gm@cifnamibia.com" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  gm@cifnamibia.com
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-primary/10 rounded-lg">
              <p className="text-xs text-secondary-foreground/80">
                <strong className="text-primary">Office Hours:</strong><br />
                07:30 - 13:00 weekdays
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-secondary-foreground/60">
              © {new Date().getFullYear()} Construction Industries Federation of Namibia. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-secondary-foreground/60">
              <Link to="/about#code" className="hover:text-primary transition-colors">Code of Conduct</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
