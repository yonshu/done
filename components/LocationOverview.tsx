import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import LocationImage from "./LocationImage";
import { Consular } from "@/types";

const LocationOverview = ({ title, rating, description, image }: Consular) => {
  return (
    <section className="location-overview flex flex-col md:flex-row gap-8 items-start">
      {/* LEFT COLUMN */}
      <div className="flex-1 flex flex-col gap-5">
        <h1>{title}</h1>

        <div className="location-info">
          <p>
            <span className="font-semibold text-light-200">
              {" "}
              {/* İstersen buraya bir detay yazabilirsin */}{" "}
            </span>
          </p>

          <div className="flex flex-row items-center gap-1">
            <Image src="/icons/star.svg" alt="star" width={22} height={22} />
            <p>{rating}</p>
          </div>
        </div>

        <p className="loc-description">{description}</p>

        <Button className="loc-overview_btn">
          <Image
            src="/icons/location.svg"
            alt="locationTag"
            width={20}
            height={20}
          />
          <p className="font-bebas-neue text-xl text-dark-100">I Visited</p>
        </Button>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex-1">
        <LocationImage variant="wide" className="z-10" imageUrl={image} />
      </div>
    </section>
  );
};

export default LocationOverview;
