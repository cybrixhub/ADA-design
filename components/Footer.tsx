import Image from "next/image";
import Link from "next/link";
import { CmsLink, Lines } from "@/components/cms/markup";
import type { Data } from "@/lib/cms/types";

export default function Footer({ s, services }: { s: Data; services: { slug: string; title: string }[] }) {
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
              {s.abn}
            </p>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs font-light">
              <Lines text={s.text} />
            </p>
          </div>

          {/* Nav */}
          <div className="lg:px-10 lg:border-l lg:border-white/10">
            <p className="label-text text-white/30 mb-6">{s.navHeading}</p>
            <ul className="space-y-4">
              {(s.items ?? []).map((item: Data, i: number) => (
                <li key={i}>
                  <CmsLink
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors font-light"
                  >
                    {item.label}
                  </CmsLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:px-10 lg:border-l lg:border-white/10">
            <p className="label-text text-white/30 mb-6">
              <Link href="/services" className="hover:text-white transition-colors">{s.servicesHeading}</Link>
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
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
            <p className="label-text text-white/30 mb-6">{s.contactHeading}</p>
            <ul className="space-y-4 text-sm text-white/60 font-light">
              <li>
                <a href={`mailto:${s.email}`} className="hover:text-white transition-colors">{s.email}</a>
              </li>
              <li>
                <a href={s.phoneHref} className="hover:text-white transition-colors">{s.phone}</a>
              </li>
              <li className="leading-relaxed">
                <Lines text={s.address} />
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="label-text text-white/25">{s.copyright}</p>
          <p className="text-xs text-white/25 font-light tracking-widest uppercase">
            {s.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
