
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "Workload", href: "/workload" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Cost Comparison", href: "/costs" },
  { name: "Auto Scaling", href: "/scaling" },
  { name: "Saved Scenarios", href: "/scenarios" },
  { name: "Compare", href: "/compare" },
  { name: "How We Decide", href: "/how-it-works" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-900 border-b border-slate-800 p-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-bold text-blue-400">
          CloudWise
        </Link>

        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm px-3 py-2 rounded-lg ${
                pathname === link.href
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
