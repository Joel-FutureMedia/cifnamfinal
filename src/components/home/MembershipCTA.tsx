import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const benefits = [
  'Employment Legislation Support',
  'Industrial & Labour Relations',
  'Industry Pension Fund Access',
  'Government Representation',
  'Health & Safety Training',
  'Marketing & PR Support',
  'Member Directory Listing',
  'Networking Events',
];

const MembershipCTA = () => {
  return (
    <section className="page-section bg-gradient-dark text-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Join CIF</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 font-display">
              Become a Member Today
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Join the Construction Industries Federation of Namibia and gain access to comprehensive support, industry representation, and valuable networking opportunities. Whether you're a contractor, trade member, or SME — there's a membership category for you.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-white/90 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-primary/90 transition-colors group"
              >
                Apply for Membership
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/membership#fees"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-md border border-white/20 hover:bg-white/20 transition-colors"
              >
                View Membership Fees
              </Link>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6 font-display">Membership Categories</h3>
            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-lg">
                <h4 className="font-semibold text-primary">Contracting Members</h4>
                <p className="text-sm text-white/70 mt-1">
                  Multi-national and local building/civil contractors
                </p>
                <p className="text-xs text-white/50 mt-2">Fees from N$2,019 - N$32,337 per annum</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <h4 className="font-semibold text-primary">Trade & Affiliated Members</h4>
                <p className="text-sm text-white/70 mt-1">
                  Suppliers, manufacturers, and service providers
                </p>
                <p className="text-xs text-white/50 mt-2">Fees from N$1,228 - N$15,447 per annum</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <h4 className="font-semibold text-primary">SME Contractors</h4>
                <p className="text-sm text-white/70 mt-1">
                  Registered SMEs with Ministry of Trade & Industry
                </p>
                <p className="text-xs text-white/50 mt-2">Special rate: N$1,228 per annum</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipCTA;
