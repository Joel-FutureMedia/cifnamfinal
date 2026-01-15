import Layout from '@/components/layout/Layout';
import { Users, Target, Eye, FileCheck, Clock, MapPin, Phone, Mail } from 'lucide-react';
import constructionCity from '@/assets/construction-city.jpg';
import constructionRebar from '@/assets/construction-rebar.jpg';

const objectives = [
  'To represent members in their individual and collective capacities by supporting them against unfair practice',
  'To develop and maintain friendly business relations among members',
  'To promote harmonious working relationships among its members, their employees and trade unions',
  'To represent national interests of the Namibian construction industry with the Government',
  'To coordinate the skills and training needs of the building industry in Namibia',
];

const codeOfConduct = [
  'The CIF and its members are to render a service of fair and acceptable standard.',
  'The CIF and its members are to strictly adhere to all Namibian legislation.',
  'The CIF and its members will endeavour to possess the applicable technical qualifications, knowledge and practical experience.',
  'The CIF and its members will endeavour to satisfy their contractual obligations and business transactions fairly and with honour.',
  'The CIF and its members will endeavour to organise their business administration effectively.',
  'The CIF and its members will endeavour not to promote itself through misleading tenders and/or advertising.',
  'The CIF and its members shall not maliciously or recklessly injure another body or member.',
  'The CIF and its members shall not attempt to supplant another body or member on a particular project.',
  'The CIF and its members should ensure by clear display of appropriate symbols that adheres to the Code of Conduct.',
  'The CIF and its members shall implement investigation mechanisms when the Code has been contravened.',
];

const administration = [
  { role: 'Consulting General Manager', name: 'Ms Bärbel Kirchner', email: 'gm@cifnamibia.com' },
  { role: 'Office Secretary', name: 'Mrs. Belinda Botes', email: 'secretary@cifnamibia.com' },
  { role: 'Administrative Assistant', name: 'Ms. Latoya Garises', email: 'admin@cifnamibia.com' },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">About CIF</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            Building Namibia's Future
          </h1>
          <p className="text-xl text-secondary-foreground/80 mt-6 max-w-3xl">
            The Construction Industries Federation of Namibia is the national voice of Namibia's construction industry, serving members since 1952.
          </p>
        </div>
      </section>

      {/* Background */}
      <section id="background" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our History</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 font-display">Background</h2>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  The Construction Industries Federation of Namibia (CIF) is the national voice of Namibia's construction industry. Founded in 1952 under the name Master Builders Association and registered in 1993 as the CIF, it has for more than 60 years played a major role in contributing to the economic prosperity of the nation.
                </p>
                <p>
                  We provide the skills and infrastructure required to build a prosperous and competitive environment. The infrastructure that serves our country, the roads we travel on, the homes we live in, the buildings we work in and the schools our children attend, are all products of this industry's work.
                </p>
                <p>
                  CIF members are involved in this very diverse industry. They construct industrial, commercial, civil, institutional and residential work. These firms include multi-national building and civil contractors though the bulk consists of smaller contractors and SMEs. Members also include the retail and wholesale building material trade along with many other manufacturers and suppliers of construction materials and equipment.
                </p>
                <p>
                  The CIF is an autonomous, non-governmental and apolitical organisation. An Executive Committee comprised of volunteer members elected at the Federation's annual general meeting governs CIF. The committee is elected from a variety of construction-related sectors, thereby enabling the Federation to speak authoritatively on behalf of all its members.
                </p>
              </div>
            </div>
            <div>
              <img
                src={constructionCity}
                alt="Construction in Namibia"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="page-section bg-muted scroll-mt-36">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Purpose</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">Vision, Mission & Objectives</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-card p-8 rounded-xl border border-border">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading voice and advocate for Namibia's construction industry, fostering growth, excellence, and sustainable development across the sector.
              </p>
            </div>
            <div className="bg-card p-8 rounded-xl border border-border">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-display">Our Mission</h3>
              <p className="text-muted-foreground">
                It is the mission of the Construction Industries Federation of Namibia to serve, promote and enhance a prosperous construction industry on behalf of its members in matters of national and international concern and to enhance the quality of life by providing employment and improving skills.
              </p>
            </div>
          </div>

          <div className="bg-card p-8 rounded-xl border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-6 font-display">Our Objectives</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground">{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Executive Committee */}
      <section id="executive" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">Executive Committee & Administration</h2>
            <p className="text-muted-foreground mt-4">
              The Executive Committee comprises volunteer members elected at the CIF's annual general meeting from a variety of different construction-related sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {administration.map((person, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground text-lg">{person.name}</h4>
                <p className="text-primary text-sm mt-1">{person.role}</p>
                <a href={`mailto:${person.email}`} className="text-muted-foreground text-sm hover:text-primary transition-colors mt-2 block">
                  {person.email}
                </a>
              </div>
            ))}
          </div>

          <div className="bg-muted p-8 rounded-xl">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display">CIF Administration Office</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">
                    Corner of Stein & Schwabe Street,<br />
                    Klein Windhoek, Namibia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Postal Address</p>
                  <p className="text-sm text-muted-foreground">
                    P.O. Box 1479<br />
                    Windhoek, Namibia
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Telephone</p>
                  <p className="text-sm text-muted-foreground">
                    +264 (0) 61 417300<br />
                    +264 (0) 61 417301
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Office Hours</p>
                  <p className="text-sm text-muted-foreground">
                    07:30 - 13:00<br />
                    Monday - Friday
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section id="code" className="page-section bg-secondary scroll-mt-36">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <FileCheck className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground font-display">Code of Conduct</h2>
              <p className="text-secondary-foreground/80 mt-4">
                The CIF and its members are bound by the organisation's Code of Conduct.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
              <ul className="space-y-4">
                {codeOfConduct.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <p className="text-secondary-foreground/90">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
