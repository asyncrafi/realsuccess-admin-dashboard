"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  CalendarDays,
  Users,
  Ticket,
  Clock,
  Megaphone,
  MessageSquare,
  Folder,
  Settings,
  LogOut,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "Events", href: "/events", icon: CalendarDays },
  { label: "Attendees", href: "/attendees", icon: Users },
  { label: "Tickets", href: "/tickets", icon: Ticket },
  { label: "Schedule", href: "/schedule", icon: Clock },
  { label: "Announcements", href: "/announcements", icon: Megaphone },
  { label: "Message Team", href: "/message-team", icon: MessageSquare },
  { label: "Resources", href: "/resources", icon: Folder },
  { label: "Settings", href: "/setting", icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function Sidebar({
  mobileOpen = false,
  onClose,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
    }
    onClose?.();
    router.push("/login");
  };

  const renderContent = (isCompact: boolean, isMobile = false) => (
    <div className="flex flex-col h-full gap-6">
      {/* Top Logo Container */}
      <div
        className={cn(
          "flex items-center pt-1 pb-1 transition-all duration-200",
          isCompact ? "justify-center px-0" : "justify-between px-2"
        )}
      >
        <Link
          href="/dashboard"
          onClick={() => isMobile && onClose?.()}
          className="inline-flex items-center justify-center focus:outline-none"
          title="Real Success Dashboard"
        >
          <Image
            src="/logo.png"
            alt="Real Success Logo"
            width={640}
            height={433}
            priority
            unoptimized
            className={cn(
              "object-contain select-none transition-all duration-300",
              isCompact ? "h-10 w-12" : "h-14 w-auto"
            )}
          />
        </Link>

        {isMobile && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname
            ? pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href))
            : false;

          return (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                onClick={() => isMobile && onClose?.()}
                aria-label={item.label}
                className={cn(
                  "flex items-center rounded-full text-sm font-semibold transition-all duration-200",
                  isCompact
                    ? "h-12 w-12 mx-auto justify-center px-0"
                    : "gap-3 px-5 py-3",
                  isActive
                    ? "bg-[oklch(0.48_0.1394_252.75)] text-white shadow-md shadow-[oklch(0.48_0.1394_252.75)]/25"
                    : "bg-white text-gray-700 hover:bg-gray-100/90 hover:text-gray-900 border border-gray-100"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 stroke-[2.2] flex-shrink-0",
                    isActive ? "text-white" : "text-gray-500"
                  )}
                />
                {!isCompact && (
                  <span className="truncate whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </Link>

              {/* Floating tooltip when collapsed */}
              {isCompact && (
                <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Logout Button */}
      <div className="relative group pt-2 border-t border-gray-200/70">
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log Out"
          className={cn(
            "flex items-center rounded-full text-sm font-semibold bg-white text-gray-700 hover:bg-red-50 hover:text-red-600 border border-gray-100 transition-all cursor-pointer",
            isCompact
              ? "h-12 w-12 mx-auto justify-center px-0"
              : "w-full gap-3 px-5 py-3"
          )}
        >
          <LogOut className="h-5 w-5 text-gray-500 group-hover:text-red-600 stroke-[2.2] flex-shrink-0 transition-colors" />
          {!isCompact && (
            <span className="truncate whitespace-nowrap">Log Out</span>
          )}
        </button>

        {isCompact && (
          <span className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 z-50">
            Log Out
          </span>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex relative flex-shrink-0 sticky top-0 h-screen bg-[#F4F5F8] flex-col border-r border-gray-200/70 select-none transition-[width,padding] duration-300 ease-in-out z-30",
          collapsed ? "w-[84px] px-3 py-5" : "w-72 p-5"
        )}
      >
        {/* Floating Edge Toggle Button */}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={
              collapsed
                ? "Expand sidebar (Ctrl+B)"
                : "Collapse sidebar (Ctrl+B)"
            }
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3.5 top-8 z-40 h-7 w-7 rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-[oklch(0.48_0.1394_252.75)] hover:border-[oklch(0.48_0.1394_252.75)]/40 hover:shadow-md flex items-center justify-center transition-all cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-3.5 w-3.5" />
            ) : (
              <PanelLeftClose className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        {renderContent(collapsed, false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full overflow-y-auto bg-[#F4F5F8] p-5 flex flex-col justify-start border-r border-gray-200/60 shadow-2xl select-none animate-in slide-in-from-left duration-200">
            {renderContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
