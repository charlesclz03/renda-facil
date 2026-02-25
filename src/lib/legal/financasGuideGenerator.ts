import { ContractData } from '../../types/contract';

/**
 * Helper to format currency
 */
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(amount);
};

/**
 * Helper to format date
 */
const formatDate = (dateString: string): string => {
  if (!dateString) return '___/___/___';
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Generates the Markdown content for the Finanças Registration Guide
 */
export const generateFinancasGuideMarkdown = (data: ContractData): string => {
  const { terms, landlords, tenants, property } = data;
  
  // Calculate Stamp Duty (Imposto do Selo)
  // Rule: 10% of one month's rent
  const stampDuty = terms.rentAmount * 0.10;

  let markdown = `# Guia de Registo - Portal das Finanças\n\n`;
  
  markdown += `**Este documento serve de apoio ao preenchimento da declaração Modelo 2 (Comunicar Contrato) no Portal das Finanças.**\n\n`;
  
  markdown += `### 1. Dados do Contrato\n`;
  markdown += `Utilize estes dados para preencher os campos no Portal das Finanças:\n\n`;
  
  markdown += `| Campo no Portal | O que preencher |\n`;
  markdown += `| :--- | :--- |\n`;
  markdown += `| **Tipo de Contrato** | Arrendamento |\n`;
  markdown += `| **Finalidade** | Habitação Permanente |\n`;
  markdown += `| **Data de Início** | ${formatDate(terms.startDate)} |\n`;
  markdown += `| **Valor da Renda** | ${formatCurrency(terms.rentAmount)} |\n`;
  markdown += `| **Periodicidade** | Mensal |\n`;
  markdown += `| **Regime de Renda** | Renda Fixa |\n`;
  
  markdown += `\n### 2. Identificação do Imóvel\n`;
  markdown += `| Campo | Valor |\n`;
  markdown += `| :--- | :--- |\n`;
  markdown += `| **Artigo Matricial** | ${property.articleNumber} |\n`;
  markdown += `| **Fração** | ${property.typology} (ou Fração Autónoma se aplicável) |\n`;
  markdown += `| **Concelho/Freguesia** | ${property.city} (Verificar Caderneta Predial) |\n`;

  markdown += `\n### 3. Intervenientes\n`;
  
  markdown += `**Senhorio(s):**\n`;
  landlords.forEach(l => {
    markdown += `- NIF: **${l.nif}** (${l.firstName} ${l.lastName})\n`;
  });
  
  markdown += `\n**Inquilino(s):**\n`;
  tenants.forEach(t => {
    markdown += `- NIF: **${t.nif}** (${t.firstName} ${t.lastName})\n`;
    markdown += `  - País de Residência: Portugal (salvo indicação em contrário)\n`;
  });

  markdown += `\n### 4. Imposto do Selo (A Pagar)\n`;
  markdown += `> [!IMPORTANT]\n`;
  markdown += `> Nota Importante: O Imposto do Selo (10% do valor de uma renda) é da responsabilidade legal do Senhorio (Locador) e deve ser pago após o registo do contrato no Portal das Finanças.\n\n`;
  
  markdown += `**Cálculo:** 10% de uma renda mensal\n`;
  markdown += `**Valor a Pagar:** **${formatCurrency(stampDuty)}**\n\n`;
  
  markdown += `### 5. Instruções Passo-a-Passo\n`;
  markdown += `1. Aceda ao **Portal das Finanças** e inicie sessão.\n`;
  markdown += `2. Pesquise por **"Arrendamento"** na barra de pesquisa.\n`;
  markdown += `3. Selecione a opção **"Comunicar Contrato"**.\n`;
  markdown += `4. Preencha o formulário com os dados indicados acima.\n`;
  markdown += `5. Após submeter, será gerada uma referência Multibanco para pagamento do Imposto do Selo (${formatCurrency(stampDuty)}).\n`;
  markdown += `6. **Prazo:** O pagamento deve ser feito até ao final do mês seguinte ao do início do arrendamento.\n`;

  markdown += `\n---\n`;
  markdown += `*Nota: Este guia é gerado automaticamente pela Renda Fácil e não dispensa a consulta da legislação em vigor ou apoio de um contabilista.*`;

  return markdown;
};
