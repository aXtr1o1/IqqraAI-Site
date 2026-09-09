import Image from "next/image";
import { footerLinks } from "@/content/navigation";
import aXtrLabsLogo from "@/public/brand/aXtrLabs_whiteFG.png";
import nanosoftLogo from "@/public/brand/NanosoftWhite.svg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-carbon">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#hero" className="inline-flex items-center gap-2 text-lg">
              <span className="gold-text text-xl font-bold">IQQRA</span>
              <span className="text-text-primary font-light">AI</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-text-muted max-w-xs">
              Enterprise Intelligence for Facility Management.
              Built on SmartFM.
            </p>
            {/* Partner logos */}
            <div className="mt-8 flex items-center gap-6">
              <a href="https://axtr.in" target="_blank" rel="noopener noreferrer" className="flex items-center opacity-50 hover:opacity-100 transition-opacity">
                <Image src={aXtrLabsLogo} alt="aXtrLabs" className="h-7 w-auto object-contain" />
              </a>
              <a href="https://nanosoft.ae" target="_blank" rel="noopener noreferrer" className="flex items-center opacity-50 hover:opacity-100 transition-opacity">
                <Image src={nanosoftLogo} alt="Nanosoft" className="h-7 w-auto object-contain" />
              </a>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4">
              Products
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row">
          <p className="text-xs text-text-faint">
            © {currentYear} Iqqra AI. All rights reserved.
          </p>
          <p className="text-xs text-text-faint">
            Powered by SmartFM · Nanosoft
          </p>
        </div>
      </div>
    </footer>
  );
}
