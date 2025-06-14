"use client";

import { usePathname } from "next/navigation";
import PeraMap from "../../components/PeraMap";
// import PeraMap from "../_components/PeraMap";

const Home = () => {
  const pathname = usePathname();

  return (
    <>
      {pathname === "/" && <PeraMap />}
      {pathname === "/route1" && (
        <div>Şu anda Pera/Beyoğlu, Istanbul sayfasındasınız</div>
      )}
      {pathname === "/route2" && (
        <div>Şu anda Kavaklıdere, Çankaya, Ankara sayfasındasınız</div>
      )}
    </>
  );
};

export default Home;