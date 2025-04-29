import Link from "next/link";
import React from "react";
import LocationImage from "./LocationImage";
import { Consular } from "@/types";

const LocationCard = ({ id, title, image }: Consular) => {
   // Eğer başlık 17 karakterden uzunsa, sonuna "..." ekle
   const shortenedTitle = title.length > 17 ? title.slice(0, 17) + "..." : title;
 
   return (
     <li>
       <Link href={`/location/${id}`}>
         <LocationImage imageUrl={image} />
         <div>
           <p className="cons-title">{shortenedTitle}</p>
         </div>
       </Link>
     </li>
   );
 };
 
export default LocationCard;