import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";

const navItems = [
  { label: "Projects", href: "/projects" },
  { label: "Studio", href: "/about" },
  { label: "Enquire", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-bark text-off-white">
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1 lg:pr-12">
            <Image
              src="/ada-logo.png"
              alt="ADA Design"
              width={220}
              height={120}
              className="h-12 md:h-14 w-auto mb-6 invert mix-blend-screen"
            />
            <p className="text-[0.65rem] font-sans font-bold tracking-[0.15em] uppercase text-white mb-4">
              ABN:&nbsp;&nbsp;87&nbsp;694&nbsp;958&nbsp;837
            </p>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs font-light">
              Architectural design across New South Wales.<br />
              Residential and industrial — every project designed for its site.
            </p>
          </div>

          {/* Nav */}
          <div className="lg:px-10 lg:border-l lg:border-white/10">
            <p className="label-text text-white/30 mb-6">Navigate</p>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors font-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:px-10 lg:border-l lg:border-white/10">
            <p className="label-text text-white/30 mb-6">
              <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            </p>
            <ul className="space-y-3">
              {services.filter((s) => s.slug !== "consultant-coordination").map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors font-light"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:pl-10 lg:border-l lg:border-white/10">
            <p className="label-text text-white/30 mb-6">Contact</p>
            <ul className="space-y-4 text-sm text-white/60 font-light">
              <li>
                <a href="mailto:info@adadesign.com.au" className="hover:text-white transition-colors">info@adadesign.com.au</a>
              </li>
              <li>
                <a href="tel:0431231255" className="hover:text-white transition-colors">0431 231 255</a>
              </li>
              <li className="leading-relaxed">
                Sydney, NSW<br />
                Australia
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="label-text text-white/25">© 2026 ADA Design. All rights reserved.</p>
          <p className="text-xs text-white/25 font-light tracking-widest uppercase">
            Purpose-built for its site.
          </p>
        </div>
      </div>
    </footer>
  );
}
