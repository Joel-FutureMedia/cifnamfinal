import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';

const courses = [
  {
    title: 'Class A First Aid',
    duration: '3 Days',
    description: 'Basic principles of First Aid, medico-legal aspects, ambulance system knowledge, and reporting to professionals.',
    time: '08h00 - 17h00',
  },
  {
    title: 'Scaffolding Erectors & Dismantling',
    duration: '1 Day',
    description: 'Training for workers physically erecting and dismantling scaffolding up to 60m height.',
    time: '08h00 - 17h00',
  },
  {
    title: 'Scaffolding Inspectors',
    duration: '1 Day',
    description: 'For management, safety officers, supervisors and engineers. Based on Unit Standard 263205.',
    time: '08h00 - 17h00',
  },
];

const upcomingEvents = [
  {
    title: 'CIF Networking Event',
    date: 'March 2025',
    location: 'Windhoek',
  },
  {
    title: 'Construction Safety Workshop',
    date: 'April 2025',
    location: 'CIF Office',
  },
];

const TrainingEvents = () => {
  return (
    <section className="page-section bg-muted">
      <div className="section-container">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Training Courses */}
          <div className="lg:col-span-2">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Training & Development</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-8 font-display">
              Industry-Specific Courses
            </h2>
            <p className="text-muted-foreground mb-8">
              CIF courses are industry-specific and address skills and competencies not covered by apprentice training or certificate/diploma courses available elsewhere.
            </p>
            <div className="space-y-6">
              {courses.map((course, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border card-hover"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground font-display">{course.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {course.duration}
                        </span>
                        <span>{course.time}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      Windhoek
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{course.description}</p>
                </div>
              ))}
            </div>
            <Link
              to="/training"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors group"
            >
              View All Courses
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Events Sidebar */}
          <div>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Upcoming</span>
            <h2 className="text-2xl font-bold text-foreground mt-4 mb-8 font-display">
              Events
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-card p-5 rounded-xl border border-border"
                >
                  <div className="flex items-center gap-3 text-primary mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">{event.date}</span>
                  </div>
                  <h4 className="font-semibold text-foreground">{event.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{event.location}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-secondary rounded-xl text-secondary-foreground">
              <BookOpen className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 font-display">Need Training?</h3>
              <p className="text-sm text-secondary-foreground/80 mb-4">
                Contact us about specific training requirements or to book a course.
              </p>
              <a
                href="mailto:training@cifnamibia.com"
                className="text-primary text-sm font-medium hover:underline"
              >
                training@cifnamibia.com
              </a>
            </div>

            <Link
              to="/news"
              className="inline-flex items-center gap-2 mt-6 text-primary font-medium hover:underline"
            >
              View All Events
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingEvents;
