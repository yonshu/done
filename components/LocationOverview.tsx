'use client';

import React from "react";
import { Button } from "./ui/button";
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
  imageUrl: image // imageUrl yerine image kullanıyorsunuz
}: LocationOverviewProps) => {
  // Description'ı 255 karakterle sınırla ve ... ekle
  const truncatedDescription = description.length > 255
    ? `${description.substring(0, 255)}...`
    : description;
  return (
    <section className="location-overview flex flex-col md:flex-row gap-8 items-start">
      {/* LEFT COLUMN */}
      <div className="flex-1 flex flex-col gap-5">
        <h1>{title}</h1>

        <p className="loc-description">{truncatedDescription}</p>

        <Button className="loc-overview_btn">
          <p className="font-bebas-neue text-xl text-dark-100">Ziyaret ettim</p>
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