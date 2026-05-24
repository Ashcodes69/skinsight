"use client"; // Required for usePathname to work

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  // Helper function to apply active link styles and glowing effects
  const getLinkStyles = (path: string) => {
    const isActive = pathname === path;
    return `relative text-sm font-semibold transition-all duration-200 px-3 py-2 rounded-lg ${
      isActive 
        ? "text-red-600 bg-red-50/50 shadow-[0_0_15px_rgba(220,38,38,0.15)] border border-red-100/50" 
        : "text-gray-600 hover:text-red-600 hover:bg-gray-50"
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-red-50 px-6 py-4 flex items-center justify-between shadow-sm">
      {/* Logo Container */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform duration-200">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <span className="font-extrabold text-gray-900 text-xl tracking-tight">
          Skin<span className="text-red-600">Sight</span>
        </span>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-2">
        <Link href="/" className={getLinkStyles("/")}>
          Home
        </Link>
        <Link href="/supported" className={getLinkStyles("/supported")}>
          Supported Diseases
        </Link>
      </div>
    </nav>
  );
}
