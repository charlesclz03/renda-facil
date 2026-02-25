export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed' | 'separated';
export type Gender = 'male' | 'female';

export interface Party {
  id: string;
  type: 'landlord' | 'tenant' | 'guarantor';
  firstName: string;
  lastName: string;
  nif: string; // Tax ID
  ccNumber?: string; // Citizen Card Number
  ccValidity?: string; // YYYY-MM-DD
  email: string;
  phone?: string;
  address: string;
  city: string;
  postalCode: string;
  civilStatus?: MaritalStatus;
  nationality?: string;
  birthDate?: string; // YYYY-MM-DD
  birthPlace?: string; // Freguesia/Concelho
}

export interface Property {
  id: string;
  address: string;
  city: string;
  postalCode: string;
  typology: string; // e.g., T2, T3
  articleNumber: string; // Artigo Matricial
  registryCode?: string; // Conservatória
  licenseNumber?: string; // Licença de Utilização
  licenseDate?: string; // YYYY-MM-DD
  energyCertificate?: string;
}

export interface ContractTerms {
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  durationMonths: number;
  isRenewable: boolean;
  rentAmount: number;
  paymentDay: number; // e.g., 8
  paymentMethod: 'transfer' | 'multibanco' | 'direct_debit';
  iban?: string;
  securityDepositAmount?: number; // Caução
  advanceRentMonths?: number; // Rendas adiantadas
  utilityCap?: number; // Max amount for utilities included (optional)
  selectedClauses?: Record<string, any>; // Selected clauses from clause wizard
}

export interface ContractData {
  landlords: Party[];
  tenants: Party[];
  guarantors: Party[];
  property: Property;
  terms: ContractTerms;
  placeOfSignature: string; // e.g., "Lisboa"
  dateOfSignature: string; // YYYY-MM-DD
}

// Extended type for usage throughout the app where JSON columns are parsed
import { Database } from './database.types';

export type ContractRow = Database['public']['Tables']['contracts']['Row'];

export interface TypedContract extends Omit<ContractRow, 'contract_terms' | 'landlord_details' | 'tenant_details'> {
  contract_terms: ContractTerms;
  landlord_details: Party | Party[]; // Legacy support for single object, ideally array
  tenant_details: Party | Party[];
}
