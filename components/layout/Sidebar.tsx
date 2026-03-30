"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  FolderOpen,
  User,
  Wrench,
  Terminal,
  Mail,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/about", label: "about.ts", icon: User },
  { href: "/uses", label: "Uses", icon: Wrench },
  { href: "/terminal", label: "Terminal", icon: Terminal },
  { href: "/contact", label: "Contact", icon: Mail },
];

function NavLink({
  href,
  label,
  Icon,
  active,
  onClick,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-mono transition-all duration-200 group antialiased",
        active ? "text-t1 font-semibold" : "text-t2 hover:text-acc hover:bg-acc/5"
      )}
    >
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            layoutId="active-nav-indicator"
            className="absolute left-0 w-[4px] h-5 bg-acc rounded-full"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 450, damping: 40 }}
          />
        )}
      </AnimatePresence>

      <Icon 
        size={16} 
        strokeWidth={active ? 2.5 : 1.75} 
        className={cn("transition-colors shrink-0", active ? "text-acc" : "group-hover:text-acc")} 
      />
      <span className="sidebar-label flex-1 truncate">{label}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* 
        PRECISE STACKING CONTEXT ORDER:
        1. Sidebar Container (z-600) -> ON TOP
        2. Backdrop Overlay (z-500) -> BEHIND SIDEBAR
        3. Trigger Button (z-40) -> AT BOTTOM 
      */}

      {/* 1. Main Sidebar Context */}
      <nav
        className={cn(
          "sidebar z-[600]",
          open && "open"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Branding Area (Solid Background) */}
        <div className="p-6 border-b border-b1 flex items-center justify-between shrink-0 bg-bg2">
          <Link
            href="/"
            className="flex items-center gap-3 no-underline group"
            onClick={() => setOpen(false)}
          >
            <div className="w-9 h-9 bg-acc rounded-lg flex items-center justify-center transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 shadow-lg shadow-acc/20 ring-2 ring-acc/10">
              <Zap size={18} className="text-bg fill-bg" strokeWidth={2.5} />
            </div>
            <div className="sidebar-title flex flex-col">
              <span className="text-[15px] font-bold text-t1 tracking-tight leading-none group-hover:text-acc transition-colors">@devhms</span>
              <span className="text-[10px] text-t3 mt-1.5 font-mono uppercase tracking-[0.2em] opacity-40">Ibrahim Salman</span>
            </div>
          </Link>
          
          {open && (
            <button
              onClick={() => setOpen(false)}
              className="md:hidden p-1.5 text-t2 hover:text-t1 bg-bg3 border border-b1 rounded-md transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation Links Area (Solid Background) */}
        <div className="flex-1 px-3 py-6 overflow-y-auto min-h-0 bg-bg2 custom-scrollbar">
          <div className="mb-10">
            <div className="px-4 mb-5 text-[10px] uppercase font-mono tracking-[0.25em] text-t3 opacity-30 select-none antialiased">
              Navigation
            </div>
            <div className="space-y-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  {...item}
                  Icon={item.icon}
                  active={isActive(item.href)}
                  onClick={() => setOpen(false)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer / Meta Data Area (Optimized Glass) */}
        <div className="p-6 border-t border-b1 bg-bg2/40 [-webkit-backdrop-filter:blur(8px)] backdrop-blur-md shrink-0 antialiased">
          <div className="text-[11px] font-mono text-t3 opacity-60 mb-5 leading-relaxed tracking-tight">
            UET Taxila · SE Sem 2
          </div>
          <div className="flex items-center gap-3 text-green text-[13px] font-medium tracking-tight">
            <span className="relative flex h-2.5 w-2.5">
              <span className="rotate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green shadow-[0_0_12px_rgba(21,128,61,0.7)]"></span>
            </span>
            Open to work
          </div>
        </div>
      </nav>

      {/* 2. Backdrop for Mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 [-webkit-backdrop-filter:blur(8px)] backdrop-blur-md z-[500] md:hidden backdrop-brightness-50"
          />
        )}
      </AnimatePresence>

      {/* 3. Mobile Menu Trigger (Hamburger) - MOVED TO BOTTOM FOR ISOLATION */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            className="md:hidden fixed top-4 left-4 z-40 bg-bg2 border border-b1 rounded-lg p-2.5 text-t1 shadow-xl active:scale-90 transition-all hover:border-acc/50 ring-1 ring-b1/20"
          >
            <Menu size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
