import redis from "@/database/redis";

import { Ratelimit } from '@upstash/ratelimit';



const ratelimit = new Ratelimit({

  redis,

  limiter: Ratelimit.fixedWindow(10, "1m"),

  analytics: true,

  prefix: "@upstash/ratelimit",

});



// Rate limiting işlemini sarmalayan bir fonksiyon

const limit = async (identifier: string) => {

  try {

    return await ratelimit.limit(identifier);

  } catch (error) {

    console.error("Rate limiting error:", error);

    // Hata durumunda varsayılan olarak başarılı kabul et

    return { success: true };

  }

};



export default { limit };