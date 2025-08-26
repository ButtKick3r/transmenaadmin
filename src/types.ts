export interface Partner {
  activated: boolean;
  verified: boolean;
  activeFrom: string | null;
  activeUntil: string | null;
  email: string;
  companyName: string;
  identifier: string;
  phoneNumber: string;
  membershipPlan: string;
  createdAt: string;
  directPhone: string | null;
  webpage: string | null;
  vat: string | null;
  employeeNumber: string | null;
  logo: string | null;
  companyCertificate: string | null;
  professionalLicense: string | null;
  servicesProvided: string[];
  branches: Branch[];
  updatedAt: string;
  address: string | null;
}

export interface Branch {
  address: string;
  country: string;
  city: string;
  phoneNumber: string;
  user: BranchUser;
}

export interface BranchUser {
  identifier: string;
  email: string;
  verified: boolean;
  name: string;
  createdAt: string;
  updatedAt: string;
  role: string;
}

export interface LoginResponse {
  token: string;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
  };
}

export interface FreightQuote {
  cargoType: string;
  width: number;
  length: number;
  budget: number | null;
  height: number;
  weight: number;
  identifier: string;
  createdAt: string;
  packagingType: string | null;
}

export interface FreightQuoteDetails {
  identifier: string;
  origin: string;
  destination: string;
  readyDate: string;
  transportMode: string;
  incoterms: string;
  cargoType: string;
  commodityDescription: string;
  deliveryDeadline: string | null;
  containerType: string | null;
  weight: number;
  length: number;
  width: number;
  height: number;
  vehicleType: string | null;
  packagingType: string | null;
  numberOfPieces: number | null;
  isStackable: boolean | null;
  budget: number | null;
  specialInstructions: string | null;
  frequency: string | null;
  shipmentType: string | null;
  annualVolume: string | null;
  serviceRequirements: string[];
  units: string;
  createdAt: string;
  updatedAt: string;
  partner: {
    companyName: string;
    email: string;
    phoneNumber: string | null;
    address: string | null;
    webpage: string | null;
  };
}