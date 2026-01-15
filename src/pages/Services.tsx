import Layout from '@/components/layout/Layout';
import { Briefcase, Scale, Heart, Building2, Shield, Megaphone, FileText, GraduationCap, Users, ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import constructionWorkers from '@/assets/construction-workers.jpg';

const services = [
  {
    icon: Scale,
    title: '1. Employment Legislation',
    description: 'The CIF has contracted the services of an HR and Labour Consultant to assist with the application of Namibian employment law.',
    details: [
      'Terms and conditions of employment',
      'Assistance with Affirmative Action and Social Security',
      'Deductions from wages',
      'Disciplinary procedures',
      'Misconduct, poor performance and absenteeism',
      'Bullying and harassment',
      'Long-term sickness and disability',
      'Grievances, disputes and industrial action',
      'Redundancy consultation and selection',
    ],
  },
  {
    icon: Briefcase,
    title: '2. Industrial and Labour Relations',
    description: 'The CIF industrial relations support is grounded in industry-specific experience and expertise. We negotiate collective agreements on behalf of members and lobby Government for swift ratification.',
    details: [],
  },
  {
    icon: Heart,
    title: '3. Industry Pension Fund',
    description: 'All employees in the Namibian construction industry are covered by the Collective Agreement between CIF and MANWU. The Namibian Building Workers Pension Fund provides Death-in-service Benefit, Disability Benefit and Retirement Benefit.',
    details: [],
  },
  {
    icon: Building2,
    title: '4. Government Relations',
    description: 'Members have representation at Government through the Federation. The CIF monitors legislation, lobbies positions on bills, and ensures contractors\' interests are represented.',
    details: [],
  },
  {
    icon: Shield,
    title: '5. Health and Safety',
    description: 'We develop and deliver high-quality safety materials, education and awareness. The CIF facilitates courses on organisational health and safety and can assist with site safety audits.',
    details: [],
  },
  {
    icon: Megaphone,
    title: '6. Marketing and Public Relations',
    description: 'To raise awareness of the construction industry, the CIF proactively undertakes marketing and PR activities including e-marketing, press releases, interviews, seminars, and the Hats Off newsletter.',
    details: [],
  },
  {
    icon: FileText,
    title: '7. Provision of Information',
    description: 'We inform members of policy decisions, new legislation, and publish economic digests. Members have restricted access to downloadable publications on the CIF website.',
    details: [],
  },
  {
    icon: GraduationCap,
    title: '8. Recruitment, Education and Training',
    description: 'CIF courses are industry-specific and address skills not covered elsewhere. Members can advertise vacancies directly to people within the construction industry, free of charge.',
    details: [],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Services & Support</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            Supporting Our Members
          </h1>
          <p className="text-xl text-secondary-foreground/80 mt-6 max-w-3xl">
            Comprehensive services to help your construction business thrive in Namibia.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section id="services" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-display">Services Offered to Members</h2>
            <p className="text-muted-foreground text-lg">
              As a CIF member, you gain access to a comprehensive range of services designed to support your business operations and professional development.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <div key={index} className="bg-card p-8 rounded-xl border border-border">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-3 font-display">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    {service.details.length > 0 && (
                      <div className="grid md:grid-cols-2 gap-2 mt-4">
                        {service.details.map((detail, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SME Support */}
      <section id="sme" className="page-section bg-muted scroll-mt-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">SME Support</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 font-display">Support to SME Members</h2>
              <p className="text-muted-foreground mb-6">
                The CIF provides explicit support to SME's registered by the Namibian Ministry of Trade and Industry. We welcome applications for membership of SME's at a special annual rate of N$1,228.
              </p>
              <p className="text-muted-foreground mb-6">
                The CIF is frequently being asked by its more established contractors to provide details of SME's for sub-contracting purposes. At our regular events, you will also have the opportunity to network with other members and suppliers to the industry.
              </p>
              <div className="bg-card p-6 rounded-xl border border-border mb-6">
                <h4 className="font-semibold text-foreground mb-2">SME Annual Membership Fee</h4>
                <p className="text-2xl font-bold text-primary font-display">N$1,228.00 <span className="text-sm font-normal text-muted-foreground">(excl. VAT)</span></p>
                <p className="text-sm text-muted-foreground mt-2">Copy of SME Registration Certificate from MTI must be submitted</p>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                For further assistance, please contact:
              </p>
              <a href="mailto:training@cifnamibia.com" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                <Mail className="w-4 h-4" />
                training@cifnamibia.com
              </a>
            </div>
            <div>
              <img src={constructionWorkers} alt="SME Support" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Vacancies & Internships */}
      <section id="vacancies" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-card p-8 rounded-xl border border-border">
              <Users className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">Students, Internships & CV Submissions</h3>
              <p className="text-muted-foreground mb-4">
                Thank you for your interest in a placement or internship with one of our members. It is very important that you approach getting a placement position as if you were effectively applying for a job.
              </p>
              <p className="text-muted-foreground mb-6">
                Please approach our advertisers directly and forward a well-written Curriculum Vitae (CV). We encourage our members to create opportunities for you to gain practical experience.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-card p-8 rounded-xl border border-border">
              <Briefcase className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">Vacancies & CV Submissions</h3>
              <p className="text-muted-foreground mb-4">
                CIF allows members to advertise current vacancies within their company directly to people within the construction industry, free of charge.
              </p>
              <p className="text-muted-foreground mb-6">
                In turn, applicants can submit their CV's to companies in response to advertised positions. We hope to facilitate the contact between recruiting companies and job seekers.
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Current Vacancy Example</h4>
                <p className="text-sm text-primary font-medium">Afrideca Construction Group</p>
                <p className="text-sm text-muted-foreground">Grit Blasting and Painting Supervisor</p>
                <p className="text-xs text-muted-foreground mt-1">Send CV to: jobs@afrideca.com.na</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tender Letters */}
      <section className="page-section bg-secondary">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-6 font-display">Tender Letter Application</h2>
            <p className="text-secondary-foreground/80 mb-8">
              The CIF provides tender letter services for contractors. Note: The tender letter is a TWO (2) DAY process; NO tender letter will be given the same day.
            </p>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 text-left">
              <h4 className="font-semibold text-secondary-foreground mb-4">Required Documents:</h4>
              <ul className="space-y-2 text-secondary-foreground/80 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Company owner's ID
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Company registration
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Completed tender letter application form
                </li>
              </ul>
              <p className="text-secondary-foreground/80 mb-4">
                <strong className="text-primary">Cost:</strong> N$80.00 (includes tender letter and Government Gazette)
              </p>
              <p className="text-secondary-foreground/80">
                <strong className="text-primary">Important:</strong> Attend a compulsory presentation on the Government Gazette the following day, PROMPTLY AT 09:30.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
