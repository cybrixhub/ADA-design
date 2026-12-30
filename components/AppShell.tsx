"use client";

import { usePathname } from "next/navigation";
import Navigation, { type NavLink } from "./Navigation";
import SmoothScroll from "./SmoothScroll";
import ScrollToTop from "./ScrollToTop";

interface Props {
  children: React.ReactNode;
  pageLoader: React.ReactNode;
  links: NavLink[];
  footer: React.ReactNode;
}

export default function AppShell({ children, pageLoader, links, footer }: Props) {
  const pathname = usePathname();

  if (/^\/(admin|dashboard)(\/|$)/.test(pathname ?? "")) return <>{children}</>;

  return (
    <>
      {pageLoader}
      <SmoothScroll>
        <Navigation links={links} />
        <main>{children}</main>
        {footer}
      </SmoothScroll>
      <ScrollToTop />
    </>
  );
}
