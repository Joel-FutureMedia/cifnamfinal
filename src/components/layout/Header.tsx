import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import logo from '@/assets/logo.jpg';

const navigation = [
  {
    name: 'About CIF',
    href: '/about',
    children: [
      { name: 'Background', href: '/about#background' },
      { name: 'Vision & Mission', href: '/about#vision' },
      { name: 'Executive Committee', href: '/about#executive' },
      { name: 'Code of Conduct', href: '/about#code' },
    ],
  },
  {
    name: 'Services',
    href: '/services',
    children: [
      { name: 'Services to Members', href: '/services#services' },
      { name: 'SME Support', href: '/services#sme' },
      { name: 'Internships & Vacancies', href: '/services#vacancies' },
    ],
  },
  {
    name: 'Training',
    href: '/training',
    children: [
      { name: 'Courses', href: '/training#courses' },
      { name: 'Course Booking', href: '/training#booking' },
    ],
  },
  {
    name: 'Membership',
    href: '/membership',
    children: [
      { name: 'Become a Member', href: '/membership#join' },
      { name: 'Membership Fees', href: '/membership#fees' },
      { name: 'Member Directory', href: '/membership#directory' },
    ],
  },
  { name: 'News & Events', href: '/news' },
  { name: 'Contact', href: '/contact' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="section-container py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+264614173000" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">+264 (0) 61 417300</span>
              </a>
              <a href="mailto:gm@cifnamibia.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">gm@cifnamibia.com</span>
              </a>
            </div>
            <div className="hidden md:flex items-center gap-4 text-xs">
              <span>Office Hours: 07:30 - 13:00 weekdays</span>
              <Link to="/auth" className="hover:text-primary transition-colors font-medium">CIF Members Login</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="bg-background/95 backdrop-blur-md border-b border-border">
        <div className="section-container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="CIF Namibia" className="h-14 w-auto object-contain" />
              <div className="hidden lg:block">
                <p className="text-xs font-medium text-muted-foreground leading-tight">Construction Industries</p>
                <p className="text-xs font-medium text-muted-foreground leading-tight">Federation of Namibia</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                      isActive(item.href)
                        ? 'text-primary bg-primary/10'
                        : 'text-foreground hover:text-primary hover:bg-muted'
                    }`}
                  >
                    {item.name}
                    {item.children && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Dropdown */}
                  {item.children && openDropdown === item.name && (
                    <div className="absolute top-full left-0 w-56 bg-card rounded-lg shadow-lg border border-border py-2 animate-fade-in">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/membership"
                className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-md hover:bg-secondary transition-colors"
              >
                Become a Member
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:bg-muted rounded-md transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="section-container py-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium rounded-md ${
                      isActive(item.href)
                        ? 'text-primary bg-primary/10'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          to={child.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-primary"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/membership"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 mt-4 text-center bg-primary text-primary-foreground font-semibold rounded-md"
              >
                Become a Member
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
