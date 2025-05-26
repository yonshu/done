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
};

export const FIELD_TYPES = {
  fullName: "text",
  email: "email",
  password: "password",
};

export const consulars = [
  {
    id: "1",
    title: "Rusya Sefaret Sarayı",
    madeBy: "Rus Çarlığı",
    architectural: "Gaspare Fossati",
    yearOfProd: "1838-1845",
    architecturalStyle: "Neoklasisizm ve Rus Ampir",
    originalUse: "Elçilik Binası",
    todaysUse: "Başkonsolosluk",
    imageUrl: "https://th.bing.com/th/id/OIP.0tTeBUoRYLXkKWkYk1b5AgHaEK?w=271&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Rusya'nın Türkiye'deki resmi diplomatik temsilcisi olan Rusya Sefaret Sarayı, Rus vatandaşlarına vize işlemleri, konsolosluk hizmetleri ve diğer resmi işlemleri sunar.",
    detailed: "Osmanlı-Rus ilişkilerinin tarihsel önemini yansıtan yapı, 1845'te Mimar Gaspare Fossati tarafından Neoklasik ve Rus Ampir üslubunda inşa edilmiştir. İtalya'dan getirilen mermerlerle dekore edilen yapı, anıtsal merdivenleri ve Boğaz manzaralı galerileriyle dikkat çeker. 1774 Küçük Kaynarca Antlaşması sonrasında kalıcı elçilik statüsü kazanan bina, günümüzde Rusya'nın diplomatik faaliyetlerine ev sahipliği yapmaktadır."
  },
  {
    id: "2",
    title: "Fransız Sefaret Sarayı",
    madeBy: "Fransa Krallığı",
    architectural: "Pierre Laurécisque",
    yearOfProd: "1839-1847",
    architecturalStyle: "Neoklasisizm ve Eklektik",
    originalUse: "Elçilik Binası",
    todaysUse: "Büyükelçilik Sarayı",
    imageUrl: "https://th.bing.com/th/id/OIP.4TxKSLL9PFHVDXxCEPyQ7QHaDa?w=282&h=161&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Fransa'nın Türkiye'deki diplomatik temsilcisi olan Fransız Sefaret Sarayı, Fransız vatandaşlarına vize ve konsolosluk hizmetleri sunar.",
    detailed: "Pera'daki en eski diplomatik yapılardan biri olan saray, 1721'de Pierre Vigné de Vigny tarafından yeniden tasarlanmıştır. Cephesinde 'Galya Horozu' ve 'Legion d'honneur' nişanı gibi semboller bulunur. Günümüzde Art Nouveau öğeler barındıran yapı, Fransız diplomatik kültürünün önemli bir temsilidir."
  },
  {
    id: "3",
    title: "İngiltere Sefaret Sarayı",
    madeBy: "İngiltere Krallığı",
    architectural: "Sir Charles Barry, W. J. Smith",
    yearOfProd: "1847-1848",
    architecturalStyle: "Neorönesans",
    originalUse: "Elçilik Binası",
    todaysUse: "Başkonsolosluk",
    imageUrl: "https://th.bing.com/th/id/OIP.BouNH0-WamiALoUZpz6hxwHaEu?w=286&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Birleşik Krallık'ın Türkiye'deki temsilcisi olan İngiltere Sefaret Sarayı, Britanya vatandaşlarına pasaport işlemleri ve vize başvuruları sunar.",
    detailed: "Lord Elgin'in girişimiyle inşa edilen yapı, demir-cam örtülü Palm Court avlusu ve altın yaldızlı süslemeleriyle dikkat çeker. Korint başlıklı sütunlar ve İngiliz-İtalyan üslubu, dönemin diplomatik mimarisinin özgün örneklerindendir."
  },
  {
    id: "4",
    title: "Hollanda Sefaret Sarayı",
    madeBy: "Hollanda Krallığı",
    architectural: "Barborini",
    yearOfProd: "1854-1858",
    architecturalStyle: "Neorönesans",
    originalUse: "Elçilik Binası",
    todaysUse: "Başkonsolosluk",
    imageUrl: "https://th.bing.com/th/id/OIP.8V59BQH4E7h3D5BpD-nfZwHaFj?w=240&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Hollanda Krallığı'nın Türkiye'deki konsolosluğu olan Hollanda Sefaret Sarayı, Hollanda vatandaşlarına konsolosluk hizmetleri sağlar.",
    detailed: "1611'de Cornelis Haga'nın İstanbul'a gelişiyle kurumsallaşan elçilik, 19. yüzyılda Barborini tarafından restore edilmiştir. İstiklal Caddesi ve Postacılar Sokağı'na açılan iki girişiyle dönemin Levanten mimarisini yansıtır."
  },
  {
    id: "5",
    title: "İsveç Sefaret Sarayı",
    madeBy: "İsveç Krallığı",
    architectural: "Domenico Pulgher",
    yearOfProd: "1869-1870",
    architecturalStyle: "Neorönesans",
    originalUse: "Elçilik Binası",
    todaysUse: "Başkonsolosluk",
    imageUrl: "https://th.bing.com/th/id/OIP.rQ4nQ07mKXHDz3LVEH0UogHaE1?w=228&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "İsveç Krallığı'nın Türkiye'deki diplomatik misyonu olan İsveç Sefaret Sarayı, İsveç vatandaşlarına konsolosluk hizmetleri sunar.",
    detailed: "İsveç'in yurtdışındaki en eski diplomatik yapısı olan bina, İtalyan geç Rönesans üslubunda tasarlanmıştır. Gustav tarzı yemek odası ve barok şifonyerler, İsveç malikanesi estetiğini yansıtır."
  },
  {
    id: "6",
    title: "Alman Sefaret Sarayı",
    madeBy: "II. Alman İmparatorluğu",
    architectural: "Hubert Goebbels, Albert Kortum",
    yearOfProd: "1874-1877",
    architecturalStyle: "Neorönesans",
    originalUse: "Elçilik Binası",
    todaysUse: "Başkonsolosluk",
    imageUrl: "https://th.bing.com/th/id/OIP.quOi0qBuyt7GNjHPY-4XVAHaFj?w=226&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Almanya'nın Türkiye'deki resmi diplomatik temsilcisi olan Alman Sefaret Sarayı, Alman vatandaşlarına konsolosluk hizmetleri sunar.",
    detailed: "Koyu kırmızı tonlar ve altın yaldızlı tavanlarıyla dikkat çeken yapı, Alman İmparatorluğu'nun ilk büyükelçilik binasıdır. Berlin Salonu ve vitraylı pencereleriyle dönemin temsiliyet mimarisinin önemli örneklerindendir."
  },
  {
    id: "7",
    title: "Amerikan Sefaret Sarayı",
    madeBy: "Corpi Ailesi",
    architectural: "Giacomo Leoni",
    yearOfProd: "1882",
    architecturalStyle: "Neorönesans",
    originalUse: "Konut",
    todaysUse: "Otel",
    imageUrl: "https://th.bing.com/th/id/OIP.oNmcnOe2R2NydEgXc67FGwHaE8?w=282&h=188&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Amerika Birleşik Devletleri'nin eski diplomatik temsilcisi olan Amerikan Sefaret Sarayı, günümüzde otel olarak hizmet vermektedir.",
    detailed: "Palazzo Corpi olarak bilinen yapı, Carrera mermeri ve Piemonte taşlarıyla inşa edilmiştir. İç mekândaki orijinal 'Son Akşam Yemeği' betimlemesi ve İtalyan palazzo üslubuyla dikkat çeker."
  },
  {
    id: "8",
    title: "Belçika Sefaret Sarayı",
    madeBy: "Evanthia ve Stavros Kebedgy",
    architectural: "Patroclos Michail Campanakis",
    yearOfProd: "19. yy. sonu",
    architecturalStyle: "Neoklasisizm",
    originalUse: "Kebeci Evi",
    todaysUse: "Belçika Başkonsolosluğu",
    imageUrl: "https://th.bing.com/th/id/OIP.U0SKcp9gaPR7qRN8q1ULjAHaE8?w=273&h=183&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Belçika Krallığı'nın Türkiye'deki diplomatik misyonu olan Belçika Sefaret Sarayı, Belçika vatandaşlarına konsolosluk hizmetleri sunar.",
    detailed: "Dorik düzenli sütunlar ve palmiye motifli kraliyet armasıyla karakterize edilen yapı, oryantalist seyahatler döneminin tanığıdır. Bodrum katında tarihte elçilik hapishanesi olarak kullanılan bölümler bulunur."
  },
  {
    id: "9",
    title: "Japonya Sefaret Sarayı",
    madeBy: "Pangilis Ailesi",
    architectural: "Bilinmiyor",
    yearOfProd: "1904",
    architecturalStyle: "Eklektisizm",
    originalUse: "Pangilis Bey Evi",
    todaysUse: "Başkonsolosluk Rezidansı",
    imageUrl: "https://th.bing.com/th/id/OIP.8YCb-IiAGg_zA-trdU2amwHaD4?w=332&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "Japonya'nın Türkiye'deki konsolosluk temsilcisi olan Japonya Sefareti, Japon vatandaşlarına konsolosluk hizmetleri sunar.",
    detailed: "Neobarok, Viktoriyen ve oryantalist motiflerin birleştiği yapıda Japone paravanlar ve rokoko üsluplu kabul salonu dikkat çeker. Osmanlı Bankası müdürü Pangilis Bey tarafından yaptırılmıştır."
  },
  {
    id: "10",
    title: "İtalya Sefaret Sarayı - Venedik Sarayı",
    madeBy: "Testa Ailesi",
    architectural: "Bilinmiyor",
    yearOfProd: "1695",
    architecturalStyle: "Neoklasisizm",
    originalUse: "Testa Ailesi Evi",
    todaysUse: "İtalyan Başkonsolosluğu",
    imageUrl: "https://th.bing.com/th/id/OIP.UNoJqDbguW__ZMVM6R7iOwHaFl?w=227&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    description: "İtalya'nın Türkiye'deki diplomatik temsilcisi olan İtalya Sefaret Sarayı, İtalyan vatandaşlarına konsolosluk hizmetleri sunar.",
    detailed: "1454'te kurumsallaşan Osmanlı-İtalyan ilişkilerinin simgesi olan yapı, Doge Giustiniano'nun büstü ve Venedik'ten getirilen sanat eserleriyle donatılmıştır. Tonoz örtülü balo salonu neoklasik bezemeleriyle öne çıkar."
}
];