import { brands, contactInfo } from '../data.js';

export { brands };
export const brandPath = (brand) => `/solar-brands/${brand.slug ?? brand.id}`;
export const business = {
  name: 'Smart Engineer Solar Wala',
  address: 'Bithoor,Kanpur Nagar, Uttar Pradesh, India',
  phone: contactInfo.phoneNumber,
  email: contactInfo.email ?? '',
  mapEmbedUrl: '',
  adminCertificatesPath: '',
};
export const certificates = [];
export const certCategories = ['Company Registration', 'Authorized Vendor', 'Solar Installation', 'Brand Partnership', 'Awards & Achievements'];
export const testimonials = [];
export const stats = [
  { label: 'Projects Installed', value: null, suffix: '+' },
  { label: 'Happy Customers', value: null, suffix: '+' },
  { label: 'Solar Brands', value: brands.length || null, suffix: '' },
  { label: 'Years of Experience', value: null, suffix: '+' },
];
export const faqs = [
  ['What is Engineer Solar Vala?', 'Engineer Solar Vala is a solar vendor and solutions provider based in Bithoor, Uttar Pradesh. We offer solar products from multiple brands along with consultation, installation and related services.'],
  ['What types of solar systems do you provide?', 'We can help you plan on-grid, off-grid and hybrid systems. The right type depends on your electricity connection, usage and site.'],
  ['Do you provide residential and commercial solar installations?', 'Yes. We support homes and commercial properties. Contact us to discuss your specific requirement.'],
  ['Which solar brands are available?', 'Browse the brands listed in the Brand Partners section above; each has its own details page. Availability for your project can be confirmed by our team.'],
  ['How much does a rooftop solar system cost?', 'Cost depends on system size, brand, system type and site conditions, so we do not quote a fixed price here. Share your requirement and we will help you compare options.'],
  ['How can I get a solar installation quotation?', 'Contact us by phone or through the contact page with your location and approximate electricity usage. A site inspection helps us prepare an accurate quotation.'],
  ['Is government solar subsidy available?', 'Subsidy schemes and eligibility change over time and depend on the property and scheme. Please ask our team for the current position and check official government sources before deciding.'],
  ['How much electricity can a solar system generate?', 'Generation depends on system size, roof orientation, shading, weather and maintenance. We can estimate this for your site during consultation.'],
  ['What is the warranty period of solar panels?', 'Warranty terms are set by each manufacturer and vary by brand and product. Ask us for the warranty details of the specific product you are considering.'],
  ['Do you provide solar maintenance services?', 'Yes, we offer maintenance and support guidance after installation. Contact us to discuss what your system needs.'],
  ['How long does solar installation take?', 'Timelines vary with system size, site readiness and approvals. We will share an expected schedule once your site has been reviewed.'],
  ['How can I visit your office or contact your team?', 'Our office is in Bithoor, Uttar Pradesh. Use the Visit Our Office section on this page for phone, email and directions.'],
];