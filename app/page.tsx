import Image from 'next/image';
import { Plane, Clock, Shield, Globe, Users, Zap, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

// Affiliate links
const AFFILIATE_LINKS = {
  villiers: 'https://villiersjets.com/?aff=skybridge', // Replace with actual affiliate link
  jetsPartners: 'https://jetsandpartners.com/?ref=skybridge', // Replace with actual affiliate link
};

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-navy-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <Plane className="w-8 h-8 text-gold-400" />
              <span className="font-display text-2xl font-semibold">SkyBridge</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm text-navy-300 hover:text-white transition-colors">Services</a>
              <a href="#fleet" className="text-sm text-navy-300 hover:text-white transition-colors">Fleet Access</a>
              <a href="#empty-legs" className="text-sm text-navy-300 hover:text-white transition-colors">Empty Legs</a>
              <a href="#quote" className="btn-primary text-xs">Get Quote</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2070"
            alt="Private jet interior"
            fill
            className="object-cover"
            priority
          />
          <div className="hero-gradient absolute inset-0" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-4xl">
            <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-6 font-medium">
              Private Aviation Redefined
            </p>
            <h1 className="section-heading text-white mb-6">
              Your Journey Begins<br />
              <span className="text-gradient-gold">Above the Clouds</span>
            </h1>
            <p className="text-xl md:text-2xl text-navy-200 mb-10 max-w-2xl leading-relaxed">
              Access 10,000+ aircraft worldwide. Compare quotes from leading operators. 
              Experience private aviation the way it should be—effortless.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#quote" className="btn-primary">
                Request a Quote <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <a href="#empty-legs" className="btn-secondary">
                View Empty Legs
              </a>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-navy-700/50 pt-8">
              <div>
                <p className="text-3xl md:text-4xl font-display font-semibold text-gold-400">10,000+</p>
                <p className="text-sm text-navy-400 mt-1">Aircraft Worldwide</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-display font-semibold text-gold-400">24/7</p>
                <p className="text-sm text-navy-400 mt-1">Concierge Support</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-display font-semibold text-gold-400">75%</p>
                <p className="text-sm text-navy-400 mt-1">Empty Leg Savings</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-navy-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gold-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section id="services" className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Why SkyBridge</p>
            <h2 className="section-heading text-white mb-6">
              Excellence in Every Detail
            </h2>
            <p className="section-subheading mx-auto">
              We connect discerning travelers with the world's finest private aircraft, 
              ensuring an unparalleled experience from inquiry to arrival.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: 'Global Fleet Access',
                description: 'Instant access to over 10,000 vetted aircraft across 5,000+ airports worldwide. From light jets to ultra-long-range, find your perfect match.',
              },
              {
                icon: Zap,
                title: 'Instant Quote Comparison',
                description: 'Receive competitive quotes from multiple operators within minutes. Transparent pricing with no hidden fees or surprises.',
              },
              {
                icon: Clock,
                title: '24/7 Concierge',
                description: 'Your dedicated aviation advisor, available around the clock. From ground transport to in-flight catering, we handle every detail.',
              },
              {
                icon: Shield,
                title: 'Safety First',
                description: 'Every aircraft and operator is thoroughly vetted. ARGUS Platinum and Wyvern Wingman certified operators only.',
              },
              {
                icon: Users,
                title: 'White Glove Service',
                description: 'Bespoke travel arrangements tailored to your preferences. Pets, special requests, last-minute changes—we make it happen.',
              },
              {
                icon: Plane,
                title: 'Empty Leg Deals',
                description: 'Save up to 75% on one-way flights. Access exclusive empty leg inventory with flexible booking options.',
              },
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-navy-800/50 border border-navy-700/50 p-8 hover:border-gold-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                  <item.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-navy-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet" className="py-24 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Fleet Access</p>
              <h2 className="section-heading text-white mb-6">
                Every Aircraft.<br />Every Journey.
              </h2>
              <p className="text-navy-300 text-lg mb-8 leading-relaxed">
                From turboprops for regional hops to ultra-long-range jets for intercontinental 
                travel, our network provides access to the perfect aircraft for any mission.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  { type: 'Light Jets', range: 'Up to 2,000 nm', passengers: '6-8 passengers' },
                  { type: 'Midsize Jets', range: 'Up to 3,000 nm', passengers: '8-9 passengers' },
                  { type: 'Super Midsize', range: 'Up to 4,000 nm', passengers: '9-12 passengers' },
                  { type: 'Heavy Jets', range: 'Up to 6,000 nm', passengers: '12-16 passengers' },
                  { type: 'Ultra Long Range', range: '7,500+ nm', passengers: '14-19 passengers' },
                ].map((jet, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-navy-800">
                    <span className="font-medium">{jet.type}</span>
                    <div className="flex gap-8 text-sm text-navy-400">
                      <span>{jet.range}</span>
                      <span>{jet.passengers}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <a 
                href={AFFILIATE_LINKS.villiers} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Explore Aircraft <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
            
            <div className="relative h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=2069"
                alt="Private jet exterior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Empty Legs Section */}
      <section id="empty-legs" className="py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Smart Flying</p>
            <h2 className="section-heading text-white mb-6">
              Empty Leg Opportunities
            </h2>
            <p className="section-subheading mx-auto">
              When aircraft reposition without passengers, you save up to 75%. 
              Flexible travelers unlock extraordinary value.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { from: 'New York', to: 'Miami', aircraft: 'Citation XLS', savings: '65%', date: 'Flexible' },
              { from: 'Los Angeles', to: 'Las Vegas', aircraft: 'Phenom 300', savings: '70%', date: 'Flexible' },
              { from: 'London', to: 'Nice', aircraft: 'Challenger 350', savings: '60%', date: 'Flexible' },
              { from: 'Dubai', to: 'Geneva', aircraft: 'Global 6000', savings: '55%', date: 'Flexible' },
              { from: 'Chicago', to: 'Aspen', aircraft: 'Citation Latitude', savings: '65%', date: 'Flexible' },
              { from: 'Paris', to: 'Ibiza', aircraft: 'Learjet 75', savings: '75%', date: 'Flexible' },
            ].map((leg, index) => (
              <a 
                key={index}
                href={AFFILIATE_LINKS.jetsPartners}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-navy-800/50 border border-navy-700/50 p-6 hover:border-gold-500/50 transition-all duration-300 group cursor-pointer block"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-gold-400 bg-gold-500/10 px-3 py-1">
                    Save {leg.savings}
                  </span>
                  <span className="text-xs text-navy-400">{leg.date}</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-display text-lg font-semibold">{leg.from}</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                  <span className="font-display text-lg font-semibold">{leg.to}</span>
                </div>
                <p className="text-sm text-navy-400">{leg.aircraft}</p>
              </a>
            ))}
          </div>
          
          <div className="text-center">
            <a 
              href={AFFILIATE_LINKS.villiers}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View All Empty Legs <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-24 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074"
            alt="Aviation background"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Start Your Journey</p>
              <h2 className="section-heading text-white mb-6">
                Request Your<br />
                <span className="text-gradient-gold">Personalized Quote</span>
              </h2>
              <p className="text-navy-300 text-lg mb-8 leading-relaxed">
                Tell us about your travel needs and receive competitive quotes from 
                vetted operators within minutes. No obligation, complete privacy.
              </p>
              
              <div className="space-y-4">
                {[
                  'Quotes from multiple operators',
                  'Best price guarantee',
                  'No booking fees',
                  'Flexible cancellation options',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-gold-400" />
                    </div>
                    <span className="text-navy-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-navy-900/90 backdrop-blur-sm border border-navy-700/50 p-8 lg:p-10">
              <form 
                action={AFFILIATE_LINKS.villiers}
                method="GET"
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">First Name</label>
                    <input 
                      type="text" 
                      name="firstName"
                      required
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">Last Name</label>
                    <input 
                      type="text"
                      name="lastName"
                      required
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Email</label>
                  <input 
                    type="email"
                    name="email"
                    required
                    className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Phone</label>
                  <input 
                    type="tel"
                    name="phone"
                    className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">Departure City</label>
                    <input 
                      type="text"
                      name="departure"
                      required
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">Destination</label>
                    <input 
                      type="text"
                      name="destination"
                      required
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="London"
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">Travel Date</label>
                    <input 
                      type="date"
                      name="date"
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-300 mb-2">Passengers</label>
                    <select 
                      name="passengers"
                      className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map((num) => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Additional Details</label>
                  <textarea 
                    name="details"
                    rows={3}
                    className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    placeholder="Tell us about your trip requirements..."
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full">
                  Get My Free Quote <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                
                <p className="text-xs text-navy-500 text-center">
                  By submitting, you agree to receive quotes from our partner operators. 
                  Your information is secure and will never be sold.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 bg-navy-900 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-navy-500 uppercase tracking-wider mb-8">
            Trusted by Discerning Travelers Worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            <span className="font-display text-xl text-navy-400">ARGUS Certified</span>
            <span className="font-display text-xl text-navy-400">Wyvern Wingman</span>
            <span className="font-display text-xl text-navy-400">IS-BAO Registered</span>
            <span className="font-display text-xl text-navy-400">NBAA Member</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-navy-950 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Plane className="w-8 h-8 text-gold-400" />
                <span className="font-display text-2xl font-semibold">SkyBridge</span>
              </div>
              <p className="text-navy-400 mb-6 max-w-md">
                Connecting discerning travelers with the world's finest private aircraft. 
                Your journey above the clouds begins here.
              </p>
              <div className="flex gap-4">
                <a 
                  href={AFFILIATE_LINKS.villiers}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gold-400 hover:text-gold-300 transition-colors"
                >
                  Partner: Villiers Jets
                </a>
                <a 
                  href={AFFILIATE_LINKS.jetsPartners}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gold-400 hover:text-gold-300 transition-colors"
                >
                  Partner: Jets & Partners
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-navy-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#fleet" className="text-navy-400 hover:text-white transition-colors">Fleet Access</a></li>
                <li><a href="#empty-legs" className="text-navy-400 hover:text-white transition-colors">Empty Legs</a></li>
                <li><a href="#quote" className="text-navy-400 hover:text-white transition-colors">Get Quote</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-navy-400">
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>+1 (888) SKY-BRIDGE</span>
                </li>
                <li className="flex items-center gap-2 text-navy-400">
                  <Mail className="w-4 h-4 text-gold-400" />
                  <span>charter@skybridgeaviation.com</span>
                </li>
                <li className="flex items-center gap-2 text-navy-400">
                  <MapPin className="w-4 h-4 text-gold-400" />
                  <span>Available Worldwide, 24/7</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-navy-500">
              © {new Date().getFullYear()} SkyBridge Aviation. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-navy-500">
              {/* TODO: NEEDS PRIVACY PAGE - Create /privacy route */}
              <span className="cursor-default">Privacy Policy</span>
              {/* TODO: NEEDS TERMS PAGE - Create /terms route */}
              <span className="cursor-default">Terms of Service</span>
              {/* TODO: NEEDS COOKIE PAGE - Create /cookies route */}
              <span className="cursor-default">Cookie Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
