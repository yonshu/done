export const navigationLinks = [
  {
    href: "/locations",
    label: "Locations",  // Kütüphane yerine "Lokasyon"
  },

  {
    img: "/icons/user.svg",
    selectedImg: "/icons/user-fill.svg",
    href: "/my-profile",
    label: "My Profile",
  },
];

export const adminSideBarLinks = [
  {
    img: "/icons/admin/home.svg",
    route: "/admin",
    text: "Home",
  },
  {
    img: "/icons/admin/users.svg",
    route: "/admin/users",
    text: "All Users",
  },
  {
    img: "/icons/admin/consular.svg", // Kitaplar yerine konsolosluk simgesi
    route: "/admin/consulars",
    text: "All Consulars",  // Kitaplar yerine konsolosluklar
  },
  {
    img: "/icons/admin/bookmark.svg",
    route: "/admin/visited",
    text: "Visited Locations",  // "Borrow Requests" yerine "Visited Locations"
  },
  {
    img: "/icons/admin/user.svg",
    route: "/admin/account-requests",
    text: "Account Requests",
  },
];

export const FIELD_NAMES = {
  fullName: "Full name",
  email: "Email",
  password: "Password",
  universityCard: "Upload University ID Card",
};

export const FIELD_TYPES = {
  fullName: "text",
  email: "email",
  password: "password",
};

export const consulars = [
  {
    id: 1,
    title: "Rusya Sefaret Sarayı",
    rating: 5,
    description: "Rusya'nın Türkiye'deki resmi diplomatik temsilcisi olan Rusya Sefaret Sarayı, Rus vatandaşlarına vize işlemleri, konsolosluk hizmetleri ve diğer resmi işlemleri sunar.",
    image: "https://th.bing.com/th/id/OIP.0tTeBUoRYLXkKWkYk1b5AgHaEK?w=271&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 2,
    title: "Fransız Sefaret Sarayı",
    rating: 2,
    description: "Fransa'nın Türkiye'deki diplomatik temsilcisi olan Fransız Sefaret Sarayı, Fransız vatandaşlarına vize ve konsolosluk hizmetleri sunar. Ayrıca Fransız hükümeti adına resmi işlemler gerçekleştirilir.",
    image: "https://th.bing.com/th/id/OIP.4TxKSLL9PFHVDXxCEPyQ7QHaDa?w=282&h=161&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 3,
    title: "Birleşik Krallık Sefaret Sarayı",
    rating: 2,
    description: "Birleşik Krallık'ın Türkiye'deki temsilcisi olan Birleşik Krallık Sefaret Sarayı, Britanya vatandaşlarına pasaport işlemleri, vize başvuruları ve diğer konsolosluk hizmetleri sunar.",
    image: "https://th.bing.com/th/id/OIP.BouNH0-WamiALoUZpz6hxwHaEu?w=286&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 4,
    title: "Hollanda Sefaret Sarayı",
    rating: 4,
    description: "Hollanda Krallığı'nın Türkiye'deki konsolosluğu olan Hollanda Sefaret Sarayı, Hollanda vatandaşlarına vize hizmetleri, kimlik tespiti ve diğer konsolosluk hizmetlerini sağlar.",
    image: "https://th.bing.com/th/id/OIP.8V59BQH4E7h3D5BpD-nfZwHaFj?w=240&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 5,
    title: "İsveç Sefaret Sarayı",
    rating: 3,
    description: "İsveç Krallığı'nın Türkiye'deki diplomatik misyonu olan İsveç Sefaret Sarayı, İsveç vatandaşlarına pasaport işlemleri, vize başvuruları ve diğer resmi işlemlerle ilgili yardımcı olur.",
    image: "https://th.bing.com/th/id/OIP.rQ4nQ07mKXHDz3LVEH0UogHaE1?w=228&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 6,
    title: "Alman Sefaret Sarayı",
    rating: 3,
    description: "Almanya'nın Türkiye'deki resmi diplomatik temsilcisi olan Alman Sefaret Sarayı, Alman vatandaşlarına vize, pasaport ve diğer konsolosluk hizmetleri sunar.",
    image: "https://th.bing.com/th/id/OIP.quOi0qBuyt7GNjHPY-4XVAHaFj?w=226&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 7,
    title: "Amerikan Sefaret Sarayı",
    rating: 2,
    description: "Amerika Birleşik Devletleri'nin Türkiye'deki resmi diplomatik temsilcisi olan Amerikan Sefaret Sarayı, Amerikan vatandaşlarına konsolosluk hizmetleri ve vize başvuruları konusunda yardımcı olur.",
    image: "https://th.bing.com/th/id/OIP.oNmcnOe2R2NydEgXc67FGwHaE8?w=282&h=188&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 8,
    title: "Belçika Sefaret Sarayı",
    rating: 2,
    description: "Belçika Krallığı'nın Türkiye'deki diplomatik misyonu olan Belçika Sefaret Sarayı, Belçika vatandaşlarına vize işlemleri, kimlik tespiti ve diğer konsolosluk hizmetleri sağlar.",
    image: "https://th.bing.com/th/id/OIP.U0SKcp9gaPR7qRN8q1ULjAHaE8?w=273&h=183&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 9,
    title: "Japonya Sefareti (günümüzde Japonya Başkonsolosluğu)",
    rating: 5,
    description: "Japonya'nın Türkiye'deki konsolosluk temsilcisi olan Japonya Sefareti, Japon vatandaşlarına pasaport işlemleri ve diğer konsolosluk hizmetleri sunar.",
    image: "https://th.bing.com/th/id/OIP.8YCb-IiAGg_zA-trdU2amwHaD4?w=332&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
  {
    id: 10,
    title: "İtalya Sefaret Sarayı-Venedik Sarayı",
    rating: 4,
    description: "İtalya'nın Türkiye'deki diplomatik temsilcisi olan İtalya Sefaret Sarayı, İtalyan vatandaşlarına vize, pasaport ve diğer konsolosluk hizmetleri sunar.",
    image: "https://th.bing.com/th/id/OIP.UNoJqDbguW__ZMVM6R7iOwHaFl?w=227&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",  // Konsolosluk fotoğrafı
  },
];

