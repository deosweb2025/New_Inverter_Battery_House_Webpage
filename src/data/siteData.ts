export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  badge: string;
  iconName:
    | 'BatteryCharging'
    | 'Zap'
    | 'Cpu'
    | 'Sun'
    | 'Car'
    | 'Bike'
    | 'Wind'
    | 'Droplets';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const siteData = {
  businessName: 'NEW INVERTER BATTERY HOUSE',
  shortName: 'NIBH',
  ownerName: 'Debasish Malangi',
  tagline: 'Complete Power Backup, Solar & Home Appliance Solutions',
  phone: '9830918010',
  phoneHref: 'tel:+919830918010',
  whatsappHref: 'https://wa.me/919830918010',
  email: 'debasishmalangi444@gmail.com',
  emailHref: 'mailto:debasishmalangi444@gmail.com',
  address: {
    line1: 'Michel Nagar, Plot No 234, Kolkata',
    landmark: 'Landmark - Michel Nagar Shiksha Niketan High School',
    district: 'North 24 Parganas, West Bengal',
    pincode: '700133',
    full: 'Michel Nagar, Plot No 234, Kolkata (Landmark - Michel Nagar Shiksha Niketan High School), North 24 Parganas, West Bengal, 700133',
  },
  // Exact 5 sections in Navbar as requested
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ] as NavLinkItem[],
  hero: {
    badge: 'Sales & Service • Michel Nagar, Kolkata',
    headline: 'Uninterrupted Power & Modern Home Essentials',
    subheadline:
      'Your trusted destination for Inverters, Lithium Inverters, Tubular & Automotive Batteries, Solar Systems, Kitchen Chimneys, and Water Purifiers — complete sales and expert service.',
    ctaPrimary: 'Explore Products & Services',
    ctaSecondary: 'Call 9830918010',
  },
  about: {
    eyebrow: 'About Us',
    title: 'Powering Homes & Businesses Across Kolkata with Trust',
    description:
      'Led by Debasish Malangi, New Inverter Battery House at Michel Nagar, Plot No 234, Kolkata is a dedicated sales and service hub for reliable power backup, solar energy, automotive batteries, and essential kitchen appliances.',
    highlights: [
      'Authorized-grade sales & genuine spare parts',
      'Fast installation, maintenance & doorstep support',
      'Complete solutions from home inverters to solar & RO purifiers',
    ],
  },
  services: [
    {
      id: 'inverter',
      title: 'Inverter',
      category: 'Power Backup',
      description:
        'High-efficiency pure sine wave home and commercial inverters for seamless, silent power backup.',
      badge: 'Sale & Service',
      iconName: 'Zap',
    },
    {
      id: 'battery',
      title: 'Battery',
      category: 'Power Storage',
      description:
        'Heavy-duty tubular and flat-plate inverter batteries engineered for long backup and deep discharge.',
      badge: 'Sale & Service',
      iconName: 'BatteryCharging',
    },
    {
      id: 'lithium-inverter',
      title: 'Lithium Inverter',
      category: 'Next-Gen Power',
      description:
        'Compact, fast-charging, maintenance-free lithium-ion inverter systems with extended lifespan.',
      badge: 'Sale & Service',
      iconName: 'Cpu',
    },
    {
      id: 'solar',
      title: 'Solar',
      category: 'Clean Energy',
      description:
        'Rooftop solar panels, solar inverters, and hybrid solar power systems to cut electricity bills.',
      badge: 'Sale & Service',
      iconName: 'Sun',
    },
    {
      id: 'car-battery',
      title: 'Car Battery',
      category: 'Automotive',
      description:
        'High-cranking automotive batteries for all four-wheelers with quick testing and replacement.',
      badge: 'Sale & Service',
      iconName: 'Car',
    },
    {
      id: 'bike-battery',
      title: 'Bike Battery',
      category: 'Two-Wheeler',
      description:
        'Reliable, vibration-resistant VRLA & AGM batteries for motorcycles and scooters.',
      badge: 'Sale & Service',
      iconName: 'Bike',
    },
    {
      id: 'kitchen-chimney',
      title: 'Kitchen Chimney',
      category: 'Home Appliances',
      description:
        'Modern auto-clean and high-suction kitchen chimneys with professional installation and servicing.',
      badge: 'Sale & Service',
      iconName: 'Wind',
    },
    {
      id: 'water-purifier',
      title: 'Water Purifier',
      category: 'Home Appliances',
      description:
        'Multi-stage RO + UV + UF water purifiers, filter replacements, and periodic maintenance.',
      badge: 'Sale & Service',
      iconName: 'Droplets',
    },
  ] as ServiceItem[],
  faqs: [
    {
      question: 'Do you provide both sales and service for all listed products?',
      answer:
        'Yes. We provide complete sales, installation, and after-sales servicing for Inverters, Lithium Inverters, Batteries, Solar systems, Car & Bike Batteries, Kitchen Chimneys, and Water Purifiers.',
    },
    {
      question: 'Where is New Inverter Battery House located?',
      answer:
        'We are located at Michel Nagar, Plot No 234, Kolkata (Landmark - Michel Nagar Shiksha Niketan High School), North 24 Parganas, West Bengal, 700133.',
    },
    {
      question: 'How can I book a battery checkup or appliance service?',
      answer:
        'You can call us directly on 9830918010 or message us on WhatsApp using the floating icon button for quick assistance.',
    },
    {
      question: 'Do you offer Lithium Inverter and Solar upgrades?',
      answer:
        'Yes, we supply and install modern Lithium Inverter systems and Solar power solutions tailored to your home or shop load requirements.',
    },
  ] as FAQItem[],
};
