import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ChevronDown } from "lucide-react";
import { OrphanLocationLinks } from "@/components/seo/OrphanLocationLinks";

const services = [
  { title: "Pre-Purchase Inspection", href: "/services/pre-purchase" },
  { title: "Same-Day Inspection", href: "/services/same-day-home-inspection" },
  { title: "Pre-Listing Inspection", href: "/services/pre-listing" },
  { title: "Condo Inspection", href: "/services/condo" },
  { title: "Commercial Inspection", href: "/services/commercial" },
  { title: "New Construction", href: "/services/new-construction" },
  { title: "PDI Inspection", href: "/services/pdi-inspection" },
  { title: "Mold Inspection", href: "/services/mold-inspection" },
  { title: "Asbestos Testing", href: "/services/asbestos-testing" },
  { title: "Lead Paint Testing", href: "/services/lead-paint-testing" },
  { title: "Well Water Testing", href: "/services/well-water-testing" },
  { title: "Thermal Imaging", href: "/services/thermal-imaging" },
  { title: "Air Quality Testing", href: "/services/air-quality" },
];

const popularGuides = [
  { title: "When was asbestos used in homes?", href: "/blog/when-was-asbestos-used-in-homes-canada" },
  { title: "Do popcorn ceilings have asbestos?", href: "/blog/do-popcorn-ceilings-have-asbestos" },
  { title: "Asbestos ceiling tiles", href: "/blog/asbestos-ceiling-tiles-ontario" },
  { title: "Poly-B pipes in Ontario", href: "/blog/polybutylene-pipes-ontario" },
  { title: "Aluminum wiring in houses", href: "/blog/aluminum-wiring-toronto-homes" },
  { title: "Mould vs mold", href: "/blog/mould-vs-mold" },
  { title: "Cold rooms and cold cellars", href: "/blog/cold-room-cold-cellar-ontario" },
  { title: "Home inspection cost in Ontario", href: "/blog/home-inspection-cost-ontario-2026" },
];

const quickLinks = [
  { title: "About Us", href: "/about" },
  { title: "All Services", href: "/services" },
  { title: "Pricing", href: "/pricing" },
  { title: "Blog", href: "/blog" },
  { title: "FAQ", href: "/faq" },
  { title: "Book Online", href: "/booking" },
  { title: "Contact", href: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground text-primary font-heading font-bold text-lg">
                AS
              </div>
              <div>
                <span className="font-heading font-bold text-xl">ASADS</span>
                <span className="text-primary-foreground/80 text-sm block -mt-1">Home Inspection</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Certified home inspection services across Ontario — 106 cities, same-day availability.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1ZhWQk97YY/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/asads_home_inspection?igsh=MWExbmpseWNsd3Voaw==" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://youtube.com/@asadshomeinspection?si=YldymXwWf-D8IEW4" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="YouTube">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://x.com/AsadsInspection" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="X (Twitter)">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@asads_home_inspection" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors" aria-label="TikTok">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Popular guides (owner 2027-01-02: the most-read posts had only 6-7 internal links) */}
            <h3 className="font-heading font-semibold text-lg mt-6 mb-4">Popular Guides</h3>
            <ul className="space-y-2">
              {popularGuides.map((g) => (
                <li key={g.href}>
                  <Link to={g.href} className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link to={service.href} className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Service Areas</h3>
            <div className="space-y-3">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                {[["Toronto", "/locations/home-inspection-toronto"], ["Mississauga", "/locations/home-inspection-mississauga"], ["Hamilton", "/locations/home-inspection-hamilton"], ["Kitchener", "/locations/home-inspection-kitchener"], ["Cambridge", "/locations/home-inspection-cambridge"], ["Waterloo", "/locations/home-inspection-waterloo"], ["Guelph", "/locations/home-inspection-guelph"], ["Brampton", "/locations/home-inspection-brampton"], ["Oakville", "/locations/home-inspection-oakville"], ["Burlington", "/locations/home-inspection-burlington"]].map(([name, href]) => (
                  <li key={href}><Link to={href} className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors">{name}</Link></li>
                ))}
              </ul>
              <details className="group">
                <summary className="flex items-center gap-1.5 cursor-pointer list-none text-primary-foreground/80 hover:text-primary-foreground text-sm font-medium select-none">
                  View all cities
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3">
                  <OrphanLocationLinks className="grid grid-cols-2 gap-x-6 gap-y-2" linkClassName="text-primary-foreground/80 hover:text-primary-foreground" />
                </div>
              </details>
              <Link to="/locations" className="inline-block text-accent hover:text-accent/80 text-sm transition-colors font-medium">
                View All Areas →
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 text-accent" aria-hidden="true" />
                <a href="tel:+16478019311" className="text-sm hover:text-accent transition-colors">(647) 801-9311</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 text-accent" aria-hidden="true" />
                <a href="mailto:info@asads.ca" className="text-sm hover:text-accent transition-colors">info@asads.ca</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 mt-0.5 text-accent" aria-hidden="true" />
                <span className="text-sm">Mon-Sun: 7am - 10pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Partner callout */}
      <div className="border-t border-primary-foreground/10 py-6">
        <div className="container">
          <p className="text-primary-foreground/50 text-xs uppercase tracking-wider font-semibold mb-2">Trusted Partner</p>
          <p className="text-primary-foreground/70 text-sm">
            Need repairs or maintenance after your inspection?{' '}
            <a
              href="https://www.protasker.ca"
              target="_blank"
              rel="noopener"
              className="text-accent hover:text-accent/80 font-semibold transition-colors"
            >
              Pro Tasker — Ontario's certified home service network →
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">© {currentYear} ASADS Home Inspection. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Terms of Service</Link>
            <Link to="/company-facts" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Company Facts</Link>
            <Link to="/privacy-policy" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Privacy Policy</Link>
            <Link to="/sitemap" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
