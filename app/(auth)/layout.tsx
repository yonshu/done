import { ReactNode } from "react";
import Image from "next/image";
// import { auth } from "@/auth";
// import { redirect } from "next/navigation";

const Layout = async ({ children }: { children: ReactNode }) => {
  // const session = await auth();

  // if (session) redirect("/");

  return (
<main className="flex flex-col md:flex-row h-screen w-full">
  {/* Sol kısım - Form */}
  <section className="w-full md:w-1/2 flex justify-center items-center bg-[#111] p-6">
    <div className="w-full max-w-md">
      <div className="flex items-center gap-3 mb-6">
        <Image src="/icons/logo.svg" alt="logo" width={180} height={180} />
        {/* <h1 className="text-3xl font-bold text-white">PeraYürüyüş</h1> */}
      </div>
      <div>{children}</div>
    </div>
  </section>

  {/* Sağ kısım - Görsel */}
  <section className="w-full md:w-1/2 h-64 md:h-full relative">
    <Image
      src="/images/auth-illustration.png"
      alt="auth illustration"
      layout="fill"
      objectFit="cover"
      className="w-full h-full"
    />
  </section>
</main>

  );
};

export default Layout;
