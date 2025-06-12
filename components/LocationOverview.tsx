'use client';

import React from "react";
import LocationImage from "./LocationImage";
import { locations } from "@/database/schema";
import type { InferSelectModel } from "drizzle-orm";

type Location = InferSelectModel<typeof locations>;

interface LocationOverviewProps extends Location {
  title: string;
  description: string;
  imageUrl: string;
}

const LocationOverview = ({
  title,
  description,
  imageUrl: image
}: LocationOverviewProps) => {
  // Description'ı 455 karakterle sınırla ve ... ekle
  const truncatedDescription = description.length > 255
    ? `${description.substring(0, 255)}...`
    : description;

  return (
    <section className="location-overview flex flex-col md:flex-row gap-8 items-start">
      {/* LEFT COLUMN */}
      <div className="flex-1 flex flex-col gap-5">
        <h1 className="font-bold">{title}</h1>

        <p className="loc-description">{truncatedDescription}</p>

      </div>

      {/* RIGHT COLUMN */}
      <div className="flex-1">
        <LocationImage variant="wide" className="z-10" imageUrl={image} />
      </div>
    </section>
  );
};

export default LocationOverview;