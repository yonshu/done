import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa"; // Harita ikonu

const Layout = async ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex flex-col md:flex-row h-screen w-full">
      {/* Sol kısım - Form */}
      <section className="w-full md:w-1/2 flex justify-center items-center bg-[#111] p-6 relative">
        {/* İyileştirilmiş Geri Dön Butonu */}
        <Link
          href="http://localhost:3001" //  domain gelmeli
          className="absolute top-6 left-6 flex items-center gap-2 group"
          aria-label="Ana sayfaya dön"
        >
          <span className="
            flex items-center justify-center
            w-10 h-10
            bg-white/10
            rounded-full
            group-hover:bg-white/20
            transition-all
            duration-200
            ease-in-out
            backdrop-blur-sm
          ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white group-hover:scale-110 transition-transform"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          <span className="
            text-white
            text-sm
            font-medium
            opacity-0
            group-hover:opacity-100
            transition-opacity
            duration-200
            whitespace-nowrap
          ">
            Ana Sayfaya Dön
          </span>
        </Link>
        
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <FaMapMarkerAlt
              width={380}
              height={380}
            />
          </div>
          <div>{children}</div>
        </div>
      </section>

      {/* Sağ kısım - Görsel */}
      <section className="w-full md:w-1/2 h-64 md:h-full relative">
        <Image
          src="/images/auth-illustration.png"
          fill
          style={{ objectFit: "cover" }}
          alt="Giriş sayfası ilustrasyonu"
          priority
        />
      </section>
    </main>
  );
};

export default Layout;