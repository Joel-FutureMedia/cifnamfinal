import Layout from '@/components/layout/Layout';
import { Calendar, Clock, MapPin, Download, BookOpen, FileText, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const courses = [
  {
    title: 'Class A First Aid',
    duration: '3 Days',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'Basic principles of First Aid, Medico-Legal aspects of First Aid, responsibilities of the First Aid attendant, knowledge of the ambulance system, reporting to higher level trained professionals, basic emergency response and patient assessment.',
  },
  {
    title: 'Scaffolding Erectors and Dismantling',
    duration: '1 Day',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'The Scaffold Erectors programme is geared towards workers physically erecting and dismantling scaffolding and covers all aspects for scaffolds up to a height of 60m (i.e kwikstage).',
  },
  {
    title: 'Scaffolding Inspectors',
    duration: '1 Day',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'The Scaffold Inspector programme is geared towards management, safety officers, supervisors and engineers. This programme is designed around Unit Standard 263205 (Inspect Access Scaffolding).',
  },
  {
    title: 'Occupational Health & Safety',
    duration: '2 Days',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'Comprehensive training covering workplace safety regulations, hazard identification, risk assessment, and best practices for maintaining a safe construction environment.',
  },
  {
    title: 'Construction Site Supervision',
    duration: '3 Days',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'Essential skills for effective site supervision including team management, quality control, scheduling, and communication with stakeholders.',
  },
  {
    title: 'Contract Administration',
    duration: '2 Days',
    time: '08h00 - 17h00',
    location: 'Windhoek',
    description: 'Understanding construction contracts, managing contractual obligations, handling variations, claims, and dispute resolution.',
  },
];

const Training = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Training & Development</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            Professional Courses
          </h1>
          <p className="text-xl text-secondary-foreground/80 mt-6 max-w-3xl">
            Industry-specific training to enhance skills and competencies for construction professionals.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="page-section bg-background">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <BookOpen className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-display">CIF Training & Development</h2>
            <p className="text-muted-foreground text-lg">
              Have you got a skills gap or training need that you would like to have addressed? CIF courses are industry-specific and address skills and competencies not covered by either apprentice training or by certificate, diploma or degree courses available in the universities, institutes of technology or vocational training centres.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-muted p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <GraduationCapIcon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Industry-Specific</h3>
              <p className="text-sm text-muted-foreground">Courses tailored for construction professionals</p>
            </div>
            <div className="bg-muted p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Certified Training</h3>
              <p className="text-sm text-muted-foreground">Professional certification upon completion</p>
            </div>
            <div className="bg-muted p-6 rounded-xl text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Expert Instructors</h3>
              <p className="text-sm text-muted-foreground">Experienced industry professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="page-section bg-muted scroll-mt-36">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Available Courses</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 font-display">Training Courses</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-card p-8 rounded-xl border border-border card-hover">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold text-foreground font-display">{course.title}</h3>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {course.location}
                  </span>
                </div>
                <p className="text-muted-foreground mb-6">{course.description}</p>
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-t border-border pt-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{course.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{course.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="page-section bg-background scroll-mt-36">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Enroll Today</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 font-display">Course Booking</h2>
              <p className="text-muted-foreground mb-6">
                For your ease, and if you would prefer completing the course registration form in your own time, you can download the relevant information and booking forms.
              </p>
              <div className="space-y-4 mb-8">
                <button className="w-full flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">Course Brochure</span>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">Course Booking Form</span>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">Course Price List 2025</span>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </button>
              </div>
              <div className="p-6 bg-primary/10 rounded-xl">
                <h4 className="font-semibold text-foreground mb-2">Need Custom Training?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact us for specific training requirements or to book a course for your team.
                </p>
                <a href="mailto:training@cifnamibia.com" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                  <Mail className="w-4 h-4" />
                  training@cifnamibia.com
                </a>
              </div>
            </div>
            <div className="bg-secondary p-8 rounded-xl text-secondary-foreground">
              <h3 className="text-2xl font-bold mb-6 font-display">Course General Terms & Conditions</h3>
              <div className="space-y-4 text-secondary-foreground/80">
                <p>By enrolling in CIF training courses, participants agree to the following terms:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <span>Full payment is required before course commencement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <span>Cancellations must be made 7 days prior for full refund</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <span>Minimum attendance required for certification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <span>CIF reserves the right to postpone or cancel courses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                    <span>All materials provided remain CIF property</span>
                  </li>
                </ul>
                <p className="text-sm mt-4">
                  For complete terms and conditions, please contact the CIF training department.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

// Additional icons
const GraduationCapIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const Award = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"/>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
  </svg>
);

const Users = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

export default Training;
