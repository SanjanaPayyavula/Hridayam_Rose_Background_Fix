import React, { useState } from 'react';
import { GoogleIcon } from './GoogleIcon';
import { CLASSROOM_CENTERS } from '../data/itvedantData';

interface ClassroomCentersViewProps {
  onRequestCallback: (centerInterest?: string) => void;
}

export const ClassroomCentersView: React.FC<ClassroomCentersViewProps> = ({ onRequestCallback }) => {
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const cities = ['All', 'Mumbai / Thane', 'Mumbai', 'Navi Mumbai', 'Pune', 'Nagpur'];

  const filteredCenters =
    selectedCity === 'All'
      ? CLASSROOM_CENTERS
      : CLASSROOM_CENTERS.filter((c) => c.city.includes(selectedCity) || selectedCity.includes(c.city));

  return (
    <div className="space-y-16 pb-20 relative z-10 text-[#8B2E3E]">
      {/* Hero Section */}
      <section className="pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto frame-sparkle-blue rounded-3xl p-8 sm:p-12 relative overflow-hidden text-center space-y-4 text-white">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#C69E99]">
            State-of-the-Art Indian Physical Classrooms &amp; Live Online Labs
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white">
            Hridayam by Belvo Campus Locations
          </h1>

          <p className="text-[#EBDDD9] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Experience high-performance computing labs, 1-on-1 mentor guidance, and daily interactive practice across Mumbai, Thane, Pune, Nagpur, or Pan-India live online cohorts.
          </p>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => onRequestCallback('Campus Visit Booking')}
              className="px-7 py-3 rounded-xl bg-white text-[#40141F] hover:bg-[#F0E3E0] text-xs font-extrabold uppercase tracking-wider shadow-xl cursor-pointer flex items-center gap-2"
            >
              <GoogleIcon name="calendar_month" size={16} />
              Book a Free Campus Tour &amp; Demo
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs by City */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selectedCity === city
                  ? 'btn-blue-primary text-white shadow-md border-2 border-white'
                  : 'glass-card text-[#8B2E3E] hover:border-[#9F4657] border-2 border-white shadow-xs'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Centers Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCenters.map((center) => (
            <div
              key={center.id}
              className="glass-card rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#9F4657] transition-all flex flex-col justify-between group border-2 border-white text-[#8B2E3E]"
            >
              <div>
                {/* Center Image */}
                <div className="h-52 bg-slate-900 relative overflow-hidden">
                  <img
                    src={center.imageUrl}
                    alt={center.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {center.isHeadOffice && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-[#8B2E3E] to-[#9F4657] text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-md shadow-md border border-white">
                      Headquarters &amp; Placement Hub
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-black/75 text-white font-semibold text-xs px-2.5 py-1 rounded-md backdrop-blur-md border border-white/40">
                    {center.city}
                  </span>
                </div>

                {/* Center Details */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-bold text-[#8B2E3E] text-lg group-hover:text-[#9F4657] transition-colors leading-snug">
                      {center.name}
                    </h3>
                    <p className="text-xs text-[#8B2E3E]/80 mt-1 leading-relaxed font-medium">
                      {center.address}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-[#8B2E3E] bg-[#EBDDD9]/40 p-3.5 rounded-2xl border border-[#B98983]/30">
                    <div className="flex items-start gap-2">
                      <GoogleIcon name="near_me" size={16} className="text-[#9F4657] shrink-0 mt-0.5" />
                      <div>
                        <strong>Metro / Transit:</strong> {center.metroStation}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <GoogleIcon name="schedule" size={16} className="text-[#9F4657] shrink-0 mt-0.5" />
                      <div>
                        <strong>Hours:</strong> {center.timing}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <GoogleIcon name="call" size={16} className="text-[#9F4657] shrink-0 mt-0.5" />
                      <div>
                        <strong>Counselor Desk:</strong> {center.contactNumber}
                      </div>
                    </div>
                  </div>

                  {/* Campus Features / Amenities */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase text-[#9F4657] tracking-wider">
                      Campus Amenities
                    </span>
                    <div className="grid grid-cols-1 gap-1 text-xs text-[#8B2E3E]/85">
                      {center.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <GoogleIcon name="check_circle" size={14} className="text-[#9F4657] shrink-0" filled />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2">
                <button
                  onClick={() => onRequestCallback(`Campus Visit: ${center.name}`)}
                  className="w-full py-3 rounded-xl btn-blue-primary font-bold text-xs uppercase tracking-wider text-white shadow-md flex items-center justify-center gap-1.5 cursor-pointer border border-white"
                >
                  <GoogleIcon name="calendar_month" size={16} />
                  Book Campus Visit &amp; Demo
                </button>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(center.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl border-2 border-white hover:border-[#9F4657] text-[#8B2E3E] text-xs font-semibold text-center block transition-colors bg-white/90 hover:bg-[#EBDDD9] shadow-xs"
                >
                  Get Directions on Google Maps ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
