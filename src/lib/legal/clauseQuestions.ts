/**
 * Clause Questions for "Who Wants to Be a Millionaire" Style Wizard
 * Based on Portuguese NRAU and common rental contract scenarios
 */

export interface ClauseAnswer {
  id: string;
  text: string;
  value: any; // The value to store in contract_terms
  hint?: string; // Legal explanation
}

export interface ClauseQuestion {
  id: string;
  category: 'pets' | 'subletting' | 'works' | 'insurance' | 'rentUpdate' | 'earlyTermination' | 'lateFees' | 'professionalUse' | 'inventory' | 'visits' | 'smoking' | 'furniture';
  questionText: string;
  legalContext?: string; // Legal reference (NRAU article, etc.)
  answers: ClauseAnswer[];
  mostCommon?: string; // Answer ID that most users choose
  clauseTemplate?: (answer: ClauseAnswer) => string; // Function to generate clause text
}

export const CLAUSE_QUESTIONS: ClauseQuestion[] = [
  // Question 1: Pets & Animals
  {
    id: 'pets',
    category: 'pets',
    questionText: 'contracts.wizard.clauses.questions.pets.text',
    legalContext: 'contracts.wizard.clauses.questions.pets.context',
    mostCommon: 'pets-allowed-small',
    answers: [
      {
        id: 'pets-allowed-all',
        text: 'contracts.wizard.clauses.questions.pets.answers.all.text',
        value: { allowed: true, types: 'all', deposit: false },
        hint: 'contracts.wizard.clauses.questions.pets.answers.all.hint'
      },
      {
        id: 'pets-allowed-small',
        text: 'contracts.wizard.clauses.questions.pets.answers.small.text',
        value: { allowed: true, types: 'small', deposit: true, depositMonths: 0.5 },
        hint: 'contracts.wizard.clauses.questions.pets.answers.small.hint'
      },
      {
        id: 'pets-approval',
        text: 'contracts.wizard.clauses.questions.pets.answers.approval.text',
        value: { allowed: 'approval', types: null, deposit: false },
        hint: 'contracts.wizard.clauses.questions.pets.answers.approval.hint'
      },
      {
        id: 'pets-no',
        text: 'contracts.wizard.clauses.questions.pets.answers.no.text',
        value: { allowed: false, types: null, deposit: false },
        hint: 'contracts.wizard.clauses.questions.pets.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false) {
        return 'É expressamente proibida a manutenção de animais de estimação no locado.';
      }
      if (answer.value.allowed === 'approval') {
        return 'A manutenção de animais de estimação no locado depende de autorização prévia e por escrito do Senhorio.';
      }
      const typeText = answer.value.types === 'all' 
        ? 'todos os tipos de animais de estimação'
        : 'animais de pequeno porte (gatos e cães até 10kg)';
      const depositText = answer.value.deposit 
        ? ` O Arrendatário compromete-se a entregar uma caução adicional de ${answer.value.depositMonths} meses de renda para cobrir eventuais danos causados pelos animais.`
        : '';
      return `É permitida a manutenção de ${typeText} no locado, desde que não causem incómodo aos vizinhos ou danos ao imóvel.${depositText}`;
    }
  },

  // Question 2: Subletting
  {
    id: 'subletting',
    category: 'subletting',
    questionText: 'contracts.wizard.clauses.questions.subletting.text',
    legalContext: 'contracts.wizard.clauses.questions.subletting.context',
    mostCommon: 'sublet-no',
    answers: [
      {
        id: 'sublet-yes-total',
        text: 'contracts.wizard.clauses.questions.subletting.answers.total.text',
        value: { allowed: true, type: 'total' },
        hint: 'contracts.wizard.clauses.questions.subletting.answers.total.hint'
      },
      {
        id: 'sublet-yes-partial',
        text: 'contracts.wizard.clauses.questions.subletting.answers.partial.text',
        value: { allowed: true, type: 'partial' },
        hint: 'contracts.wizard.clauses.questions.subletting.answers.partial.hint'
      },
      {
        id: 'sublet-approval',
        text: 'contracts.wizard.clauses.questions.subletting.answers.approval.text',
        value: { allowed: 'approval', type: null },
        hint: 'contracts.wizard.clauses.questions.subletting.answers.approval.hint'
      },
      {
        id: 'sublet-no',
        text: 'contracts.wizard.clauses.questions.subletting.answers.no.text',
        value: { allowed: false, type: null },
        hint: 'contracts.wizard.clauses.questions.subletting.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false) {
        return 'É expressamente proibido o subarrendamento, total ou parcial, bem como a cedência gratuita do locado a terceiros.';
      }
      if (answer.value.allowed === 'approval') {
        return 'O subarrendamento do locado, total ou parcial, está sujeito a autorização prévia e por escrito do Senhorio.';
      }
      const typeText = answer.value.type === 'total' 
        ? 'total ou parcial' 
        : 'parcial (limitado a um quarto)';
      return `É permitido o subarrendamento ${typeText} do locado, devendo o Arrendatário informar o Senhorio da identidade do subarrendatário.`;
    }
  },

  // Question 3: Works & Improvements
  {
    id: 'works',
    category: 'works',
    questionText: 'contracts.wizard.clauses.questions.works.text',
    legalContext: 'contracts.wizard.clauses.questions.works.context',
    mostCommon: 'works-minor',
    answers: [
      {
        id: 'works-yes',
        text: 'contracts.wizard.clauses.questions.works.answers.yes.text',
        value: { allowed: true, requiresApproval: false },
        hint: 'contracts.wizard.clauses.questions.works.answers.yes.hint'
      },
      {
        id: 'works-minor',
        text: 'contracts.wizard.clauses.questions.works.answers.minor.text',
        value: { allowed: 'minor', requiresApproval: false },
        hint: 'contracts.wizard.clauses.questions.works.answers.minor.hint'
      },
      {
        id: 'works-approval',
        text: 'contracts.wizard.clauses.questions.works.answers.approval.text',
        value: { allowed: 'approval', requiresApproval: true },
        hint: 'contracts.wizard.clauses.questions.works.answers.approval.hint'
      },
      {
        id: 'works-no',
        text: 'contracts.wizard.clauses.questions.works.answers.no.text',
        value: { allowed: false, requiresApproval: true },
        hint: 'contracts.wizard.clauses.questions.works.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false) {
        return 'Não são permitidas quaisquer obras, benfeitorias ou alterações no locado sem autorização expressa e por escrito do Senhorio.';
      }
      if (answer.value.allowed === 'minor') {
        return 'São permitidas obras de conservação menores (pintura, fixações na parede) que não alterem a estrutura ou configuração do imóvel. Obras de maior envergadura requerem autorização prévia do Senhorio.';
      }
      if (answer.value.allowed === 'approval') {
        return 'Qualquer obra, benfeitoria ou alteração no locado está sujeita a autorização prévia e por escrito do Senhorio. As obras não autorizadas deverão ser removidas e o locado restituído ao estado original.';
      }
      return 'O Arrendatário pode realizar obras e benfeitorias, devendo informar o Senhorio por escrito.';
    }
  },

  // Question 4: Insurance
  {
    id: 'insurance',
    category: 'insurance',
    questionText: 'contracts.wizard.clauses.questions.insurance.text',
    legalContext: 'contracts.wizard.clauses.questions.insurance.context',
    mostCommon: 'insurance-yes',
    answers: [
      {
        id: 'insurance-yes',
        text: 'contracts.wizard.clauses.questions.insurance.answers.yes.text',
        value: { required: true, minCoverage: 50000 },
        hint: 'contracts.wizard.clauses.questions.insurance.answers.yes.hint'
      },
      {
        id: 'insurance-recommended',
        text: 'contracts.wizard.clauses.questions.insurance.answers.recommended.text',
        value: { required: false, recommended: true },
        hint: 'contracts.wizard.clauses.questions.insurance.answers.recommended.hint'
      },
      {
        id: 'insurance-no',
        text: 'contracts.wizard.clauses.questions.insurance.answers.no.text',
        value: { required: false, recommended: false },
        hint: 'contracts.wizard.clauses.questions.insurance.answers.no.hint'
      },
      {
        id: 'insurance-landlord',
        text: 'contracts.wizard.clauses.questions.insurance.answers.landlord.text',
        value: { required: false, providedByLandlord: true },
        hint: 'contracts.wizard.clauses.questions.insurance.answers.landlord.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.required) {
        return `O Arrendatário obriga-se a manter, durante toda a vigência do contrato, um seguro de responsabilidade civil com cobertura mínima de €${answer.value.minCoverage.toLocaleString('pt-PT')}, devendo apresentar comprovativo ao Senhorio.`;
      }
      if (answer.value.recommended) {
        return 'É recomendado ao Arrendatário a subscrição de um seguro de responsabilidade civil para proteção de bens pessoais e responsabilidades.';
      }
      if (answer.value.providedByLandlord) {
        return 'O Senhorio manterá um seguro de responsabilidade civil sobre o imóvel, cujo custo está incluído na renda.';
      }
      return '';
    }
  },

  // Question 5: Rent Update
  {
    id: 'rentUpdate',
    category: 'rentUpdate',
    questionText: 'contracts.wizard.clauses.questions.rentUpdate.text',
    legalContext: 'contracts.wizard.clauses.questions.rentUpdate.context',
    mostCommon: 'rent-inflation',
    answers: [
      {
        id: 'rent-inflation',
        text: 'contracts.wizard.clauses.questions.rentUpdate.answers.inflation.text',
        value: { type: 'inflation', minPercentage: null },
        hint: 'contracts.wizard.clauses.questions.rentUpdate.answers.inflation.hint'
      },
      {
        id: 'rent-inflation-min',
        text: 'contracts.wizard.clauses.questions.rentUpdate.answers.min.text',
        value: { type: 'inflation', minPercentage: 2 },
        hint: 'contracts.wizard.clauses.questions.rentUpdate.answers.min.hint'
      },
      {
        id: 'rent-fixed',
        text: 'contracts.wizard.clauses.questions.rentUpdate.answers.fixed.text',
        value: { type: 'fixed', percentage: 2.5 },
        hint: 'contracts.wizard.clauses.questions.rentUpdate.answers.fixed.hint'
      },
      {
        id: 'rent-no-update',
        text: 'contracts.wizard.clauses.questions.rentUpdate.answers.none.text',
        value: { type: 'none', percentage: 0 },
        hint: 'contracts.wizard.clauses.questions.rentUpdate.answers.none.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.type === 'none') {
        return 'A renda permanecerá fixa durante toda a vigência do contrato, não havendo lugar a atualizações anuais.';
      }
      if (answer.value.type === 'fixed') {
        return `A renda será atualizada anualmente em ${answer.value.percentage}%, com efeitos no mês de aniversário do contrato.`;
      }
      if (answer.value.minPercentage) {
        return `A renda será atualizada anualmente de acordo com o coeficiente de atualização publicado pelo INE. Caso o coeficiente seja inferior a ${answer.value.minPercentage}%, aplicar-se-á este valor mínimo.`;
      }
      return 'A renda será atualizada anualmente de acordo com o coeficiente de atualização publicado pelo Instituto Nacional de Estatística (INE).';
    }
  },

  // Question 6: Early Termination
  {
    id: 'earlyTermination',
    category: 'earlyTermination',
    questionText: 'contracts.wizard.clauses.questions.earlyTermination.text',
    legalContext: 'contracts.wizard.clauses.questions.earlyTermination.context',
    mostCommon: 'early-penalty-2months',
    answers: [
      {
        id: 'early-penalty-2months',
        text: 'contracts.wizard.clauses.questions.earlyTermination.answers.months2.text',
        value: { allowed: true, penalty: 'months', penaltyAmount: 2 },
        hint: 'contracts.wizard.clauses.questions.earlyTermination.answers.months2.hint'
      },
      {
        id: 'early-penalty-1month',
        text: 'contracts.wizard.clauses.questions.earlyTermination.answers.months1.text',
        value: { allowed: true, penalty: 'months', penaltyAmount: 1 },
        hint: 'contracts.wizard.clauses.questions.earlyTermination.answers.months1.hint'
      },
      {
        id: 'early-legal',
        text: 'contracts.wizard.clauses.questions.earlyTermination.answers.legal.text',
        value: { allowed: true, penalty: 'none', noticeDays: 120 },
        hint: 'contracts.wizard.clauses.questions.earlyTermination.answers.legal.hint'
      },
      {
        id: 'early-no',
        text: 'contracts.wizard.clauses.questions.earlyTermination.answers.no.text',
        value: { allowed: false, penalty: 'full' },
        hint: 'contracts.wizard.clauses.questions.earlyTermination.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false) {
        return 'O Arrendatário não poderá denunciar o contrato antes do termo, salvo acordo escrito entre as partes.';
      }
      if (answer.value.penalty === 'none') {
        return 'O Arrendatário poderá denunciar o contrato, após decorrido um terço do prazo, mediante comunicação ao Senhorio com antecedência de 120 dias, nos termos do artigo 1098º do Código Civil.';
      }
      return `Em caso de denúncia antecipada do contrato pelo Arrendatário, este obriga-se a indemnizar o Senhorio em valor equivalente a ${answer.value.penaltyAmount} ${answer.value.penaltyAmount === 1 ? 'mês' : 'meses'} de renda.`;
    }
  },

  // Question 7: Late Payment
  {
    id: 'lateFees',
    category: 'lateFees',
    questionText: 'contracts.wizard.clauses.questions.lateFees.text',
    legalContext: 'contracts.wizard.clauses.questions.lateFees.context',
    mostCommon: 'late-interest',
    answers: [
      {
        id: 'late-interest',
        text: 'contracts.wizard.clauses.questions.lateFees.answers.interest.text',
        value: { penalty: 'legal', interestRate: 4 },
        hint: 'contracts.wizard.clauses.questions.lateFees.answers.interest.hint'
      },
      {
        id: 'late-fee',
        text: 'contracts.wizard.clauses.questions.lateFees.answers.fixed.text',
        value: { penalty: 'fixed', fixedFee: 25, interestRate: 4 },
        hint: 'contracts.wizard.clauses.questions.lateFees.answers.fixed.hint'
      },
      {
        id: 'late-warning',
        text: 'contracts.wizard.clauses.questions.lateFees.answers.warning.text',
        value: { penalty: 'warning', warningFirst: true, fixedFee: 25 },
        hint: 'contracts.wizard.clauses.questions.lateFees.answers.warning.hint'
      },
      {
        id: 'late-none',
        text: 'contracts.wizard.clauses.questions.lateFees.answers.none.text',
        value: { penalty: 'none', interestRate: 0 },
        hint: 'contracts.wizard.clauses.questions.lateFees.answers.none.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.penalty === 'none') {
        return '';
      }
      if (answer.value.penalty === 'warning') {
        return `Em caso de atraso no pagamento da renda, será emitida uma advertência na primeira ocorrência. Atrasos subsequentes incorrerão numa taxa administrativa de €${answer.value.fixedFee}, acrescida de juros de mora à taxa legal.`;
      }
      if (answer.value.penalty === 'fixed') {
        return `O atraso no pagamento da renda implicará o pagamento de uma taxa administrativa de €${answer.value.fixedFee}, acrescida de juros de mora à taxa legal em vigor (atualmente ${answer.value.interestRate}% ao ano).`;
      }
      return `O atraso no pagamento da renda ficará sujeito a juros de mora à taxa legal em vigor (atualmente ${answer.value.interestRate}% ao ano), calculados desde a data de vencimento.`;
    }
  },

  // Question 8: Professional Use
  {
    id: 'professionalUse',
    category: 'professionalUse',
    questionText: 'contracts.wizard.clauses.questions.professionalUse.text',
    legalContext: 'contracts.wizard.clauses.questions.professionalUse.context',
    mostCommon: 'prof-homeoffice',
    answers: [
      {
        id: 'prof-homeoffice',
        text: 'contracts.wizard.clauses.questions.professionalUse.answers.homeoffice.text',
        value: { allowed: true, type: 'homeoffice', clientVisits: false },
        hint: 'contracts.wizard.clauses.questions.professionalUse.answers.homeoffice.hint'
      },
      {
        id: 'prof-limited',
        text: 'contracts.wizard.clauses.questions.professionalUse.answers.limited.text',
        value: { allowed: true, type: 'limited', clientVisits: false },
        hint: 'contracts.wizard.clauses.questions.professionalUse.answers.limited.hint'
      },
      {
        id: 'prof-approval',
        text: 'contracts.wizard.clauses.questions.professionalUse.answers.approval.text',
        value: { allowed: 'approval', type: null, clientVisits: false },
        hint: 'contracts.wizard.clauses.questions.professionalUse.answers.approval.hint'
      },
      {
        id: 'prof-no',
        text: 'contracts.wizard.clauses.questions.professionalUse.answers.no.text',
        value: { allowed: false, type: 'residential', clientVisits: false },
        hint: 'contracts.wizard.clauses.questions.professionalUse.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false) {
        return 'O locado destina-se exclusivamente a habitação, sendo proibido o exercício de qualquer atividade profissional ou comercial no imóvel.';
      }
      if (answer.value.allowed === 'approval') {
        return 'O exercício de atividades profissionais no locado está sujeito a autorização prévia e por escrito do Senhorio, que avaliará a compatibilidade com o uso habitacional.';
      }
      if (answer.value.type === 'homeoffice') {
        return 'É permitido o uso do locado para trabalho remoto (home office), desde que não implique receber clientes ou público no imóvel.';
      }
      return 'É permitido o exercício de atividades profissionais no locado, desde que não impliquem movimento de público, alteração da configuração do imóvel, ou incómodo aos vizinhos.';
    }
  },

  // Question 9: Property Inventory (Vistoria)
  {
    id: 'inventory',
    category: 'inventory',
    questionText: 'contracts.wizard.clauses.questions.inventory.text',
    legalContext: 'contracts.wizard.clauses.questions.inventory.context',
    mostCommon: 'inventory-yes-photo',
    answers: [
      {
        id: 'inventory-yes-photo',
        text: 'contracts.wizard.clauses.questions.inventory.answers.photo.text',
        value: { required: true, withPhotos: true, withInventory: true },
        hint: 'contracts.wizard.clauses.questions.inventory.answers.photo.hint'
      },
      {
        id: 'inventory-yes',
        text: 'contracts.wizard.clauses.questions.inventory.answers.written.text',
        value: { required: true, withPhotos: false, withInventory: true },
        hint: 'contracts.wizard.clauses.questions.inventory.answers.written.hint'
      },
      {
        id: 'inventory-declaration',
        text: 'contracts.wizard.clauses.questions.inventory.answers.declaration.text',
        value: { required: false, withPhotos: false, withInventory: false },
        hint: 'contracts.wizard.clauses.questions.inventory.answers.declaration.hint'
      },
      {
        id: 'inventory-no',
        text: 'contracts.wizard.clauses.questions.inventory.answers.no.text',
        value: { required: false, withPhotos: false, withInventory: false },
        hint: 'contracts.wizard.clauses.questions.inventory.answers.no.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (!answer.value.required) {
        return 'O Segundo Outorgante declara receber o locado em bom estado de conservação, sem necessidade de vistoria formal.';
      }
      if (answer.value.withPhotos) {
        return 'Será realizada uma vistoria detalhada do imóvel no início do contrato, com registo fotográfico e descrição do estado de conservação de todos os compartimentos e equipamentos. Uma segunda vistoria será efetuada aquando da devolução do locado, para comparação com o estado inicial.';
      }
      return 'Será realizada uma vistoria inicial do locado, com descrição por escrito do estado de conservação do imóvel e seus equipamentos. Uma vistoria final será realizada no momento da entrega do locado.';
    }
  },

  // Question 10: Landlord Visits
  {
    id: 'landlordVisits',
    category: 'visits',
    questionText: 'contracts.wizard.clauses.questions.visits.text',
    legalContext: 'contracts.wizard.clauses.questions.visits.context',
    mostCommon: 'visits-notice',
    answers: [
      {
        id: 'visits-notice',
        text: 'contracts.wizard.clauses.questions.visits.answers.notice.text',
        value: { allowed: true, noticeDays: 2, emergencyAccess: true },
        hint: 'contracts.wizard.clauses.questions.visits.answers.notice.hint'
      },
      {
        id: 'visits-24h',
        text: 'contracts.wizard.clauses.questions.visits.answers.h24.text',
        value: { allowed: true, noticeDays: 1, emergencyAccess: true },
        hint: 'contracts.wizard.clauses.questions.visits.answers.h24.hint'
      },
      {
        id: 'visits-emergency',
        text: 'contracts.wizard.clauses.questions.visits.answers.emergency.text',
        value: { allowed: false, noticeDays: 0, emergencyAccess: true },
        hint: 'contracts.wizard.clauses.questions.visits.answers.emergency.hint'
      },
      {
        id: 'visits-agreed',
        text: 'contracts.wizard.clauses.questions.visits.answers.mutual.text',
        value: { allowed: 'mutual', noticeDays: 0, emergencyAccess: true },
        hint: 'contracts.wizard.clauses.questions.visits.answers.mutual.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (!answer.value.allowed && answer.value.emergencyAccess) {
        return 'O Senhorio apenas poderá aceder ao locado em situações de emergência (incêndio, inundação, fuga de gás) ou mediante autorização expressa do Arrendatário.';
      }
      if (answer.value.allowed === 'mutual') {
        return 'O Senhorio poderá visitar o locado mediante acordo prévio com o Arrendatário, respeitando o direito à privacidade deste. Em situações de emergência, o acesso será permitido.';
      }
      return `O Senhorio poderá realizar vistorias ao locado mediante aviso prévio de ${answer.value.noticeDays === 1 ? '24 horas' : answer.value.noticeDays + ' dias'} ao Arrendatário. Em situações de emergência (risco de dano grave), o acesso será imediato e sem necessidade de aviso prévio.`;
    }
  },

  // Question 11: Smoking Policy
  {
    id: 'smoking',
    category: 'smoking',
    questionText: 'contracts.wizard.clauses.questions.smoking.text',
    legalContext: 'contracts.wizard.clauses.questions.smoking.context',
    mostCommon: 'smoking-no',
    answers: [
      {
        id: 'smoking-no',
        text: 'contracts.wizard.clauses.questions.smoking.answers.no.text',
        value: { allowed: false, balcony: false },
        hint: 'contracts.wizard.clauses.questions.smoking.answers.no.hint'
      },
      {
        id: 'smoking-balcony',
        text: 'contracts.wizard.clauses.questions.smoking.answers.balcony.text',
        value: { allowed: false, balcony: true },
        hint: 'contracts.wizard.clauses.questions.smoking.answers.balcony.hint'
      },
      {
        id: 'smoking-yes',
        text: 'contracts.wizard.clauses.questions.smoking.answers.yes.text',
        value: { allowed: true, balcony: true },
        hint: 'contracts.wizard.clauses.questions.smoking.answers.yes.hint'
      },
      {
        id: 'smoking-nopreference',
        text: 'contracts.wizard.clauses.questions.smoking.answers.unspecified.text',
        value: { allowed: 'unspecified', balcony: true },
        hint: 'contracts.wizard.clauses.questions.smoking.answers.unspecified.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (answer.value.allowed === false && !answer.value.balcony) {
        return 'É expressamente proibido fumar no interior do locado, incluindo varandas e áreas exteriores privativas.';
      }
      if (answer.value.allowed === false && answer.value.balcony) {
        return 'É proibido fumar no interior do locado. O Arrendatário poderá fumar exclusivamente em varandas ou áreas exteriores.';
      }
      if (answer.value.allowed === 'unspecified') {
        return '';
      }
      return 'É permitido fumar no interior do locado, devendo o Arrendatário garantir a adequada ventilação e limpeza dos espaços.';
    }
  },

  // Question 12: Furniture & Appliances
  {
    id: 'furniture',
    category: 'furniture',
    questionText: 'contracts.wizard.clauses.questions.furniture.text',
    legalContext: 'contracts.wizard.clauses.questions.furniture.context',
    mostCommon: 'furniture-landlord',
    answers: [
      {
        id: 'furniture-landlord',
        text: 'contracts.wizard.clauses.questions.furniture.answers.landlord.text',
        value: { furnished: true, landlordResponsibility: true, tenantCare: true },
        hint: 'contracts.wizard.clauses.questions.furniture.answers.landlord.hint'
      },
      {
        id: 'furniture-shared',
        text: 'contracts.wizard.clauses.questions.furniture.answers.shared.text',
        value: { furnished: true, landlordResponsibility: 'normal-wear', tenantCare: true },
        hint: 'contracts.wizard.clauses.questions.furniture.answers.shared.hint'
      },
      {
        id: 'furniture-tenant',
        text: 'contracts.wizard.clauses.questions.furniture.answers.tenant.text',
        value: { furnished: true, landlordResponsibility: false, tenantCare: true },
        hint: 'contracts.wizard.clauses.questions.furniture.answers.tenant.hint'
      },
      {
        id: 'furniture-unfurnished',
        text: 'contracts.wizard.clauses.questions.furniture.answers.unfurnished.text',
        value: { furnished: false, landlordResponsibility: false, tenantCare: false },
        hint: 'contracts.wizard.clauses.questions.furniture.answers.unfurnished.hint'
      }
    ],
    clauseTemplate: (answer) => {
      if (!answer.value.furnished) {
        return '';
      }
      if (answer.value.landlordResponsibility === true) {
        return 'O locado é entregue mobilado e equipado conforme inventário anexo. O Senhorio é responsável pela reparação ou substituição de mobília e eletrodomésticos que apresentem defeitos resultantes de desgaste normal, devendo o Arrendatário comunicar prontamente qualquer anomalia.';
      }
      if (answer.value.landlordResponsibility === 'normal-wear') {
        return 'O locado é entregue mobilado e equipado conforme inventário anexo. O Senhorio responsabiliza-se por reparações resultantes de desgaste normal, enquanto o Arrendatário suporta os custos de danos causados por uso indevido ou negligência.';
      }
      return 'O locado é entregue mobilado e equipado. O Arrendatário assume a responsabilidade pela manutenção e conservação da mobília e equipamentos, devendo restituí-los em bom estado de funcionamento no final do contrato.';
    }
  }
];

export default CLAUSE_QUESTIONS;
