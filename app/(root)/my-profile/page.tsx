import React from "react";
import { Button } from "@/components/ui/button";
import { signOut } from "@/auth";
import LocationList from "@/components/LocationList";
import { sampleBooks } from "@/constants";

const Page = () => {
  return (
    <>
      <form
        action={async () => {
          "use server";

          await signOut();
        }}
        className="mb-10"
      >
        <Button>Logout</Button>
      </form>

      <LocationList title="Borrowed Books" books={sampleBooks} />
    </>
  );
};
export default Page;
