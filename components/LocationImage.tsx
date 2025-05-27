'use client';

import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

type LocationImageVariant =
  | "extraSmall"
  | "small"
  | "medium"
  | "regular"
  | "wide"
  | "squareSmall";

const variantStyles: Record<LocationImageVariant, string> = {
  extraSmall: "loc-image_extra_small",
  small: "loc-image_small",
  medium: "loc-image_medium",
  regular: "loc-image_regular",
  wide: "loc-image_wide",
  squareSmall: "w-[150px] h-[150px]", // ✅ Kare boyut
};

interface Props {
  className?: string;
  variant?: LocationImageVariant;
  imageUrl: string;
}

const LocationImage = ({
  className,
  variant = "squareSmall",
  imageUrl,
}: Props) => {
  // URL kontrolü ekleyin
  const isValidUrl = imageUrl && (imageUrl.startsWith('http') || imageUrl.startsWith('/'));

  if (!isValidUrl) {
    return (
      <div className={cn(
        "bg-gray-200 flex items-center justify-center",
        variantStyles[variant],
        className
      )}>
        <span>No image available</span>
      </div>
    );
  }

  return (
    <div className={cn(
      "relative transition-all duration-300 w-full h-[300px]",
      variantStyles[variant],
      className
    )}>
      <Image
        src={imageUrl}
        alt="location-image"
        fill
        className="rounded-sm object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={variant === "wide"} // Büyük resimler için priority ekleyin
        onError={(e) => {
          console.error("Image failed to load:", imageUrl);
          const target = e.target as HTMLImageElement;
          target.onerror = null; // Sonsuz döngüyü önle
          target.src = '/placeholder-image.jpg'; // Fallback resim
        }}
      />
    </div>
  );
};

export default LocationImage;