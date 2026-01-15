import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { Mail, Lock, User, Building2, Phone, MapPin, FileText, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const Auth = () => {
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const registerParam = searchParams.get('register');
    if (registerParam === 'true') {
      setIsLogin(false);
    }
  }, [searchParams]);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    tradingName: '',
    registrationNumber: '',
    vatNumber: '',
    contactPerson: '',
    designation: '',
    physicalAddress: '',
    postalAddress: '',
    telephone: '',
    cellphone: '',
    fax: '',
    website: '',
    businessType: '',
    membershipCategory: '',
    annualTurnover: '',
    numberOfEmployees: '',
    yearEstablished: '',
    smeRegistered: false,
    agreeTerms: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary">
        <div className="section-container relative z-10">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            {isLogin ? 'Member Portal' : 'New Member Registration'}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mt-4 font-display">
            {isLogin ? 'CIF Members Login' : 'Register Your Company'}
          </h1>
          <p className="text-xl text-secondary-foreground/80 mt-6 max-w-3xl">
            {isLogin 
              ? 'Access your member dashboard, resources, and exclusive benefits.'
              : 'Join the Construction Industries Federation of Namibia and become part of our growing community.'}
          </p>
        </div>
      </section>

      <section className="page-section bg-background">
        <div className="section-container">
          {isLogin ? (
            /* Login Form */
            <div className="max-w-md mx-auto">
              <div className="bg-card p-8 rounded-xl border border-border shadow-lg">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground font-display">Welcome Back</h2>
                  <p className="text-muted-foreground mt-2">Sign in to your member account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Enter your password"
                        className="w-full pl-10 pr-12 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-muted-foreground">
                      <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                      Remember me
                    </label>
                    <a href="#" className="text-primary hover:underline">Forgot password?</a>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors"
                  >
                    Sign In
                  </button>
                </form>

                <div className="mt-8 pt-6 border-t border-border text-center">
                  <p className="text-muted-foreground">Don't have an account?</p>
                  <button
                    onClick={() => setIsLogin(false)}
                    className="mt-3 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
                  >
                    Register Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <div className="max-w-4xl mx-auto">
              <div className="bg-card p-8 md:p-12 rounded-xl border border-border shadow-lg">
                <div className="text-center mb-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground font-display">Online Membership Application</h2>
                  <p className="text-muted-foreground mt-2">Complete the form below to apply for CIF membership</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Company Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-primary" />
                      Company Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Company Name *</label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          placeholder="Full registered company name"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Trading Name</label>
                        <input
                          type="text"
                          name="tradingName"
                          value={formData.tradingName}
                          onChange={handleInputChange}
                          placeholder="Trading name (if different)"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Registration Number *</label>
                        <input
                          type="text"
                          name="registrationNumber"
                          value={formData.registrationNumber}
                          onChange={handleInputChange}
                          placeholder="Company registration number"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">VAT Number</label>
                        <input
                          type="text"
                          name="vatNumber"
                          value={formData.vatNumber}
                          onChange={handleInputChange}
                          placeholder="VAT registration number"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Year Established *</label>
                        <input
                          type="text"
                          name="yearEstablished"
                          value={formData.yearEstablished}
                          onChange={handleInputChange}
                          placeholder="e.g., 2010"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Number of Employees *</label>
                        <input
                          type="text"
                          name="numberOfEmployees"
                          value={formData.numberOfEmployees}
                          onChange={handleInputChange}
                          placeholder="Total number of employees"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Person */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Contact Person Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Contact Person Name *</label>
                        <input
                          type="text"
                          name="contactPerson"
                          value={formData.contactPerson}
                          onChange={handleInputChange}
                          placeholder="Full name of contact person"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Designation *</label>
                        <input
                          type="text"
                          name="designation"
                          value={formData.designation}
                          onChange={handleInputChange}
                          placeholder="Position/Title"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email address"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Cellphone *</label>
                        <input
                          type="tel"
                          name="cellphone"
                          value={formData.cellphone}
                          onChange={handleInputChange}
                          placeholder="+264 81..."
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Address Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-foreground mb-2">Physical Address *</label>
                        <textarea
                          name="physicalAddress"
                          value={formData.physicalAddress}
                          onChange={handleInputChange}
                          placeholder="Street address, city, region"
                          rows={2}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-foreground mb-2">Postal Address</label>
                        <textarea
                          name="postalAddress"
                          value={formData.postalAddress}
                          onChange={handleInputChange}
                          placeholder="P.O. Box..."
                          rows={2}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Telephone</label>
                        <input
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleInputChange}
                          placeholder="+264 61..."
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Fax</label>
                        <input
                          type="tel"
                          name="fax"
                          value={formData.fax}
                          onChange={handleInputChange}
                          placeholder="+264 61..."
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-foreground mb-2">Website</label>
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          placeholder="https://www.example.com"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Membership Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      Membership Details
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Type of Business *</label>
                        <select
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        >
                          <option value="">Select business type</option>
                          <option value="building">Building Construction</option>
                          <option value="civil">Civil Engineering</option>
                          <option value="electrical">Electrical</option>
                          <option value="plumbing">Plumbing</option>
                          <option value="supplier">Material Supplier</option>
                          <option value="professional">Professional Services</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Membership Category *</label>
                        <select
                          name="membershipCategory"
                          value={formData.membershipCategory}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        >
                          <option value="">Select category</option>
                          <option value="contracting">Contracting Member</option>
                          <option value="trade">Trade Member</option>
                          <option value="affiliated">Affiliated Member</option>
                          <option value="sme">SME Member</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Annual Turnover (N$) *</label>
                        <select
                          name="annualTurnover"
                          value={formData.annualTurnover}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        >
                          <option value="">Select turnover range</option>
                          <option value="under2m">Under 2 million</option>
                          <option value="2-5m">2 - 5 million</option>
                          <option value="5-10m">5 - 10 million</option>
                          <option value="10-20m">10 - 20 million</option>
                          <option value="20-50m">20 - 50 million</option>
                          <option value="50-100m">50 - 100 million</option>
                          <option value="100-200m">100 - 200 million</option>
                          <option value="over200m">Over 200 million</option>
                        </select>
                      </div>
                      <div className="flex items-center">
                        <label className="flex items-center gap-3 text-foreground cursor-pointer">
                          <input
                            type="checkbox"
                            name="smeRegistered"
                            checked={formData.smeRegistered}
                            onChange={handleInputChange}
                            className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                          />
                          <span className="text-sm">Registered as SME with MTI</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Account Credentials */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border flex items-center gap-2">
                      <Lock className="w-5 h-5 text-primary" />
                      Account Credentials
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Password *</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Create a password"
                            className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground pr-12"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Minimum 8 characters</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Confirm Password *</label>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          placeholder="Confirm your password"
                          className="w-full px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="bg-muted p-6 rounded-lg">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-border text-primary focus:ring-primary mt-0.5"
                        required
                      />
                      <span className="text-sm text-muted-foreground">
                        I agree to the CIF Membership Terms and Conditions and the Code of Conduct. I understand that my application will be reviewed by the Executive Committee and I will be contacted regarding the outcome.
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-secondary transition-colors"
                    >
                      Submit Application
                    </button>
                    <button
                      type="button"
                      className="px-8 py-4 bg-muted text-foreground font-semibold rounded-md hover:bg-muted/80 transition-colors"
                    >
                      Save as Draft
                    </button>
                  </div>
                </form>

                <div className="mt-8 pt-6 border-t border-border text-center">
                  <p className="text-muted-foreground">Already have an account?</p>
                  <button
                    onClick={() => setIsLogin(true)}
                    className="mt-3 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
                  >
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Auth;
