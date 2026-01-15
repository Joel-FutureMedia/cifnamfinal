import Layout from '@/components/layout/Layout';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  return (
    <Layout>
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">Contact Us</h1>
        </div>
      </section>

      <section className="page-section bg-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6 font-display">CIF Administration</h2>
              <p className="text-muted-foreground mb-8">We're here to assist you with any inquiries about membership, training, or industry matters.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Address</h4>
                    <p className="text-muted-foreground">Corner Stein/Schwabe Str. Klein Windhoek</p>
                    <p className="text-muted-foreground">P.O. Box 1479, Windhoek, Namibia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Telephone</h4>
                    <p className="text-muted-foreground">Tel: +264 (0) 61 - 417 300 (Switchboard)</p>
                    <p className="text-muted-foreground">Tel: +264 (0) 61 - 417 302 (Direct Extension)</p>
                    <p className="text-muted-foreground">Fax: +264 (0) 61 - 224534</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground">General Manager: gm@cifnamibia.com</p>
                    <p className="text-muted-foreground">Secretary: secretary@cifnamibia.com</p>
                    <p className="text-muted-foreground">Training: training@cifnamibia.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Office Hours</h4>
                    <p className="text-muted-foreground">07:30 - 13:00 weekdays</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-display">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
                <textarea placeholder="Your Message" rows={5} className="w-full px-4 py-3 bg-card border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
                <button type="submit" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors">
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
