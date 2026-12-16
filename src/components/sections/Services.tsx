import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BatteryCharging,
  Zap,
  Cpu,
  Sun,
  Car,
  Bike,
  Wind,
  Droplets,
} from 'lucide-react';
import { siteData, type ServiceItem } from '../../data/siteData';

import svcInverter from '../../assets/images/hero-1.jpg';
import svcBattery from '../../assets/images/pic1 (2).jpeg';
import svcLithium from '../../assets/service-lithium.jpg';
import svcSolar from '../../assets/images/hero-3.jpg';
import svcCarBattery from '../../assets/images/hero-2.jpg';
import svcBikeBattery from '../../assets/service-bike.jpg';
import svcChimney from '../../assets/service-chimney.jpg';
import svcPurifier from '../../assets/service-purifier.jpg';

const SERVICE_IMAGES: Record<string, string> = {
  inverter: svcInverter,
  battery: svcBattery,
  'lithium-inverter': svcLithium,
  solar: svcSolar,
  'car-battery': svcCarBattery,
  'bike-battery': svcBikeBattery,
  'kitchen-chimney': svcChimney,
  'water-purifier': svcPurifier,
};

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<ServiceItem['iconName'], React.ReactNode> = {
  BatteryCharging: <BatteryCharging className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Sun: <Sun className="w-6 h-6" />,
  Car: <Car className="w-6 h-6" />,
  Bike: <Bike className="w-6 h-6" />,
  Wind: <Wind className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />,
};

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F1F5F9] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-sky-600 mb-3">
            Products &amp; Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            All Products Sale &amp; Service
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            From reliable home inverters and lithium power backups to solar systems, automotive batteries, kitchen chimneys, and RO water purifiers.
          </p>
        </div>

        {/* Animated Border Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteData.services.map((service) => (
            <div key={service.id} className="service-card-item animated-border-card">
              <div className="animated-border-card-inner overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={SERVICE_IMAGES[service.id]}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0A1628]/85 text-amber-300 border border-amber-400/30 backdrop-blur-sm">
                      {service.badge}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200/80 flex items-center justify-center text-sky-600 shrink-0">
                        {iconMap[service.iconName]}
                      </div>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          {service.category}
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900 leading-tight">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="m-6 mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={siteData.phoneHref}
                    className="text-xs font-bold text-sky-600 hover:text-amber-600 transition-colors"
                  >
                    Enquire Now &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
