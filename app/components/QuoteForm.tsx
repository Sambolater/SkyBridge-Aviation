'use client';

import { useState, FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';

const AFFILIATE_LINK = 'https://villiersjets.com/?aff=skybridge';

export default function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      // Capture lead first
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'SkyBridge Aviation' }),
      });
    } catch (error) {
      // Don't block the redirect if lead capture fails
      console.error('Lead capture failed:', error);
    }
    
    // Build query string for affiliate
    const params = new URLSearchParams();
    Object.entries(data).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    
    // Redirect to affiliate
    window.location.href = `${AFFILIATE_LINK}&${params.toString()}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
      
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="btn-primary w-full disabled:opacity-50"
      >
        {isSubmitting ? 'Processing...' : 'Get My Free Quote'} 
        {!isSubmitting && <ArrowRight className="ml-2 w-4 h-4" />}
      </button>
      
      <p className="text-xs text-navy-500 text-center">
        By submitting, you agree to receive quotes from our partner operators. 
        Your information is secure and will never be sold.
      </p>
    </form>
  );
}
