"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "CRM" },
  { href: "/dm-generator", label: "DM Generator" },
  { href: "/lead-finder", label: "Lead Finder" },
  { href: "/content-drafts", label: "Content Drafts" },
  { href: "/prospecting-guide", label: "Playbook" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-gray-800 bg-gray-950">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="py-4 text-sm font-bold text-white">
          Outreach Engine
        </Link>
        <div className="flex gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 px-3 py-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-blue-500 text-white"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
