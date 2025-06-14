
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/app/(auth)/actions/auth";
import { FaMapMarkerAlt } from "react-icons/fa"; // Harita ikonu

const Header = () => {
  const pathname = usePathname();

  // Kesin route eşleştirme
  const isRoute1 = pathname === "/route1";
  const isRoute2 = pathname === "/route2";
  const isHome = pathname === "/"; // Ana sayfa için ayrı kontrol

  return (
    <header className="my-10 flex justify-between items-center gap-5">
      <Link href="/">
        <Image src="/icons/logo.svg" alt="logo" width={240} height={40} />
      </Link>

      <div className="flex items-center gap-8 bg-transparent">
      <Link
          href="/"
          className={`text-sm font-medium transition-colors pb-2 relative ${
            isHome // Sadece / için aktif
              ? "text-black dark:text-white font-semibold"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          <FaMapMarkerAlt
            size={20}
            className={isHome ? "opacity-100" : "opacity-60"}
          /> 
          {(isHome) && ( // Sadece /route1 için çizgi göster
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black dark:bg-white"></span>
          )}
        </Link>
        <Link
          href="/route1"
          className={`text-sm font-medium transition-colors pb-2 relative ${
            isRoute1 // Sadece /route1 için aktif
              ? "text-black dark:text-white font-semibold"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          Pera/Beyoğlu, Istanbul
          {(isRoute1) && ( // Sadece /route1 için çizgi göster
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black dark:bg-white"></span>
          )}
        </Link>
        <Link
          href="/route2"
          className={`text-sm font-medium transition-colors pb-2 relative ${
            isRoute2
              ? "text-black dark:text-white font-semibold"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          Kavaklıdere, Çankaya, Ankara
          {isRoute2 && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black dark:bg-white"></span>
          )}
        </Link>
      </div>

      <form action={logoutAction}>
        <Button variant="outline" size="sm">Logout</Button>
      </form>
    </header>
  );
};

export default Header;
