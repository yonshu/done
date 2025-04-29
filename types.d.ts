export interface Consular {
  id: number;
  title: string;  // Konsolosluğun adı
  rating: number; // konsolusluğun gidilme oranı
  description: string;  // Konsolosluk hakkında açıklama
  image: string;  // Konsolosluğun fotoğrafı
}

export interface AuthCredentials {
  fullName: string;
  email: string;
  password: string;
}

export interface ConsularParams {
  title: string;  // Konsolosluğun adı
  description: string;  // Konsolosluk hakkında açıklama
  image: string;  // Konsolosluğun fotoğrafı
}

export interface VisitedConsularParams {
  consularId: string;
  userId: string;
}