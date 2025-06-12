import consular from "../consular.json";
import ImageKit from "imagekit";
import { locations } from "@/database/schema";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { config } from "dotenv";
import { eq } from "drizzle-orm";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle({ client: sql });

const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
});

const uploadToImageKit = async (
  url: string,
  fileName: string,
  folder: string,
) => {
  try {
    const response = await imagekit.upload({
      file: url,
      fileName,
      folder,
    });

    return response.filePath;
  } catch (error) {
    console.error("Error uploading image to ImageKit:", error);
  }
};

const seed = async () => {
  console.log("Seeding data...");

  try {
    for (const loc of consular) {
      const imageUrl = await uploadToImageKit(loc.image, `${loc.id}-${loc.title}`, "consulars");

      // Veritabanından mevcut lokasyonu kontrol et
      const existingLocation = await db.select().from(locations).where(eq(locations.title, loc.title)).limit(1);

      if (!existingLocation.length) {
        console.warn(`Detaylar bulunamadı: ${loc.title}`);
        continue;
      }

      const location = {
        ...loc,
        imageUrl: imageUrl || loc.image,
        madeBy: existingLocation[0].madeBy,
        architectural: existingLocation[0].architectural,
        yearOfProd: existingLocation[0].yearOfProd,
        architecturalStyle: existingLocation[0].architecturalStyle,
        originalUSe: existingLocation[0].originalUSe,
        todaysUse: existingLocation[0].todaysUse,
      };
      await db.insert(locations).values(location);
    }

    console.log("Data seeded successfully!");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
};

seed();