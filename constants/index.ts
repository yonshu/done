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
