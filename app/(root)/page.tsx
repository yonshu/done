// import { db } from "@/database/drizzle";
// import { books, users } from "@/database/schema";
// import { auth } from "@/auth";
// import { desc } from "drizzle-orm";

import LocationList from "@/components/LocationList";
import LocationOverview from "@/components/LocationOverview";
import { consulars } from "@/constants";

const Home = () => <>
    <LocationOverview { ...consulars[0] } />

    <LocationList title="Other Locations" locations={consulars} containerClassName="mt-28" />
</>
export default Home;
