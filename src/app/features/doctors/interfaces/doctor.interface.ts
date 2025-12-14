export interface Doctor {
  id: string;
  fullName: string;
  specialization: string;
  rating: number;
  consultationFee: number;
  photoUrl?: string;
  email?: string;
}

// API response format (PascalCase)
export interface DoctorApi {
  Id: string;
  FullName: string;
  Specialization: string;
  Rating: number;
  ConsultationFee: number;
  PhotoUrl?: string;
  Email?: string;
}

export interface DoctorCreate {
  FullName: string;
  Specialization: string;
  Rating: number;
  ConsultationFee: number;
  PhotoUrl?: string;
  Email?: string;
}

