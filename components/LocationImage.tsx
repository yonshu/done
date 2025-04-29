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
  imageUrl = "https://th.bing.com/th/id/OIP.aT6akRdJcn93Y485Tny76wHaFc?w=224&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
}: Props) => {
  return (
    <div
      className={cn(
        "relative transition-all duration-300 w-full h-[300px]",
        variantStyles[variant],
        className
      )}
    >
      <Image 
        src={imageUrl} 
        alt="location-image" 
        fill 
        className="rounded-sm object-cover" 
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );
};

export default LocationImage;
