"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn, getInitials } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Session } from "next-auth";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/app/(auth)/actions/auth";

const Sidebar = ({ session }: { session: Session }) => {
  const pathname = usePathname();
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const minWidth = 250;
  const maxWidth = 500;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      
      const newWidth = e.clientX;
      if (newWidth >= minWidth && newWidth <= maxWidth) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  return (
    <div 
      ref={sidebarRef}
      className="admin-sidebar bg-white shadow-md flex flex-col justify-between h-screen px-4 py-6 relative"
      style={{ width: `${sidebarWidth}px`, minWidth: `${sidebarWidth}px` }}
    >
      {/* Resize handle */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize bg-gray-200 hover:bg-primary transition-colors"
        onMouseDown={startResizing}
      />
      
      <div className="overflow-hidden">
        {/* Logo */}
        <div className="flex items-center gap-2 px-2">
          <Image
            src="/icons/admin/logo.svg"
            alt="logo"
            height={37}
            width={37}
          />
          <h1 className="text-lg font-bold text-primary whitespace-nowrap">Diplomatic History Routes</h1>
        </div>

        {/* Links */}
        <div className="mt-10 flex flex-col gap-4">
          {[
            {
              text: "Home",
              route: "/admin",
              img: "/icons/admin/home.svg",
            },
            {
              text: "All Users",
              route: "/admin/users",
              img: "/icons/admin/users.svg",
            },
            {
              text: "All Locations",
              route: "/admin/locations",
              img: "/icons/admin/location.svg",
            }
          ].map((link) => {
            const isSelected =
              (link.route !== "/admin" &&
                pathname.includes(link.route) &&
                link.route.length > 1) ||
              pathname === link.route;

            return (
              <Link href={link.route} key={link.route}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-md hover:bg-gray-100 transition-all",
                    isSelected && "bg-black text-white shadow"
                  )}
                >
                  <div className="relative size-5 shrink-0">
                    <Image
                      src={link.img}
                      alt="icon"
                      fill
                      className={`${isSelected ? "brightness-0 invert" : ""} object-contain`}
                    />
                  </div>
                  <p className={cn(isSelected ? "text-white" : "text-gray-800", "whitespace-nowrap")}>
                    {link.text}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* User Info with Logout Button */}
      <div className="flex items-center justify-between px-4 mt-6">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-amber-100 text-primary font-semibold">
              {getInitials(session?.user?.name || "IN")}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col max-md:hidden overflow-hidden">
            <p className="font-semibold text-dark-200 truncate">{session?.user?.name}</p>
            <p className="text-xs text-light-500 truncate">{session?.user?.email}</p>
          </div>
        </div>

        <form action={logoutAction}>
          <Button variant="outline" size="sm" className="h-8 shrink-0">
            Logout
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Sidebar;