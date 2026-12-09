import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BatteryCharging, Check, ChevronRight, Menu, X,
  Network, Sun, Lightbulb, Wrench, Zap, Building2, ShieldCheck, BadgeCheck,
  Headset, House, Sparkles, Phone, PhoneCall, MessageCircle, Mail, MapPin, Send,
} from 'lucide-react';
import { brands, contactInfo, galleryItems, photos, services } from './data.js';

const navLinks = [
  ['Home', '/'], ['About Us', '/about'], ['Solar Brands', '/solar-brands'],
  ['Our Services', '/services'], ['Gallery', '/gallery'], ['Contact', '/contact'],
];

function BrandMark({ compact = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <Link to="/" className={`brand-lockup ${compact ? 'brand-lockup-compact' : ''}`} aria-label="Smart Engineer Solar Wala home">
      {!failed && <img className="brand-logo-image" src="/images/smart.jpeg" alt="Smart Engineer Solar Wala logo" onError={() => setFailed(true)} />}
      {failed && <span className="brand-wordmark"><span className="brand-wordmark-top">SMART ENGINEER</span><span className="brand-wordmark-bottom">SOLAR WALA<span className="brand-dot">.</span></span></span>}
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark />
        <nav className={`main-nav ${open ? 'main-nav-open' : ''}`} aria-label="Main navigation">
          {navLinks.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={closeMenu} end={path === '/'} className={({ isActive }) => `nav-link ${isActive || (path === '/solar-brands' && location.pathname.startsWith('/solar-brands')) ? 'nav-link-active' : ''}`}>
              {label}
            </NavLink>
          ))}
          <Link className="button button-small nav-mobile-cta" to="/contact" onClick={closeMenu}>Get Solar Consultation <ArrowRight size={16} /></Link>
        </nav>
        <Link className="button button-small nav-cta" to="/contact">Get Solar Consultation <ArrowRight size={16} /></Link>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  const phone = contactInfo.phoneNumber.replace(/\D/g, '');
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about"><BrandMark /><p>Smart Engineer Solar Wala helps homes and businesses move to clean energy through professional solar consultancy, installation and service.</p><span className="footer-note">A brighter tomorrow, powered thoughtfully.</span></div>
        <div className="footer-column"><p className="footer-title">Contact Us</p><div className="footer-contact">
          <Link to="/contact"><span className="footer-contact-icon"><MapPin size={17}/></span><span>Residential &amp; commercial<br/>solar support</span></Link>
          {phone ? <a href={`tel:+${phone}`}><span className="footer-contact-icon"><Phone size={17}/></span><span>{contactInfo.displayNumber}</span></a> : <Link to="/contact"><span className="footer-contact-icon"><Phone size={17}/></span><span>Request a call back</span></Link>}
          <Link to="/contact"><span className="footer-contact-icon"><Mail size={17}/></span><span>Send an enquiry</span></Link>
        </div></div>
        <div className="footer-column"><p className="footer-title">Quick Links</p><div className="footer-links"><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/solar-brands">Solar Brands</Link><Link to="/gallery">Gallery</Link></div></div>
        <div className="footer-column"><p className="footer-title">Support</p><div className="footer-links"><Link to="/contact">Customer Support</Link><Link to="/services">Installation Services</Link><Link to="/services">Maintenance</Link><Link to="/contact">Contact Our Team</Link></div></div>
        <div className="footer-column"><p className="footer-title">Our Solutions</p><div className="footer-links"><Link to="/services">Rooftop Solar</Link><Link to="/services">Residential Solar</Link><Link to="/services">Commercial Solar</Link><Link to="/services">Solar Consultancy</Link></div></div>
      </div>
      <div className="footer-bottom"><div className="container footer-bottom-inner"><span>Copyright © {new Date().getFullYear()} <strong>Smart Engineer Solar Wala</strong>. All rights reserved.</span><span>Professional solar solutions · Residential &amp; commercial</span><button className="footer-back-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={19}/></button></div></div>
    </footer>
  );
}

