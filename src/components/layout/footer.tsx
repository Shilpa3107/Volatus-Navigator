import Link from 'next/link';
import { Rocket } from 'lucide-react';
import { generateFooterLinks } from '@/ai/flows/generate-footer-links';
import { SOCIAL_LINKS } from '@/lib/constants';

export default async function Footer() {
  const websiteContent = `
    Volatus Aerospace is a leading provider of drone solutions.
    Our main business divisions are:
    - Volatus Drones & Equipment: Sales of commercial drones and related hardware.
    - Training & Education: Providing top-tier pilot certification and specialized courses.
    - Volatus Infrastructure & Inspection: Offering advanced aerial inspection for industries like oil & gas, utilities, and construction.
    - Specialized Services: Developing custom drone solutions for agriculture, public safety, and cargo delivery.
    Other important sections include About Us, Careers, Investor Relations, and Contact.
  `;

  let quickLinks: string[] = [];
  try {
    const footerLinksData = await generateFooterLinks({ websiteContent });
    quickLinks = footerLinksData.quickLinks.split('\n').filter(link => link.trim() !== '');
  } catch (error) {
    console.error("Failed to generate footer links:", error);
    // Fallback links
    quickLinks = ['About Us', 'Careers', 'Investor Relations', 'Contact'];
  }


  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <Rocket className="h-8 w-8" />
              <span className="font-headline text-2xl font-bold">
                Volatus Navigator
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Pioneering the Future of Aerospace.
            </p>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href="#" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li>123 Aerospace Ave,</li>
              <li>Innovation City, 12345</li>
              <li className="pt-2">Email: <a href="mailto:contact@volatusaero.com" className="hover:text-accent transition-colors">contact@volatusaero.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="hover:text-accent transition-colors">(123) 456-7890</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Follow Us</h3>
            <div className="flex space-x-4 mt-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Volatus Aerospace. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
