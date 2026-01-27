'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Users, Gauge, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

const FLEET_DATA = [
  {
    category: 'Light Jets',
    description: 'Perfect for short trips with small groups',
    aircraft: [
      {
        name: 'Citation CJ3+',
        image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800',
        passengers: '6-7',
        range: '2,040 nm',
        speed: '478 mph',
        features: ['Wi-Fi Available', 'Enclosed Lavatory', 'Full Refreshment Center'],
      },
      {
        name: 'Phenom 300E',
        image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800',
        passengers: '7-8',
        range: '2,010 nm',
        speed: '521 mph',
        features: ['Best-in-Class Speed', 'Single-Pilot Certified', 'Premium Interior'],
      },
    ],
  },
  {
    category: 'Midsize Jets',
    description: 'Balance of range, speed and comfort',
    aircraft: [
      {
        name: 'Citation XLS+',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        passengers: '8-9',
        range: '2,100 nm',
        speed: '507 mph',
        features: ['Stand-up Cabin', 'External Baggage', 'Excellent Short Field Performance'],
      },
      {
        name: 'Hawker 900XP',
        image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?w=800',
        passengers: '8-9',
        range: '2,930 nm',
        speed: '542 mph',
        features: ['Spacious Cabin', 'Full Galley', 'Proven Reliability'],
      },
    ],
  },
  {
    category: 'Heavy Jets',
    description: 'Maximum range and luxury for larger groups',
    aircraft: [
      {
        name: 'Challenger 650',
        image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800',
        passengers: '10-12',
        range: '4,000 nm',
        speed: '541 mph',
        features: ['Widebody Cabin', 'Full Galley', 'Satellite Phone'],
      },
      {
        name: 'Gulfstream G450',
        image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=800',
        passengers: '12-14',
        range: '4,350 nm',
        speed: '585 mph',
        features: ['PlaneView Cockpit', 'Advanced Sound Suppression', 'Multiple Living Areas'],
      },
    ],
  },
  {
    category: 'Ultra Long Range',
    description: 'Non-stop intercontinental capability',
    aircraft: [
      {
        name: 'Global 6000',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
        passengers: '13-17',
        range: '6,000 nm',
        speed: '590 mph',
        features: ['Three Cabin Zones', 'Full Crew Rest', 'HD Entertainment'],
      },
      {
        name: 'Gulfstream G650',
        image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800',
        passengers: '14-19',
        range: '7,000 nm',
        speed: '610 mph',
        features: ['Tallest & Widest Cabin', 'Lowest Cabin Altitude', '100% Fresh Air'],
      },
    ],
  },
];

export default function FleetGallery() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeAircraft, setActiveAircraft] = useState(0);

  const currentCategory = FLEET_DATA[activeCategory];
  const currentAircraft = currentCategory.aircraft[activeAircraft];

  return (
    <section className="py-20 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold-400 text-sm uppercase tracking-[0.3em] mb-4">Fleet Gallery</p>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-white mb-4">
            Explore Our Aircraft
          </h2>
          <p className="text-navy-300 max-w-2xl mx-auto">
            From nimble light jets to intercontinental flagships, discover the aircraft that matches your mission.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FLEET_DATA.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => { setActiveCategory(i); setActiveAircraft(0); }}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                activeCategory === i 
                  ? 'bg-gold-500 text-navy-900' 
                  : 'bg-navy-800 text-navy-300 hover:text-white'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Aircraft Display */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative aspect-[16/10] bg-navy-900 overflow-hidden">
            <Image
              src={currentAircraft.image}
              alt={currentAircraft.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
            
            {/* Navigation */}
            {currentCategory.aircraft.length > 1 && (
              <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                <button
                  onClick={() => setActiveAircraft(prev => prev === 0 ? currentCategory.aircraft.length - 1 : prev - 1)}
                  className="p-2 bg-navy-900/80 hover:bg-navy-800 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  {currentCategory.aircraft.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveAircraft(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        activeAircraft === i ? 'bg-gold-400' : 'bg-navy-600'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setActiveAircraft(prev => prev === currentCategory.aircraft.length - 1 ? 0 : prev + 1)}
                  className="p-2 bg-navy-900/80 hover:bg-navy-800 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <span className="text-gold-400 text-sm uppercase tracking-wider">{currentCategory.category}</span>
            <h3 className="text-3xl font-display font-semibold mt-2 mb-4">{currentAircraft.name}</h3>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-navy-800/50 p-4 border border-navy-700">
                <Users className="w-5 h-5 text-gold-400 mb-2" />
                <p className="text-sm text-navy-400">Passengers</p>
                <p className="text-lg font-semibold">{currentAircraft.passengers}</p>
              </div>
              <div className="bg-navy-800/50 p-4 border border-navy-700">
                <MapPin className="w-5 h-5 text-gold-400 mb-2" />
                <p className="text-sm text-navy-400">Range</p>
                <p className="text-lg font-semibold">{currentAircraft.range}</p>
              </div>
              <div className="bg-navy-800/50 p-4 border border-navy-700">
                <Gauge className="w-5 h-5 text-gold-400 mb-2" />
                <p className="text-sm text-navy-400">Max Speed</p>
                <p className="text-lg font-semibold">{currentAircraft.speed}</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-sm uppercase tracking-wider text-navy-400 mb-3">Key Features</h4>
              <div className="flex flex-wrap gap-2">
                {currentAircraft.features.map((feature, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-navy-800 border border-navy-700 text-sm text-navy-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <a 
              href="#quote"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-6 py-3 transition-colors"
            >
              Request Quote for {currentAircraft.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
