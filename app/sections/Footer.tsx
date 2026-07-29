"use client";

import { motion } from "framer-motion";
import { Leaf, MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube, ArrowUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Activities", href: "#activities" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Donate", href: "#donate" },
  { label: "Volunteer", href: "#volunteer" },
];

const legalLinks = [
  { label: "Constitution", href: "#" },
  { label: "Annual Reports", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-forest-deep text-cream relative overflow-hidden">
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-earth-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-earth-gold text-forest-deep">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold leading-tight">
                  Rwenzori Action
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-forest-light">
                  Friends For Nature
                </span>
              </div>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              A community-based organization in Kyarumba, Kasese District, Uganda.
              Protecting the Rwenzori Mountains and empowering our people since our founding.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-cream/60 hover:bg-earth-gold hover:text-forest-deep transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-earth-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Resources */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-earth-gold">Resources</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <h4 className="font-display text-lg font-bold mb-5 text-earth-gold">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-cream/60">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-forest-light" />
                  Kyarumba Town Council, Kasese District, Uganda
                </li>
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Mail className="h-4 w-4 flex-shrink-0 text-forest-light" />
                  info@rwenzoriaction.org
                </li>
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Phone className="h-4 w-4 flex-shrink-0 text-forest-light" />
                  +256 777 115 636
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-earth-gold">Stay Updated</h4>
            <p className="text-sm text-cream/60 mb-4">
              Subscribe to our newsletter for updates on programs, events, and impact stories.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-3"
            >
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus-visible:ring-earth-gold"
              />
              <Button className="w-full bg-earth-gold text-charcoal hover:bg-earth-gold/90 font-semibold">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Map Embed Placeholder */}
        <div className="w-full h-48 rounded-xl overflow-hidden mb-12 bg-forest-mid/20 border border-white/5 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-8 w-8 text-earth-gold mx-auto mb-2" />
            <p className="text-sm text-cream/60">Google Maps Embed: Kyarumba Town Council, Kasese</p>
            <p className="text-xs text-cream/40 mt-1">
              Visit us. Volunteer with us. Donate a goat Empower a woman. Donate a tree. Change the environment
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream/40 text-center md:text-left">
            © {new Date().getFullYear()} Rwenzori Action Friends For Nature. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-cream/40 hover:text-earth-gold transition-colors"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}