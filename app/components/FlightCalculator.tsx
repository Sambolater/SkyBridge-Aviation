'use client';

import { useState } from 'react';
import { Plane, Clock, Users, DollarSign } from 'lucide-react';

// Popular routes with estimated data
const POPULAR_ROUTES = [
  { from: 'New York', to: 'Miami', distance: 1090, lightJet: 15000, midsize: 22000, heavy: 35000, time: '2h 45m' },
  { from: 'Los Angeles', to: 'Las Vegas', distance: 230, lightJet: 8500, midsize: 12000, heavy: 18000, time: '55m' },
  { from: 'London', to: 'Paris', distance: 215, lightJet: 9000, midsize: 14000, heavy: 22000, time: '50m' },
  { from: 'New York', to: 'London', distance: 3450, lightJet: null, midsize: null, heavy: 95000, time: '7h 15m' },
  { from: 'Miami', to: 'Nassau', distance: 185, lightJet: 7500, midsize: 11000, heavy: 16000, time: '45m' },
  { from: 'Chicago', to: 'Aspen', distance: 920, lightJet: 14000, midsize: 20000, heavy: 32000, time: '2h 20m' },
];

const AIRCRAFT_CATEGORIES = [
  { name: 'Light Jet', passengers: '4-7', examples: 'Citation CJ3, Phenom 300', baseRate: 3500 },
  { name: 'Midsize Jet', passengers: '7-9', examples: 'Citation XLS, Hawker 800', baseRate: 4800 },
  { name: 'Heavy Jet', passengers: '10-16', examples: 'Challenger 604, Gulfstream G450', baseRate: 7500 },
];

export default function FlightCalculator() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [passengers, setPassengers] = useState(4);
  const [selectedRoute, setSelectedRoute] = useState<typeof POPULAR_ROUTES[0] | null>(null);

  const findRoute = () => {
    const route = POPULAR_ROUTES.find(
      r => r.from.toLowerCase().includes(from.toLowerCase()) && 
           r.to.toLowerCase().includes(to.toLowerCase())
    );
    setSelectedRoute(route || null);
  };

  const getRecommendedCategory = () => {
    if (passengers <= 6) return 'Light Jet';
    if (passengers <= 9) return 'Midsize Jet';
    return 'Heavy Jet';
  };

  return (
    <section className="py-20 bg-navy-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Flight Estimator</p>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-white mb-4">
            Instant Charter Estimates
          </h2>
          <p className="text-navy-300 max-w-2xl mx-auto">
            Get ballpark pricing for popular routes. Final quotes depend on aircraft availability, date, and specific requirements.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Calculator Form */}
          <div className="bg-navy-900/80 border border-navy-700 p-8 mb-8">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm text-navy-300 mb-2">From</label>
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="e.g. New York"
                  className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:border-gold-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-navy-300 mb-2">To</label>
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="e.g. Miami"
                  className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white placeholder:text-navy-500 focus:border-gold-500 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-navy-300 mb-2">Passengers</label>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value))}
                  className="w-full bg-navy-800 border border-navy-700 px-4 py-3 text-white focus:border-gold-500 outline-none transition-colors"
                >
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={findRoute}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-6 py-3 transition-colors"
                >
                  Get Estimate
                </button>
              </div>
            </div>

            {/* Results */}
            {selectedRoute ? (
              <div className="border-t border-navy-700 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Plane className="w-5 h-5 text-gold-400" />
                    <span className="text-xl font-semibold">{selectedRoute.from} → {selectedRoute.to}</span>
                  </div>
                  <div className="flex items-center gap-2 text-navy-300">
                    <Clock className="w-4 h-4" />
                    <span>{selectedRoute.time}</span>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {AIRCRAFT_CATEGORIES.map((cat) => {
                    const price = cat.name === 'Light Jet' ? selectedRoute.lightJet :
                                  cat.name === 'Midsize Jet' ? selectedRoute.midsize :
                                  selectedRoute.heavy;
                    const isRecommended = cat.name === getRecommendedCategory();
                    
                    return (
                      <div 
                        key={cat.name}
                        className={`p-5 border ${isRecommended ? 'border-gold-500 bg-gold-500/5' : 'border-navy-700'}`}
                      >
                        {isRecommended && (
                          <span className="text-xs text-gold-400 font-medium mb-2 block">RECOMMENDED</span>
                        )}
                        <h4 className="font-semibold mb-1">{cat.name}</h4>
                        <p className="text-sm text-navy-400 mb-3">{cat.passengers} passengers</p>
                        {price ? (
                          <p className="text-2xl font-display text-gold-400">
                            ${price.toLocaleString()}
                            <span className="text-sm text-navy-400 ml-1">est.</span>
                          </p>
                        ) : (
                          <p className="text-sm text-navy-500">Range not available</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                <p className="text-xs text-navy-500 mt-4 text-center">
                  *Estimates based on typical market rates. Actual pricing varies by date, aircraft availability, and operator. 
                  Request a personalized quote for accurate pricing.
                </p>
              </div>
            ) : from && to ? (
              <div className="border-t border-navy-700 pt-6 text-center">
                <p className="text-navy-400 mb-4">Route not in our quick-estimate database.</p>
                <a href="#quote" className="text-gold-400 hover:text-gold-300">
                  Request a custom quote →
                </a>
              </div>
            ) : null}
          </div>

          {/* Popular Routes Quick Select */}
          <div>
            <h3 className="text-sm uppercase tracking-wider text-navy-400 mb-4">Popular Routes</h3>
            <div className="grid md:grid-cols-3 gap-3">
              {POPULAR_ROUTES.slice(0, 6).map((route, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setFrom(route.from);
                    setTo(route.to);
                    setSelectedRoute(route);
                  }}
                  className="text-left p-4 bg-navy-900/50 border border-navy-700 hover:border-gold-500/50 transition-colors"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <span>{route.from}</span>
                    <span className="text-gold-400">→</span>
                    <span>{route.to}</span>
                  </div>
                  <p className="text-xs text-navy-500 mt-1">{route.time} flight time</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