function ContactActions({ compact = false }) {
  const phone = contactInfo.phoneNumber.replace(/\D/g, '');
  const whatsapp = (contactInfo.whatsappNumber || contactInfo.phoneNumber).replace(/\D/g, '');
  return (
    <div className={`contact-actions ${compact ? 'contact-actions-compact' : ''}`}>
      {phone ? <a className="button" href={`tel:+${phone}`}><PhoneCall size={18} /> Call us</a> : <button className="button" type="button" disabled title="Add the official mobile number in src/data.js"><PhoneCall size={18} /> Call us</button>}
      {whatsapp ? <a className="button button-whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp</a> : <button className="button button-whatsapp" type="button" disabled title="Add the official WhatsApp number in src/data.js"><MessageCircle size={18} /> WhatsApp</button>}
    </div>
  );
}

function QuickContact() {
  return <section className="quick-contact"><div className="container quick-contact-inner"><div><span className="eyebrow">TALK TO OUR TEAM</span><h2 className="display">Ready to explore solar?</h2><p>{contactInfo.displayNumber}</p></div><ContactActions compact /></div></section>;
}

function WelcomeContactPopup({ onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="welcome-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="welcome-modal" role="dialog" aria-modal="true" aria-labelledby="welcome-modal-title">
        <button className="welcome-modal-close" type="button" aria-label="Close contact popup" onClick={onClose}><X size={20} /></button>
        <span className="welcome-modal-sun"><Sun size={21} /></span>
        <BrandMark />
        <span className="eyebrow">LET'S TALK SOLAR</span>
        <h2 className="display" id="welcome-modal-title">Power your next step with a conversation.</h2>
        <p>Connect with Smart Engineer Solar Wala for solar consultancy, installation and service.</p>
        <div className="welcome-phone"><Phone size={17} /><span>{contactInfo.displayNumber}</span></div>
        <ContactActions compact />
        {!contactInfo.phoneNumber && !contactInfo.whatsappNumber && <small className="contact-config-note">Add the official number in <code>src/data.js</code> to activate these buttons.</small>}
        <button className="welcome-dismiss" type="button" onClick={onClose}>Continue to website <ArrowRight size={15} /></button>
      </section>
    </div>
  );
}

function PageShell({ children }) { return <><Header />{children}<QuickContact /><Footer /></>; }

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return <div className={`section-heading ${centered ? 'section-heading-centered' : ''}`}><span className="eyebrow">{eyebrow}</span><h2 className="display heading-lg text-balance">{title}</h2>{text && <p className="body-lg">{text}</p>}</div>;
}

const serviceIcons = { Panels: Sun, Network, Sun, BatteryCharging, Lightbulb, Wrench, Zap, Building2 };

function ServiceCard({ service }) {
  const Icon = serviceIcons[service.icon] || Sun;
  return <article className="service-card soft-border"><span className="icon-tile"><Icon size={22} strokeWidth={1.8} /></span><h3>{service.title}</h3><p>{service.description}</p><Link className="text-link" to="/contact">Discuss this service <ArrowRight size={16} /></Link></article>;
}

function BrandCard({ brand, index = 0 }) {
  const images = [photos.rooftop, photos.panels, photos.residential, photos.commercial];
  return <article className="brand-card soft-border">
    <Link className="brand-card-image" to={`/solar-brands/${brand.slug}`} aria-label={`View ${brand.name} details`}>
      <img src={images[index % images.length]} alt="Solar panels and rooftop installation" loading="lazy" />
      <span className="brand-image-tag">{brand.category}</span>
      <span className="brand-image-arrow"><ArrowUpRight size={18} /></span>
    </Link>
    <div className="brand-card-content"><div className="brand-name-line"><h3>{brand.name}</h3><span className="brand-check"><Check size={14} /></span></div><p>{brand.description}</p><Link className="text-link" to={`/solar-brands/${brand.slug}`}>View Details <ArrowRight size={16} /></Link></div>
  </article>;
}

function ImageGallery({ limit }) {
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;
  return <div className="gallery-grid">{items.map((item, index) => <article className={`gallery-tile gallery-tile-${index + 1}`} key={item.title}><img src={item.image} alt={item.title} loading="lazy" /><div className="gallery-caption"><span>Illustrative solar photography</span><h3>{item.title}</h3></div></article>)}</div>;
}

