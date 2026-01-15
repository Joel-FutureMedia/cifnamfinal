import { Link } from 'react-router-dom';
import { ArrowRight, Search, CheckCircle } from 'lucide-react';
import constructionSite from '@/assets/construction-site.jpg';

const steps = [
  'Ask for references and check completed projects',
  'Verify CIF registration certificate',
  'Check financial stability and insurance',
  'Review contracts and payment terms',
];

const ContractorSection = () => {
  return (
    <section className="page-section bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={constructionSite}
              alt="Construction site"
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Find a Contractor</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 font-display">
              How to Select a Building Contractor
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Whether you need a general contractor for a major project or a specialist for specific work, choosing the right contractor is crucial. The CIF recommends only contracting CIF-registered companies for your protection.
            </p>
            <div className="space-y-4 mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{step}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/membership#directory"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors group"
              >
                <Search className="w-4 h-4" />
                Search Member Directory
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold rounded-md hover:bg-muted transition-colors group"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContractorSection;
