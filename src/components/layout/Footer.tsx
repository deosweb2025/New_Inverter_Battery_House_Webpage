import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { BrandLogo } from '../common/BrandLogo';
import { InteractiveDotsBg } from '../common/InteractiveDotsBg';

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0A1628] border-t border-sky-900/50">
      {/* Best Animated Background Effect: Interactive Dots + Texture + Ambient Glow */}
      <InteractiveDotsBg />
      <div className="absolute inset-0 footer-animated-texture opacity-40 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-sky-900/50">
          {/* Business Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-10 w-10" />
              <div>
                <h3 className="font-display font-bold text-white text-base">
                  {siteData.businessName}
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  Proprietor: {siteData.ownerName}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Battery, Inverter, Lithium Inverter, Solar, Car &amp; Bike Battery, Kitchen Chimney &amp; Water Purifier — All Products Sale &amp; Service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Contact Details
            </h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{siteData.address.full}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <a href={siteData.phoneHref} className="hover:text-amber-400 transition-colors">
                +91 {siteData.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a
                href={siteData.emailHref}
                className="hover:text-amber-400 transition-colors break-all"
              >
                {siteData.email}
              </a>
            </p>
          </div>
        </div>

        {/* Lower Footer Text: Center-Aligned, No "All rights reserved" text */}
        <div className="pt-8 text-center text-sm text-slate-300">
          <p className="text-center">
            {siteData.businessName} &bull; Designed &amp; Developed by
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
