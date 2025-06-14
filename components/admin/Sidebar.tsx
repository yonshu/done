"use client";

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

  return (
    <div className="admin-sidebar w-80 min-w-[320px] bg-white shadow-md flex flex-col justify-between h-screen px-4 py-6">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2 px-2">
          <Image
            src="/icons/admin/logo.svg"
            alt="logo"
            height={37}
            width={37}
          />
          <h1 className="text-lg font-bold text-primary">Diplomatic History Routes</h1>
        </div>

        {/* Links */}
        <div className="mt-10 flex flex-col gap-4">
          {/* Normal linkler */}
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
                  <div className="relative size-5">
                    <Image
                      src={link.img}
                      alt="icon"
                      fill
                      className={`${isSelected ? "brightness-0 invert" : ""} object-contain`}
                    />
                  </div>
                  <p className={cn(isSelected ? "text-white" : "text-gray-800")}>
                    {link.text}
                  </p>
                </div>
              </Link>
            );
          })}

          {/* All Locations + Dropdown */}
          <div className="relative group">
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-2 rounded-md hover:bg-gray-100 transition-all cursor-pointer"
              )}
            >
              <div className="relative size-5">
                <Image
                  src="/icons/admin/location.svg"
                  alt="icon"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-gray-800">All Locations</p>
            </div>

            {/* Dropdown menu (hover ile görünür) */}
            <div className="absolute left-full top-0 ml-2 w-40 bg-white border shadow-md rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <Link href="/admin/locations/istanbul">
                <div className="px-4 py-2 text-sm hover:bg-gray-100">İstanbul</div>
              </Link>
              <Link href="/admin/locations/ankara">
                <div className="px-4 py-2 text-sm hover:bg-gray-100">Ankara</div>
              </Link>
            </div>
          </div>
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

          <div className="flex flex-col max-md:hidden">
            <p className="font-semibold text-dark-200">{session?.user?.name}</p>
            <p className="text-xs text-light-500">{session?.user?.email}</p>
          </div>
        </div>

        <form action={logoutAction}>
          <Button variant="outline" size="sm" className="h-8">
            Logout
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Sidebar;
