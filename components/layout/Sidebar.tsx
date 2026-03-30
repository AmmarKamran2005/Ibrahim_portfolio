"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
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
        "relative flex items-center gap-3 px-3.5 py-2 rounded-lg text-[13px] font-mono transition-colors group",
        active ? "text-t1" : "text-t2 hover:text-t1"
      )}
    >
      {/* Active Indicator (Framer Motion) */}
      <AnimatePresence>
        {active && (
          <m.div
            layoutId="sidebar-active"
            className="absolute left-0 w-[2px] h-4 bg-acc rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </AnimatePresence>

      <Icon 
        size={16} 
        strokeWidth={active ? 2 : 1.5} 
        className={cn("transition-transform group-hover:scale-110", active && "text-acc")} 
      />
      <span className="sidebar-label">{label}</span>

      {/* Subtle background hover */}
      {!active && (
        <m.div
          className="absolute inset-0 bg-bg3 opacity-0 group-hover:opacity-100 rounded-lg -z-10 transition-opacity"
        />
      )}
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
      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        className="md:hidden fixed top-3 left-3 z-[300] bg-bg3 border border-b1 rounded-lg p-1.5 text-t1 shadow-sm active:scale-95 transition-transform"
      >
        <Menu size={20} />
      </button>

      {/* Sidebar Navigation */}
      <nav
        className={cn(
          "sidebar",
          open && "open"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Header / Brand */}
        <div className="p-5 border-b border-b1 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 no-underline group"
            onClick={() => setOpen(false)}
          >
            <div className="w-8 h-8 bg-acc rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
              <Zap size={16} className="text-bg fill-bg" strokeWidth={2.5} />
            </div>
            <div className="sidebar-title">
              <div className="text-[14px] font-bold text-t1 leading-none tracking-tight">@devhms</div>
              <div className="text-[11px] text-t3 mt-0.5 font-mono">Ibrahim Salman</div>
            </div>
          </Link>
          
          {open && (
            <button
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="p-1 text-t2 hover:text-t1 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Links */}
        <div className="flex-1 px-2 py-4 overflow-y-auto space-y-6">
          <div>
            <div className="px-3.5 mb-3 text-[10px] uppercase tracking-[0.1em] text-t3 font-mono">
              Navigation
            </div>
            <div className="space-y-0.5">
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

        {/* Footer / Status */}
        <div className="p-5 border-top border-b1 text-[11px] font-mono text-t3 space-y-2 bg-bg2/50 backdrop-blur-sm">
          <div className="opacity-60">UET Taxila · SE Sem 2</div>
          <div className="flex items-center gap-2 text-green font-medium">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green"></span>
            </span>
            Open to work
          </div>
        </div>
      </nav>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[199] md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
