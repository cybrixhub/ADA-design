"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Activity, Braces, Building2, FileText, Images, LayoutDashboard, Layers, LogOut, Menu, MessageSquareQuote, Navigation, Newspaper, PanelBottom, Search, UserCog, Users, X, type LucideIcon } from "lucide-react";
import { logoutAction } from "@/app/dashboard/actions";
import { ROLE_LABEL, type Role, type SessionUser } from "@/lib/cms/types";

type Item = { href: string; label: string; icon: LucideIcon; c?: string; role?: Role };
const set = (id: string) => `/dashboard/edit?c=set&id=${id}`;
const GROUPS: { title?: string; items: Item[] }[] = [
  { items: [{ href: "/dashboard", label: "Overview", icon: LayoutDashboard }] },
  {
    title: "Content",
    items: [
      { href: "/dashboard/pages", label: "Pages", icon: FileText, c: "page" },
      { href: "/dashboard/services", label: "Services", icon: Layers, c: "service" },
      { href: "/dashboard/projects", label: "Projects", icon: Building2, c: "project" },
      { href: "/dashboard/posts", label: "Blog", icon: Newspaper, c: "post" },
      { href: "/dashboard/media", label: "Media", icon: Images },
      { href: set("testimonials"), label: "Testimonials", icon: MessageSquareQuote },
    ],
  },
  {
    title: "Website",
    items: [
      { href: "/dashboard/seo", label: "SEO manager", icon: Search },
      { href: set("navigation"), label: "Navigation", icon: Navigation, role: "admin" },
      { href: set("footer"), label: "Footer", icon: PanelBottom, role: "admin" },
      { href: set("schemas"), label: "Global schemas", icon: Braces, role: "super" },
    ],
  },
  {
    title: "Team",
    items: [
      { href: "/dashboard/users", label: "Users", icon: Users, role: "super" },
      { href: "/dashboard/activity", label: "Activity", icon: Activity },
      { href: "/dashboard/account", label: "My account", icon: UserCog },
    ],
  },
];

const can = (user: SessionUser, role?: Role) => !role || user.role === "super" || (role === "admin" && user.role === "admin");

export default function Shell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const query = useSearchParams();
  const [open, setOpen] = useState(false);
  const id = query.get("id") ?? "";
  const c = query.get("c") === "page" && id.startsWith("/services/") ? "service" : query.get("c");
  const editing = pathname === "/dashboard/edit";

  useEffect(() => setOpen(false), [pathname, id]);

  const active = (item: Item) => (editing ? (c === "set" ? item.href === set(id) : item.c === c) : item.href === pathname);

  const menu = (
    <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
      {GROUPS.map((g, i) => (
        <div key={i}>
          {g.title && <p className="px-3 mb-2 text-xs text-sand/80">{g.title}</p>}
          <ul className="space-y-0.5">
            {g.items.filter((x) => can(user, x.role)).map((item) => {
              const on = active(item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex items-center gap-3 rounded px-3 py-2.5 text-[0.95rem] transition-colors ${on ? "bg-clay text-white" : "text-cream/85 hover:bg-white/10 hover:text-white"}`}
                  >
                    <Icon size={17} strokeWidth={1.75} className="shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const account = (
    <div className="border-t border-white/10 p-4">
      <p className="text-sm text-white truncate">{user.name}</p>
      <p className="text-xs text-sand mb-3">{ROLE_LABEL[user.role]}</p>
      <form action={logoutAction}>
        <button className="inline-flex items-center gap-2 text-sm text-cream/85 hover:text-white py-1"><LogOut size={15} /> Sign out</button>
      </form>
    </div>
  );

  const logo = (
    <Link href="/dashboard" aria-label="Dashboard overview">
      <Image src="/ada-logo.png" alt="ADA Design" width={160} height={80} priority className="h-11 w-auto invert mix-blend-screen" />
    </Link>
  );

  return (
    <div className="min-h-dvh bg-cream font-sans text-bark lg:grid lg:grid-cols-[15.5rem_1fr]">
      <aside className="hidden lg:flex flex-col bg-bark sticky top-0 h-dvh">
        <div className="px-6 pt-6">{logo}</div>
        {menu}
        {account}
      </aside>

      <div className="lg:hidden sticky top-0 z-40 bg-bark flex items-center justify-between px-4 h-16">
        {logo}
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="text-white p-2">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <div className="lg:hidden fixed inset-0 top-16 z-40 bg-bark flex flex-col">{menu}{account}</div>}

      <main className="min-w-0 px-4 py-6 md:px-8 md:py-9">{children}</main>
    </div>
  );
}
