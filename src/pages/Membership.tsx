import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { CheckCircle, ArrowRight, Search, Building2, Phone, Mail, Globe, Users, FileText, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const contractingFees = [
  { category: 'A', turnover: '>200 million', fee: '32,337.00' },
  { category: 'B', turnover: '≥100 - <200 mill', fee: '24,252.00' },
  { category: 'C', turnover: '≥50 - <100 mill', fee: '17,515.00' },
  { category: 'D', turnover: '≥20 - <50 mill', fee: '12,125.00' },
  { category: 'E', turnover: '≥10 - <20 mill', fee: '8,083.00' },
  { category: 'F', turnover: '≥5 - <10 mill', fee: '5,388.00' },
  { category: 'G', turnover: '≥2 - <5 mill', fee: '3,367.00' },
  { category: 'H', turnover: '<2 million', fee: '2,019.00' },
];

const tradeFees = [
  { category: 'A', turnover: '>50 million', fee: '15,447.00' },
  { category: 'B', turnover: '≥20 - <50 mill', fee: '9,267.00' },
  { category: 'C', turnover: '≥10 - <20 mill', fee: '5,561.00' },
  { category: 'D', turnover: '≥5 - <10 mill', fee: '2,772.00' },
  { category: 'E', turnover: '<5 million', fee: '1,228.00' },
];

const memberTypes = [
  'Contracting Members',
  'Trade Members',
  'Affiliated Members',
  'SME Members',
  'ECAN Affiliated',
];

const sampleMembers = [
  { name: 'Ablecon Civil Contractors (Pty) LTD', phone: '+264 (0) 61 228271', description: 'Civil engineering & construction company committed to delivering high-quality projects on time and on budget.' },
  { name: 'ACCESS Laboratory Services (Pty) Ltd', phone: '+264 (0) 61 265201', description: 'Specializes in all quality control related services for the construction and engineering industry of Namibia.' },
  { name: 'Accurate Construction cc', phone: '+264 (0) 81 1292276', description: 'Building Construction, Contracting, Engineering Development, Plumbing, IT Services, Real Estate.' },
  { name: 'Afrideca Construction (Pty) Ltd', phone: '+264 (0) 61 400177', description: 'Specialise in building construction, civil construction and property development.' },
  { name: 'Africa Aluminium Structural Systems cc', phone: '+264 (0) 61 218611', description: 'Design, manufacture, supply and install a wide range of sheet metal fabrication solutions.' },
  { name: 'African Building Supplies cc', phone: '+264 (0) 61 311400', description: 'Factory agents for South African manufacturers, stock strategic products and assist architects with specifications.' },
];

const Membership = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const filteredMembers = sampleMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Membership</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            Join the CIF
          </h1>
          <p className="text-xl text-secondary-foreground/80 mt-6 max-w-3xl">
            Become part of Namibia's premier construction industry federation and access exclusive member benefits.
          </p>
        </div>
      </section>

      {/* Become a Member */}
      <section id="join" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Join Today</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 font-display">Become a Member</h2>
              <p className="text-muted-foreground mb-6">
                Become a member of the CIF with our online registration process. We look forward to receiving your completed application form along with the supporting documentation.
              </p>
              <p className="text-muted-foreground mb-6">
                Please take note, once we have received your application, it will be submitted at our once-a-month Executive Committee meeting. Approved members will be contacted during the week after the meeting.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Employment legislation support and HR consulting</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Access to industry pension fund</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Government representation and lobbying</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Health & safety training and resources</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Listing in CIF Member Directory</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Networking events and industry connections</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/auth?register=true" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors group"
                >
                  <ArrowRight className="w-5 h-5" />
                  Apply Online
                </Link>
                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-muted text-foreground font-semibold rounded-md hover:bg-muted/80 transition-colors group border border-border">
                  <FileText className="w-5 h-5" />
                  Download Application Form
                </button>
              </div>
            </div>
            <div className="bg-muted p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-display">Types of Membership</h3>
              <div className="space-y-4">
                <div className="p-4 bg-card rounded-lg border border-border">
                  <h4 className="font-semibold text-primary">Contractors</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Multi-national and local building/civil contractors
                  </p>
                </div>
                <div className="p-4 bg-card rounded-lg border border-border">
                  <h4 className="font-semibold text-primary">Trade Members</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Suppliers to the industry as well as affiliated members
                  </p>
                </div>
                <div className="p-4 bg-card rounded-lg border border-border">
                  <h4 className="font-semibold text-primary">SME Category</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Supporting up and coming contractors with special rates
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                The membership fee is relative to the annual turnover of the company applying for membership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Fees */}
      <section id="fees" className="page-section bg-muted scroll-mt-36">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">Membership Fees</h2>
            <p className="text-muted-foreground mt-4">Rates effective as from 1 July 2023 - 30 June 2024</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Contracting Members */}
            <div className="bg-card p-6 rounded-xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 font-display">Annual Fees for Contracting Members</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 text-sm font-semibold text-foreground">Category</th>
                      <th className="text-left py-3 text-sm font-semibold text-foreground">Turnover</th>
                      <th className="text-right py-3 text-sm font-semibold text-foreground">Fee N$ (excl. VAT)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contractingFees.map((item, index) => (
                      <tr key={index} className="border-b border-border last:border-0">
                        <td className="py-3 text-sm text-primary font-semibold">{item.category}</td>
                        <td className="py-3 text-sm text-muted-foreground">{item.turnover}</td>
                        <td className="py-3 text-sm text-foreground text-right font-medium">{item.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Trade Members */}
            <div className="bg-card p-6 rounded-xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 font-display">Annual Fees for Trade & Affiliated Members</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 text-sm font-semibold text-foreground">Category</th>
                      <th className="text-left py-3 text-sm font-semibold text-foreground">Turnover N$</th>
                      <th className="text-right py-3 text-sm font-semibold text-foreground">Fee N$ (excl. VAT)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradeFees.map((item, index) => (
                      <tr key={index} className="border-b border-border last:border-0">
                        <td className="py-3 text-sm text-primary font-semibold">{item.category}</td>
                        <td className="py-3 text-sm text-muted-foreground">{item.turnover}</td>
                        <td className="py-3 text-sm text-foreground text-right font-medium">{item.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SME Fee */}
          <div className="bg-primary text-primary-foreground p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold mb-4 font-display">Annual Fee for SME Contractors</h3>
            <p className="text-5xl font-bold mb-2 font-display">N$1,228.00</p>
            <p className="text-primary-foreground/80">(excl. VAT)</p>
            <p className="text-sm text-primary-foreground/70 mt-4">
              Copy of SME Registration Certificate from MTI must be submitted
            </p>
          </div>
        </div>
      </section>

      {/* Member Directory */}
      <section id="directory" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Find a Member</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">Membership Directory</h2>
            <p className="text-muted-foreground mt-4">Search for CIF members by company name or business type</p>
          </div>

          {/* Search Form */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="bg-muted p-6 rounded-xl">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by company name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Business Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  >
                    <option value="">All Types</option>
                    {memberTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="w-full md:w-auto px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors">
                Search Members
              </button>
            </div>
          </div>

          {/* Members List */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display">Members List</h3>
            {filteredMembers.map((member, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border card-hover">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-lg">{member.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{member.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <a href={`tel:${member.phone}`} className="flex items-center gap-1 text-sm text-primary hover:underline">
                          <Phone className="w-4 h-4" />
                          {member.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                  <button className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              You may also visit the CIF office for a complete Member Directory or Buyers Guide.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
              Contact CIF
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Membership;
