export const photos = {
  hero: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1440&q=80',
  rooftop: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1100&q=85',
  residential: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1100&q=85',
  panels: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1100&q=85',
  commercial: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1100&q=85',
  field: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1100&q=85',
  closeup: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=85',
};

// Set these values to the company's published contact number before launch.
// Use the full international dialing code, e.g. country code + number.
export const contactInfo = {
  displayNumber: '+91 63928 42733',
  phoneNumber: '+91 63928 42733',
  whatsappNumber: '+91 63928 42733',
};

export const solarCalculatorConfig = {
  capacityRange: { min: 1, max: 10 },
  costPerKw: 60000,
  roofAreaPerKw: 70,
  monthlySavingsPerKw: 1000,
  subsidy: {
    1: { central: 30000, state: 15000, total: 45000 },
    2: { central: 60000, state: 30000, total: 90000 },
    3: { central: 78000, state: 30000, total: 108000 },
  },
};

export function calculateSolarEstimate(capacity, costPerKw) {
  const kw = Math.min(10, Math.max(1, Number(capacity) || 1));
  const validCostPerKw = Math.min(200000, Math.max(10000, Number(costPerKw) || solarCalculatorConfig.costPerKw));
  const subsidy = kw === 1
    ? solarCalculatorConfig.subsidy[1]
    : kw === 2
      ? solarCalculatorConfig.subsidy[2]
      : solarCalculatorConfig.subsidy[3];
  const installationCost = kw * validCostPerKw;
  const netCost = Math.max(installationCost - subsidy.total, 0);
  const monthlySavings = kw * solarCalculatorConfig.monthlySavingsPerKw;
  const annualSavings = monthlySavings * 12;

  return {
    capacity: kw,
    costPerKw: validCostPerKw,
    centralSubsidy: subsidy.central,
    stateSubsidy: subsidy.state,
    totalSubsidy: subsidy.total,
    installationCost,
    netCost,
    monthlySavings,
    annualSavings,
    twentyFiveYearSavings: annualSavings * 25,
    roofArea: kw * solarCalculatorConfig.roofAreaPerKw,
    provisional: kw > 5,
  };
}

export const brands = [
  { name: 'PAHAL', slug: 'pahal',logo:'/images/pahal.jpg', category: 'Solar solutions', description: 'A solar solutions brand included in our trusted partner range for dependable project options.' },
  // { name: 'HAVVEL', slug: 'havvel', logo: '/images/havel.jpg', category: 'Solar solutions', description: 'A solar solutions brand included in our trusted partner range for dependable project options.' },
  { name: 'POLYCAB', slug: 'polycab', logo: '/images/poly.jpg', category: 'Solar cables & systems', description: 'Electrical and solar system components for dependable connections across an installation.' },
  // { name: 'ELECTROWER', slug: 'electrower', logo: '/images/electrower.jpg', category: 'Solar solutions', description: 'Solar products for customers looking for practical, thoughtfully matched system options.' },
  { name: 'LOOM SOLAR', slug: 'loom-solar', logo: '/images/loom.avif', category: 'Solar panels & systems', description: 'Solar panel and system options suited to a range of residential and business requirements.' },
  { name: 'V-GUARD', slug: 'guard', logo: '/images/vg.jpg', category: 'Solar solutions', description: 'A product choice in our solar brand portfolio, selected according to project needs.' },
  { name: 'ADANI', slug: 'adani', logo: '/images/adani.png', category: 'Solar modules', description: 'Solar module options for installations designed around your available space and energy needs.' },
  { name: 'LUMINOUS', slug: 'luminous', logo: '/images/lumi.jpg', category: 'Inverters & batteries', description: 'Power backup and solar system options for homes and commercial applications.' },
  { name: 'WAAREE', slug: 'waaree', logo: '/images/wari.webp', category: 'Solar modules', description: 'Solar module solutions for rooftop projects, planned to suit site and system requirements.' },
  { name: 'EXIDE', slug: 'exide', logo: '/images/exide.jpg', category: 'Batteries & storage', description: 'Energy storage choices to support solar systems where backup is part of the design.' },
  { name: 'JAKSON', slug: 'jakson', logo: '/images/jakson.png', category: 'Solar solutions', description: 'Solar energy products and solutions for a variety of installation requirements.' },
  { name: 'MICROTEK', slug: 'microtek', logo: '/images/micro.svg', category: 'Inverters & power backup', description: 'Inverter and power management options that can be assessed for your solar project.' },
  { name: 'UTL SOLAR', slug: 'utl-solar', logo: '/images/utl.png', category: 'Solar modules', description: 'Solar module options for residential and commercial installations, matched to your energy goals.' },
  { name: 'TATA', slug: 'tata', logo: '/images/tata-solar-47edcd3d9469-768.webp', category: 'Solar modules', description: 'Solar solutions from a recognized brand, matched to your rooftop and energy goals.' },
];

export const services = [
  { title: 'Rooftop Solar Installation', description: 'A well-planned rooftop system designed around your property, roof and energy goals.', icon: 'Panels' },
  { title: 'On-Grid Solar Systems', description: 'Grid-connected solar planning for properties where a utility connection is available.', icon: 'Network' },
  { title: 'Off-Grid Solar Systems', description: 'Independent solar system options for locations and requirements that need autonomy.', icon: 'Sun' },
  { title: 'Hybrid Solar Systems', description: 'A considered combination of solar, grid and storage components for your needs.', icon: 'BatteryCharging' },
  { title: 'Solar Panel Consultancy', description: 'Clear guidance on system sizing, product selection and the installation journey.', icon: 'Lightbulb' },
  { title: 'Solar Maintenance', description: 'Ongoing care and service support to help your solar system work as intended.', icon: 'Wrench' },
  { title: 'Solar Inverter Installation', description: 'Inverter selection and installation as part of a complete solar setup.', icon: 'Zap' },
  { title: 'Commercial Solar Solutions', description: 'Solar planning for commercial sites, with solutions tailored to each property.', icon: 'Building2' },
];

export const galleryItems = [
  { title: 'Rooftop solar inspiration', image: photos.rooftop },
  { title: 'Residential solar panels', image: photos.residential },
  { title: 'Clean energy in focus', image: photos.panels },
  { title: 'Commercial solar landscape', image: photos.commercial },
  { title: 'Renewable energy at scale', image: photos.field },
  { title: 'Solar panel close-up', image: photos.closeup },
];