function Home() {
  const highlights = [
    { icon: Sun, title: '2000+', detail: 'Projects installed' },
    { icon: ShieldCheck, title: 'Trusted', detail: 'Solar solutions' },
    { icon: House, title: 'Every scale', detail: 'Residential & commercial' },
    { icon: Headset, title: 'End to end', detail: 'Consultancy, installation & service' },
  ];
  const reasons = [
    ['Professional Installation', 'Careful planning and skilled installation for your property.'],
    ['Quality Solar Products', 'A considered selection from our solar brand partners.'],
    ['Expert Consultation', 'Practical guidance to help you choose a suitable system.'],
    ['Reliable After-Sales Support', 'Support and maintenance beyond the installation day.'],
    ['Energy Saving Solutions', 'Solar options designed around your energy goals.'],
    ['Residential & Commercial Expertise', 'Solutions for homes, workplaces and business sites.'],
  ];
  return <PageShell>
    <main>
      <section className="hero">
        <div className="hero-backdrop"><img src={photos.hero} alt="Solar panels in a clean energy landscape" /></div>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy reveal"><span className="hero-kicker"><span className="live-dot" /> ENGINEERED FOR YOUR ENERGY NEEDS</span><h1 className="display">Power Your Home with <em>Smart Solar</em> Energy</h1><p>Smart Engineer Solar Wala provides reliable solar installation, consultancy, and maintenance services to help homes and businesses save electricity and embrace clean energy.</p><div className="hero-actions"><Link className="button" to="/solar-brands">Explore Solar Brands <ArrowRight size={18} /></Link><Link className="button button-outline" to="/contact">Contact Our Team <ArrowUpRight size={18} /></Link></div><div className="hero-trust"><span className="trust-icon"><Check size={15} /></span><span>Thoughtful guidance. Dependable solar solutions.</span></div></div>
          <div className="hero-visual"><div className="hero-photo-frame"><img src={photos.residential} alt="Solar panels installed on a home rooftop" /><span className="photo-caption"><span className="caption-dot" /> Clean energy, built around you</span></div><div className="hero-floating-card"><span className="floating-icon"><Sun size={21} /></span><div><strong>Power your future</strong><small>One smart step at a time</small></div><ArrowUpRight size={18} /></div><div className="hero-orbit" /></div>
        </div>
        <a href="#highlights" className="hero-scroll" aria-label="Scroll to company highlights"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
      </section>

      <section id="highlights" className="highlights-wrap"><div className="container highlights-grid">{highlights.map(({ icon: Icon, title, detail }) => <article className="highlight-card" key={title}><span className="highlight-icon"><Icon size={21} /></span><div><strong>{title}</strong><span>{detail}</span></div></article>)}</div></section>

      <section className="section"><div className="container split-section"><div className="about-visual"><img src={photos.rooftop} alt="Rooftop solar installation" loading="lazy"/><div className="visual-stamp"><span className="stamp-sun"><Sun size={25} /></span><span>Smart engineering<br/>for a brighter future</span></div><span className="visual-index">01 / SOLAR MADE PRACTICAL</span></div><div className="about-copy"><span className="eyebrow">WHY SMART ENGINEER SOLAR WALA</span><h2 className="display heading-xl">A smarter way to make the sun work for you.</h2><p className="body-lg">Good solar starts with good engineering. We help you navigate products, system choices and installation with clear, dependable support from the first conversation.</p><div className="reason-grid">{reasons.map(([title, detail], i) => <div className="reason-item" key={title}><span className="reason-number">0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div><Link to="/about" className="text-link">Get to know us <ArrowRight size={17} /></Link></div></div></section>

      <section className="section section-muted"><div className="container"><SectionHeading eyebrow="OUR BRAND PARTNERS" title="Trusted names. Thoughtful choices." text="Explore some of the solar brands we work with to find the right fit for your home or business."/><div className="brand-grid brand-grid-preview">{brands.slice(0, 4).map((brand, i) => <BrandCard key={brand.slug} brand={brand} index={i} />)}</div><div className="section-action"><Link className="button button-navy" to="/solar-brands">Explore all 13 brands <ArrowRight size={17} /></Link></div></div></section>

      <section className="section"><div className="container"><SectionHeading eyebrow="WHAT WE DO" title="Solar solutions, from first question to final connection." text="From an initial consultation to ongoing care, we bring the essential pieces of your solar journey together."/><div className="service-grid">{services.slice(0, 4).map((service) => <ServiceCard key={service.title} service={service} />)}</div><div className="section-action"><Link className="text-link" to="/services">Explore all services <ArrowRight size={17} /></Link></div></div></section>

      <section className="section section-gallery"><div className="container"><div className="gallery-heading"><SectionHeading eyebrow="A LOOK AT SOLAR" title="A brighter view of what’s possible." text="Explore solar installation inspiration for homes and businesses."/><Link className="text-link gallery-all-link" to="/gallery">View gallery <ArrowRight size={17} /></Link></div><ImageGallery limit={3}/><p className="gallery-disclaimer">Illustrative royalty-free solar photography. Images are not presented as completed company projects.</p></div></section>

      <section className="section-tight"><div className="container"><div className="cta-panel"><div className="cta-decoration"><Sun size={210} strokeWidth={0.65}/></div><div className="cta-content"><span className="eyebrow">YOUR NEXT STEP STARTS HERE</span><h2 className="display">Start Your Solar Journey Today</h2><p>Contact Smart Engineer Solar Wala for professional solar consultancy and installation services.</p><Link className="button button-white" to="/contact">Contact Us <ArrowRight size={18} /></Link></div><div className="cta-side-note"><Sparkles size={18}/><span>Let's make clean energy<br/>work for you.</span></div></div></div></section>
    </main>
  </PageShell>;
}

function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="container page-hero-inner"><div><span className="eyebrow">{eyebrow}</span><h1 className="display">{title}</h1><p>{text}</p></div><span className="page-hero-mark"><Sun size={104} strokeWidth={0.75}/></span></div></section>;
}

function About() {
  return <PageShell><main><PageHero eyebrow="ABOUT SMART ENGINEER SOLAR WALA" title="Energy expertise with a personal touch." text="We help homes and businesses take a confident step toward solar with practical advice, carefully planned installations and dependable service."/><section className="section"><div className="container about-page-grid"><div className="about-logo-panel"><BrandMark/><div className="about-logo-copy"><span className="eyebrow">OUR APPROACH</span><h2 className="display">Thoughtfully engineered. Reliably delivered.</h2></div><img src={photos.commercial} alt="Solar energy installation" loading="lazy"/></div><div className="about-page-content"><span className="eyebrow">SOLAR, MADE CLEAR</span><h2 className="display heading-lg">A partner for your move to clean energy.</h2><p>Choosing solar can feel complex. Our role is to make the process easier to understand, from exploring system types and brands to planning installation and after-sales care.</p><p>Smart Engineer Solar Wala supports residential and commercial requirements with a focus on professional engineering, quality products and honest, useful consultation.</p><div className="about-pill-list"><span><Check size={15}/> Professional installation</span><span><Check size={15}/> Residential & commercial</span><span><Check size={15}/> Consultancy to service</span></div><Link className="button button-navy" to="/contact">Talk with our team <ArrowRight size={17}/></Link></div></div></section><section className="section section-muted"><div className="container"><SectionHeading eyebrow="WHAT YOU CAN EXPECT" title="Good service at every stage."/><div className="value-grid">{[['Listen first','We learn what matters to you and your property.'],['Recommend thoughtfully','We discuss suitable brands and system options clearly.'],['Install professionally','We work toward a safe, well-planned installation.'],['Stay connected','We remain available for service and support.']].map(([title, text], i)=><article className="value-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section></main></PageShell>;
}

function SolarBrands() {
  return <PageShell><main><PageHero eyebrow="OUR SOLAR BRAND PARTNERS" title="The right brands for your solar plans." text="Discover all 13 brands mentioned in our company material. We help you compare product options and choose what suits your system."/><section className="section"><div className="container"><div className="brands-intro"><span className="brands-count">13 <span>BRANDS</span></span><p>Each project is different. Our team can help you understand which products are appropriate for your site and requirements.</p></div><div className="brand-grid">{brands.map((brand, index)=><BrandCard key={brand.slug} brand={brand} index={index}/>)}</div><div className="poster-note"><span className="poster-note-icon"><BadgeCheck size={22}/></span><p>Product availability and suitability depend on your project requirements. Speak with our team for current options and guidance.</p><Link className="text-link" to="/contact">Ask us about brands <ArrowRight size={16}/></Link></div></div></section></main></PageShell>;
}

function BrandDetail() {
  const { slug } = useParams();
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return <PageShell><main className="not-found container"><span className="eyebrow">BRAND NOT FOUND</span><h1 className="display">We couldn’t find that brand.</h1><Link className="button" to="/solar-brands">Back to all brands <ArrowRight size={17}/></Link></main></PageShell>;
  return <PageShell><main><div className="breadcrumb container"><Link to="/">Home</Link><ChevronRight size={15}/><Link to="/solar-brands">Solar Brands</Link><ChevronRight size={15}/><span>{brand.name}</span></div><section className="brand-detail container"><div className="brand-detail-image"><img src={photos.rooftop} alt="Solar panels for a home installation"/><span className="brand-image-tag">Illustrative product photography</span></div><div className="brand-detail-copy"><span className="eyebrow">SOLAR BRAND</span><h1 className="display">{brand.name}</h1><span className="category-pill">{brand.category}</span><p>{brand.description}</p><p>Our team can help assess this brand’s available products against your project, system type and site requirements. Availability and compatibility are confirmed during consultation.</p><div className="brand-detail-actions"><Link className="button" to="/contact">Ask about {brand.name} <ArrowRight size={17}/></Link><Link className="text-link" to="/solar-brands">All solar brands <ArrowRight size={16}/></Link></div></div></section></main></PageShell>;
}

function Services() {
  return <PageShell><main><PageHero eyebrow="OUR SERVICES" title="Your solar journey, supported end to end." text="Explore practical solar services for residential and commercial properties, backed by clear consultancy and professional installation."/><section className="section"><div className="container"><div className="service-grid service-grid-full">{services.map((service)=><ServiceCard key={service.title} service={service}/>)}</div></div></section><section className="section-tight"><div className="container"><div className="cta-panel cta-panel-compact"><div className="cta-decoration"><Sun size={185} strokeWidth={0.65}/></div><div className="cta-content"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2 className="display">Let’s plan your solar setup.</h2><p>Tell us what you’re looking for and our team can help with the next step.</p><Link className="button button-white" to="/contact">Get a consultation <ArrowRight size={17}/></Link></div></div></div></section></main></PageShell>;
}

function Gallery() {
  return <PageShell><main><PageHero eyebrow="SOLAR GALLERY" title="Clean energy, in a new light." text="A collection of solar installation and renewable energy inspiration for residential and commercial spaces."/><section className="section"><div className="container"><ImageGallery/><p className="gallery-disclaimer gallery-disclaimer-bottom">These are illustrative stock photographs, not a record of completed Smart Engineer Solar Wala projects.</p></div></section></main></PageShell>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  return <PageShell><main><PageHero eyebrow="CONTACT OUR TEAM" title="Let’s talk about your solar plans." text="Share a few details about your project and we’ll help you understand a suitable next step."/><section className="section"><div className="container contact-layout"><div className="contact-copy"><div className="contact-brand-card"><BrandMark/><p>Smart Engineer Solar Wala</p><span>Solar consultancy · Installation · Service</span></div><h2 className="display heading-lg">A clear answer is a great place to start.</h2><p>Whether you’re exploring solar for a home or planning a commercial system, tell us what you have in mind.</p><div className="contact-points"><div><span className="contact-point-icon"><Phone size={18}/></span><span><strong>Request a call back</strong><small>Share your details in the enquiry form.</small></span></div><div><span className="contact-point-icon"><MapPin size={18}/></span><span><strong>Residential & commercial</strong><small>We’ll discuss your site and requirements.</small></span></div><div><span className="contact-point-icon"><Mail size={18}/></span><span><strong>Have a question?</strong><small>Use the form and let us know how we can help.</small></span></div></div></div><form className="contact-form" onSubmit={(event)=>{event.preventDefault();setSent(true);}}><span className="eyebrow">SEND AN ENQUIRY</span><h2 className="display">How can we help?</h2><label>Your name<input name="name" autoComplete="name" placeholder="Name" required/></label><div className="form-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" required/></label><label>I'm interested in<select name="interest" defaultValue=""><option value="" disabled>Select a service</option><option>Home solar</option><option>Commercial solar</option><option>Solar consultancy</option><option>Maintenance & service</option><option>Other</option></select></label></div><label>Tell us about your project<textarea name="message" rows="4" placeholder="A few details about your property or question"/></label><button className="button" type="submit">Send enquiry <Send size={17}/></button>{sent&&<p className="form-message" role="status">Thanks for your interest. This demo form is frontend-only and has not sent your details. Please connect a contact service to receive enquiries.</p>}<p className="form-privacy">Your information stays in this browser demo; no backend is connected.</p></form></div></section></main></PageShell>;
}

function NotFound() {
  return <PageShell><main className="not-found container"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1 className="display">Looks like this page took a different route.</h1><Link className="button" to="/">Back to home <ArrowRight size={17}/></Link></main></PageShell>;
}

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  return <><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/solar-brands" element={<SolarBrands/>}/><Route path="/solar-brands/:slug" element={<BrandDetail/>}/><Route path="/services" element={<Services/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes>{welcomeOpen && <WelcomeContactPopup onClose={() => setWelcomeOpen(false)} />}</>;
}
