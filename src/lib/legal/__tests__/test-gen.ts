import { generateContractMarkdown } from '../contractGenerator';
import { ContractData } from '../../../types/contract';

// MOCK DATA
const mockData: ContractData = {
  landlords: [
    {
      id: 'l1',
      type: 'landlord',
      firstName: 'João',
      lastName: 'Silva',
      nif: '123456789',
      email: 'joao@example.com',
      address: 'Rua do Ouro, 123',
      city: 'Lisboa',
      postalCode: '1000-001',
      civilStatus: 'married',
      ccNumber: '12345678',
      ccValidity: '2030-01-01'
    }
  ],
  tenants: [
    {
      id: 't1',
      type: 'tenant',
      firstName: 'Maria',
      lastName: 'Santos',
      nif: '987654321',
      email: 'maria@example.com',
      address: 'Av. da Liberdade, 50',
      city: 'Lisboa',
      postalCode: '1250-001',
      civilStatus: 'single',
      ccNumber: '87654321',
      ccValidity: '2028-05-20'
    }
  ],
  guarantors: [
    {
      id: 'g1',
      type: 'guarantor',
      firstName: 'Manuel',
      lastName: 'Ferreira',
      nif: '555555555',
      email: 'manuel@example.com',
      address: 'Rua da Prata, 10',
      city: 'Porto',
      postalCode: '4000-001',
      civilStatus: 'widowed',
      ccNumber: '11223344',
      ccValidity: '2029-12-31'
    }
  ],
  property: {
    id: 'p1',
    address: 'Rua das Flores, 25, 2º Esq',
    city: 'Lisboa',
    postalCode: '1200-001',
    typology: 'T2',
    articleNumber: 'U-1234',
    licenseNumber: '321/2000'
  },
  terms: {
    startDate: '2025-01-01',
    durationMonths: 12,
    isRenewable: true,
    rentAmount: 1200,
    paymentDay: 8,
    paymentMethod: 'transfer',
    iban: 'PT50 0000 1111 2222 3333 44',
    securityDepositAmount: 2400,
    advanceRentMonths: 1
  },
  placeOfSignature: 'Lisboa',
  dateOfSignature: '2024-12-20'
};

// RUN TEST
(async () => {
  console.log("--- GENERATING CONTRACT ---");
  const contractText = await generateContractMarkdown(mockData);
  console.log(contractText);

  // SIMPLE ASSERTIONS
  if (contractText.includes('João Silva')) console.log("✅ Landlord found");
  if (contractText.includes('Maria Santos')) console.log("✅ Tenant found");
  if (contractText.includes('Manuel Ferreira')) console.log("✅ Guarantor found");
  if (contractText.includes('1.200,00 €')) console.log("✅ Rent formatted correctly");
  if (contractText.includes('CLÁUSULA SEXTA (Fiança)')) console.log("✅ Guarantor clause present");
})();
