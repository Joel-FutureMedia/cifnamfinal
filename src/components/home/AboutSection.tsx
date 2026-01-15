import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users, GraduationCap, Shield, Briefcase, FileText } from 'lucide-react';
import constructionWorkers from '@/assets/construction-workers.jpg';
import constructionSite from '@/assets/construction-site.jpg';

const features = [
  {
    icon: Building2,
    title: 'Industry Representation',
    description: 'We advocate for the construction industry with government and regulatory bodies.',
  },
  {
    icon: Users,
    title: 'Member Support',
    description: 'Comprehensive support including HR, labour relations, and legal guidance.',
  },
  {
    icon: GraduationCap,
    title: 'Training & Development',
    description: 'Industry-specific courses to enhance skills and competencies.',
  },
  {
    icon: Shield,
    title: 'Health & Safety',
    description: 'Best practices and training for a safer working environment.',
  },
  {
    icon: Briefcase,
    title: 'Business Relations',
    description: 'Networking opportunities and subcontracting connections.',
  },
  {
    icon: FileText,
    title: 'Information Services',
    description: 'Policy updates, legislation changes, and industry insights.',
  },
];

const stats = [
  { value: '60+', label: 'Years of Service' },
  { value: '500+', label: 'Active Members' },
  { value: '100+', label: 'Training Courses' },
  { value: '1952', label: 'Established' },
];

const AboutSection = () => {
  return (
    <section className="page-section bg-background">
      <div className="section-container">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-muted rounded-lg"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary font-display">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">About CIF</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 font-display">
              The National Voice of Namibia's Construction Industry
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              The Construction Industries Federation of Namibia (CIF) has for more than 60 years played a major role in contributing to the economic prosperity of the nation by providing the skills and infrastructure required to build a prosperous and competitive environment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The infrastructure that serves our country, the roads we travel on, the homes we live in, the buildings we work in and the schools our children attend, are all products of this industry's work. CIF members are involved in this very diverse industry — from multi-national building and civil contractors to specialized trades.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors group"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="relative">
            <img
              src={constructionWorkers}
              alt="Construction workers"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg hidden md:block">
              <p className="text-3xl font-bold font-display">Since 1952</p>
              <p className="text-sm opacity-90">Serving Namibia's Construction Industry</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div>
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">
              What We Offer Our Members
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-8 bg-card rounded-xl border border-border card-hover group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 font-display">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
