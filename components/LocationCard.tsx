'use client'; // Link bileşeni kullanıldığı için

import Link from "next/link";
import React from "react";
import LocationImage from "./LocationImage";

interface LocationCardProps {
  id: string;
  title: string;
  image: string;
}

const LocationCard = ({ id, title, image }: LocationCardProps) => {
  // Eğer başlık 17 karakterden uzunsa, sonuna "..." ekle
  const shortenedTitle = title.length > 17 ? title.slice(0, 17) + "..." : title;
  
  return (
    <li className="hover:scale-105 transition-transform duration-200">
      <Link href={`/location/${id}`} className="block">
        <LocationImage imageUrl={image} variant="squareSmall" />
        <div className="mt-2">
          <p className="cons-title font-medium truncate overflow-hidden whitespace-nowrap">
            {shortenedTitle}
          </p>
        </div>
      </Link>
    </li>
  );
};

export default LocationCard;