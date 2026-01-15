import Layout from '@/components/layout/Layout';
import { Calendar, MapPin, Download, ExternalLink } from 'lucide-react';

const holidays = [
  { date: '1 January 2025', day: 'Wednesday', name: 'New Years Day' },
  { date: '21 March 2025', day: 'Friday', name: 'Independence Day' },
  { date: '18 April 2025', day: 'Friday', name: 'Good Friday' },
  { date: '21 April 2025', day: 'Monday', name: 'Easter Monday' },
  { date: '1 May 2025', day: 'Thursday', name: 'Workers Day' },
  { date: '4 May 2025', day: 'Sunday', name: 'Cassinga Day' },
  { date: '25 May 2025', day: 'Sunday', name: 'Africa Day' },
  { date: '28 May 2025', day: 'Wednesday', name: 'Genocide Remembrance Day' },
  { date: '29 May 2025', day: 'Thursday', name: 'Ascension Day' },
  { date: '26 August 2025', day: 'Tuesday', name: 'Heroes\' Day' },
  { date: '25 December 2025', day: 'Thursday', name: 'Christmas Day' },
  { date: '26 December 2025', day: 'Friday', name: 'Family Day' },
];

const events = [
  { title: 'Otavi Investment EXPO & Festival', date: '24-26 April', location: 'Otavi', type: 'Business' },
  { title: 'Rehoboth EXPO "The Gathering"', date: '25-27 April', location: 'Rehoboth', type: 'Business' },
  { title: 'Oshakati Totem EXPO', date: '24 May - 1 June', location: 'Oshakati', type: 'Government' },
];

const resources = [
  { name: 'CIF Newsletters', type: 'PDF' },
  { name: 'Leave Pay 2025-2026', type: 'PDF' },
  { name: 'CIF Constitution', type: 'PDF' },
  { name: 'Course Price List 2025', type: 'PDF' },
  { name: 'CIF Press Releases', type: 'PDF' },
  { name: 'Tender Information', type: 'PDF' },
  { name: 'Pension Fund Information', type: 'PDF' },
];

const News = () => {
  return (
    <Layout>
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">News & Events</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            Stay Informed
          </h1>
        </div>
      </section>

      {/* Public Holidays */}
      <section className="page-section bg-background">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-foreground mb-8 font-display">Namibia Public Holidays 2025</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {holidays.map((holiday, index) => (
              <div key={index} className="bg-card p-4 rounded-lg border border-border flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{holiday.name}</p>
                  <p className="text-sm text-muted-foreground">{holiday.date} • {holiday.day}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="page-section bg-muted">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-foreground mb-8 font-display">Events & Exhibitions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <div key={index} className="bg-card p-6 rounded-xl border border-border">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">{event.type}</span>
                <h3 className="text-lg font-semibold text-foreground mt-4 mb-2 font-display">{event.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" /> {event.date}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-4 h-4" /> {event.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="page-section bg-background">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-foreground mb-8 font-display">Downloads & Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((resource, index) => (
              <button key={index} className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:bg-muted transition-colors group">
                <span className="font-medium text-foreground">{resource.name}</span>
                <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;
