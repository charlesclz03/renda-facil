import { ContractData, Party } from '../../types/contract';

/**
 * Helper to format currency
 */
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(amount);
};

/**
 * Helper to format date to Portuguese long format (e.g., "12 de Janeiro de 2024")
 */
const formatDate = (dateString: string): string => {
  if (!dateString) return '___/___/___';
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Helper to generate the full name and details string for a party
 */
const generatePartyClause = (party: Party): string => {
  const statusMap: Record<string, string> = {
    single: 'solteiro(a)',
    married: 'casado(a)',
    divorced: 'divorciado(a)',
    widowed: 'viúvo(a)',
    separated: 'separado(a)',
  };

  return `**${party.firstName} ${party.lastName}**, ${statusMap[party.civilStatus || 'single']}, portador(a) do Cartão de Cidadão n.º ${party.ccNumber || '_________'}, válido até ${formatDate(party.ccValidity || '')}, contribuinte fiscal n.º ${party.nif}, residente em ${party.address}, ${party.postalCode} ${party.city}`;
};

/**
 * Main Generator Function
 */
export const generateContractMarkdown = async (data: ContractData): Promise<string> => {
  const { landlords, tenants, guarantors, property, terms } = data;

  const isPluralLandlords = landlords.length > 1;
  const isPluralTenants = tenants.length > 1;
  const hasGuarantor = guarantors.length > 0;

  // --- HEADER ---
  let markdown = `# CONTRATO DE ARRENDAMENTO HABITACIONAL\n\n`;

  // --- PARTIES ---
  markdown += `**ENTRE:**\n\n`;

  // Landlords (Primeiro Outorgante)
  markdown += `**PRIMEIRO${isPluralLandlords ? 'S' : ''} OUTORGANTE${isPluralLandlords ? 'S' : ''} (Senhorio${isPluralLandlords ? 's' : ''}):**\n\n`;
  landlords.forEach((l) => {
    markdown += `- ${generatePartyClause(l)}\n`;
  });

  markdown += `\n**E**\n\n`;

  // Tenants (Segundo Outorgante)
  markdown += `**SEGUNDO${isPluralTenants ? 'S' : ''} OUTORGANTE${isPluralTenants ? 'S' : ''} (Arrendatário${isPluralTenants ? 's' : ''}):**\n\n`;
  tenants.forEach((t) => {
    markdown += `- ${generatePartyClause(t)}\n`;
  });

  // Guarantors (Terceiro Outorgante)
  if (hasGuarantor) {
    markdown += `\n**E**\n\n`;
    markdown += `**TERCEIRO${guarantors.length > 1 ? 'S' : ''} OUTORGANTE${guarantors.length > 1 ? 'S' : ''} (Fiador${guarantors.length > 1 ? 'es' : ''}):**\n\n`;
    guarantors.forEach((g) => {
      markdown += `- ${generatePartyClause(g)}\n`;
    });
  }

  markdown += `\n---\n\n`;
  markdown += `É celebrado e reciprocamente aceite o presente Contrato de Arrendamento Urbano para Habitação, que se rege pelas cláusulas seguintes:\n\n`;

  // --- CLAUSE 1: OBJECT ---
  markdown += `### CLÁUSULA PRIMEIRA (Objeto)\n`;
  markdown += `O Primeiro Outorgante é dono e legítimo proprietário da fração autónoma designada pela tipologia **${property.typology}**, sita em **${property.address}, ${property.postalCode} ${property.city}**, inscrita na matriz predial sob o artigo **${property.articleNumber}**${property.licenseNumber ? `, com licença de utilização n.º **${property.licenseNumber}**` : ''}.\n\n`;
  markdown += `Pelo presente contrato, o Primeiro Outorgante dá de arrendamento ao Segundo Outorgante a referida fração, para fins exclusivamente habitacionais.\n\n`;

  // --- CLAUSE 2: DURATION ---
  markdown += `### CLÁUSULA SEGUNDA (Prazo e Duração)\n`;
  const startDateObj = new Date(terms.startDate);
  const endDateObj = terms.endDate ? new Date(terms.endDate) : new Date(startDateObj.setMonth(startDateObj.getMonth() + terms.durationMonths));
  
  markdown += `1. O presente contrato é celebrado pelo prazo de **${terms.durationMonths} meses**, com início em **${formatDate(terms.startDate)}** e termo em **${formatDate(endDateObj.toISOString())}**.\n`;
  
  if (terms.isRenewable) {
    markdown += `2. O contrato renova-se automaticamente por períodos sucessivos e iguais, salvo se qualquer das partes se opuser à renovação nos termos da lei.\n`;
  } else {
    markdown += `2. O presente contrato **NÃO É RENOVÁVEL**, caducando automaticamente no seu termo, devendo o Segundo Outorgante desocupar o locado nessa data.\n`;
  }
  markdown += `\n`;

  // --- CLAUSE 3: RENT ---
  markdown += `### CLÁUSULA TERCEIRA (Renda)\n`;
  markdown += `1. A renda mensal é de **${formatCurrency(terms.rentAmount)}**.\n`;
  markdown += `2. A renda vence-se no dia **${terms.paymentDay}** do mês anterior àquele a que respeita.\n`;
  
  if (terms.iban) {
    markdown += `3. O pagamento será efetuado por transferência bancária para o IBAN: **${terms.iban}**.\n`;
  }
  markdown += `\n`;

  // --- CLAUSE 4: DEPOSIT (CAUÇÃO) ---
  if (terms.securityDepositAmount || terms.advanceRentMonths) {
    markdown += `### CLÁUSULA QUARTA (Garantias)\n`;
    if (terms.advanceRentMonths) {
      markdown += `1. Com a assinatura deste contrato, o Segundo Outorgante entrega a quantia de **${formatCurrency(terms.rentAmount * terms.advanceRentMonths)}**, correspondente a **${terms.advanceRentMonths} meses** de renda.\n`;
    }
    if (terms.securityDepositAmount) {
      markdown += `2. A título de caução, para garantia do bom estado do imóvel, é entregue a quantia de **${formatCurrency(terms.securityDepositAmount)}**.\n`;
      markdown += `3. A caução não pode ser utilizada para pagamento de rendas e será devolvida no final do contrato, caso o imóvel seja entregue em bom estado.\n`;
    }
    markdown += `\n`;
  }

  // --- CLAUSE 5: EXPENSES ---
  markdown += `### CLÁUSULA QUINTA (Despesas)\n`;
  if (terms.utilityCap) {
    markdown += `1. O valor da renda inclui despesas com água e luz até ao limite mensal de **${formatCurrency(terms.utilityCap)}**. O excedente será suportado pelo Segundo Outorgante.\n`;
  } else {
    markdown += `1. Todas as despesas correntes (água, luz, gás, telecomunicações) são da exclusiva responsabilidade do Segundo Outorgante, que deverá celebrar os respetivos contratos em seu nome.\n`;
  }
  markdown += `2. As despesas de condomínio são da responsabilidade do Primeiro Outorgante.\n\n`;

  // --- CLAUSE: JOINT LIABILITY (SOLIDARIEDADE) - Only if multiple tenants ---
  const hasMultipleTenants = tenants.length > 1;
  if (hasMultipleTenants) {
    markdown += `### CLÁUSULA (Solidariedade)\n`;
    markdown += `Os Segundos Outorgantes assumem, solidariamente e em conjunto, todas as obrigações emergentes do presente contrato, podendo o Primeiro Outorgante exigir de qualquer um deles o cumprimento integral das mesmas.\n\n`;
  }

  // --- CLAUSE 6: GUARANTOR (Optional) ---
  if (hasGuarantor) {
    markdown += `### CLÁUSULA SEXTA (Fiança)\n`;
    markdown += `O Terceiro Outorgante constitui-se fiador e principal pagador de todas as obrigações do Segundo Outorgante emergentes deste contrato, renunciando expressamente ao benefício da excussão prévia.\n\n`;
  }

  // --- OPTIONAL CLAUSES FROM WIZARD ---
  // Import the clause questions to access templates
  const clauseNumber = hasGuarantor ? 7 : 6;
  let currentClauseNumber = clauseNumber;
  
  if (terms.selectedClauses) {
    try {
      // Dynamically import clause questions
      const { default: CLAUSE_QUESTIONS } = await import('./clauseQuestions');
      
      CLAUSE_QUESTIONS.forEach((question) => {
        const selectedAnswer = terms.selectedClauses?.[question.id];
        if (selectedAnswer && question.clauseTemplate) {
          const clauseText = question.clauseTemplate(selectedAnswer);
          if (clauseText) {
            const romanNumerals = ['SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA', 'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA'];
            const romanIndex = currentClauseNumber - (hasGuarantor ? 7 : 6);
            const romanNumeral = romanNumerals[romanIndex] || `${currentClauseNumber}ª`;
            
            // Determine category title
            const categoryTitles: Record<string, string> = {
              pets: 'Animais de Estimação',
              subletting: 'Subarrendamento',
              works: 'Obras e Benfeitorias',
              insurance: 'Seguro',
              rentUpdate: 'Atualização da Renda',
              earlyTermination: 'Denúncia Antecipada',
              lateFees: 'Pagamento Tardio',
              professionalUse: 'Uso Profissional'
            };
            
            const title = categoryTitles[question.category] || 'Disposições Especiais';
            markdown += `### CLÁUSULA ${romanNumeral} (${title})\n`;
            markdown += `${clauseText}\n\n`;
            currentClauseNumber++;
          }
        }
      });
    } catch (error) {
      console.warn('Could not load clause templates:', error);
    }
  }

  // --- CLAUSE: GENERAL (State and Conservation) ---
  const romanNumerals = ['SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA', 'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA', 'DÉCIMA TERCEIRA', 'DÉCIMA QUARTA'];
  const generalClauseIndex = currentClauseNumber - (hasGuarantor ? 7 : 6);
  const generalRomanNumeral = romanNumerals[generalClauseIndex] || `${currentClauseNumber}ª`;
  
  markdown += `### CLÁUSULA ${generalRomanNumeral} (Estado e Conservação)\n`;
  markdown += `1. O Segundo Outorgante declara receber o locado em bom estado de conservação, obrigando-se a mantê-lo e restituí-lo nas mesmas condições.\n`;
  
  // Only add works restriction if not already handled by clauses wizard
  if (!terms.selectedClauses?.works) {
    markdown += `2. Não são permitidas obras ou benfeitorias sem autorização escrita do Senhorio.\n`;
  }
  
  // Only add subletting restriction if not already handled by clauses wizard
  if (!terms.selectedClauses?.subletting) {
    markdown += `${!terms.selectedClauses?.works ? '3' : '2'}. É expressamente proibido o subarrendamento ou a cedência do locado a terceiros.\n`;
  }
  
  markdown += `\n`;
  currentClauseNumber++;

  // --- CLAUSE: GDPR ---
  const gdprClauseIndex = currentClauseNumber - (hasGuarantor ? 7 : 6);
  const gdprRomanNumeral = romanNumerals[gdprClauseIndex] || `${currentClauseNumber}ª`;
  markdown += `### CLÁUSULA ${gdprRomanNumeral} (Proteção de Dados)\n`;
  markdown += `As partes autorizam o tratamento dos seus dados pessoais para fins de execução deste contrato e cumprimento de obrigações legais (Autoridade Tributária, etc.), nos termos do RGPD.\n\n`;
  currentClauseNumber++;

  // --- CLAUSE: JURISDICTION ---
  const jurisdictionClauseIndex = currentClauseNumber - (hasGuarantor ? 7 : 6);
  const jurisdictionRomanNumeral = romanNumerals[jurisdictionClauseIndex] || `${currentClauseNumber}ª`;
  markdown += `### CLÁUSULA ${jurisdictionRomanNumeral} (Foro)\n`;
  markdown += `Para dirimir quaisquer litígios emergentes deste contrato, é competente o foro da Comarca de **${property.city}**.\n\n`;

  // --- SIGNATURES ---
  markdown += `---\n\n`;
  markdown += `Feito em **${data.placeOfSignature}**, aos **${formatDate(data.dateOfSignature)}**, em 3 exemplares.\n\n`;
  
  // Landlord signatures (including spouse if married)
  markdown += `**O(s) Senhorio(s):**\n\n`;
  landlords.forEach(landlord => {
    markdown += `___________________________\n`;
    markdown += `${landlord.firstName} ${landlord.lastName}\n\n`;
    if (landlord.civilStatus === 'married') {
      markdown += `___________________________\n`;
      markdown += `Cônjuge do Senhorio\n\n`;
    }
  });
  
  markdown += `**O(s) Arrendatário(s):**\n\n___________________________\n\n`;
  
  // Guarantor signatures (including spouse if married)
  if (hasGuarantor) {
    markdown += `**O(s) Fiador(es):**\n\n`;
    guarantors.forEach(guarantor => {
      markdown += `___________________________\n`;
      markdown += `${guarantor.firstName} ${guarantor.lastName}\n\n`;
      if (guarantor.civilStatus === 'married') {
        markdown += `___________________________\n`;
        markdown += `Cônjuge do Fiador\n\n`;
      }
    });
  }

  // --- ANEXO A: INVENTÁRIO ---
  if (terms.selectedClauses?.inventory) {
    markdown += `\n---\n\n`;
    markdown += `## ANEXO A – INVENTÁRIO / AUTO DE VISTORIA\n\n`;
    markdown += `O presente anexo faz parte integrante do Contrato de Arrendamento celebrado na data acima indicada.\n\n`;
    markdown += `**Estado do Imóvel e Bens Incluídos:**\n\n`;
    markdown += `${terms.selectedClauses.inventory}\n\n`;
    markdown += `**Assinaturas:**\n\n`;
    markdown += `Senhorio: ___________________________ Data: ___/___/___\n\n`;
    markdown += `Arrendatário: ________________________ Data: ___/___/___\n`;
  }

  return markdown;
};
