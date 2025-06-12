import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import LocationForm from "@/components/admin/forms/LocartionForm";

const Page = () => {
  return (
    <>
      <Button asChild className="back-btn">
        <Link href="/admin/books">Go Back</Link>
      </Button>

      <section className="w-full max-w-2xl">
        <LocationForm />
      </section>
    </>
  );
};
export default Page;
