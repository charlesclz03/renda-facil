"use client";

import { useState, useEffect, useMemo } from 'react';
import { useApp } from '@/contexts/AppContext';
import { useContracts } from '@/hooks/useContracts';
import { Button } from '@/components/ui/Button';
import { generateContractMarkdown } from '@/lib/legal/contractGenerator';
import { generateFinancasGuideMarkdown } from '@/lib/legal/financasGuideGenerator';
import { ContractData, Party, Property, ContractTerms } from '@/types/contract';
import ReactMarkdown from 'react-markdown';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ToastContainer, ToastType } from '@/components/ui/Toast';

interface WizardStep4Props {
  draftId: string | null;
  onConfirm: () => void;
  onBack: () => void;
}

export default function WizardStep4({ draftId, onConfirm, onBack }: WizardStep4Props) {
  const { t } = useApp();
  const router = useRouter();
  const { getContract } = useContracts();
  const [contract, setContract] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string>('');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [refundWaiverAccepted, setRefundWaiverAccepted] = useState(false);
  const [signedFile, setSignedFile] = useState<File | null>(null);
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: ToastType }>>([]);

  const showToast = (message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  useEffect(() => {
    async function loadContract() {
      if (!draftId) return;
      setLoading(true);
      const { data, error } = await getContract(draftId);
      if (data) {
        setContract(data);
      }
      setLoading(false);
    }
    loadContract();
  }, [draftId, getContract]);

  const contractData = useMemo<ContractData | null>(() => {
    if (!contract) return null;

    // MAP SUPABASE DATA TO CONTRACT DATA
    const landlordData = contract.landlord_details || {};
    const tenantData = contract.tenant_details || {};
    const termsData = contract.contract_terms || {};
    const propertyDetails = termsData.propertyDetails || {};
    const guarantorData = termsData.guarantor;
    
    const landlords: Party[] = [{
      id: 'l1',
      type: 'landlord',
      firstName: landlordData.fullName?.split(' ')[0] || 'Senhorio',
      lastName: landlordData.fullName?.split(' ').slice(1).join(' ') || 'Nome',
      nif: landlordData.nif || '_________',
      email: landlordData.email || '',
      address: landlordData.address || '__________________________',
      city: landlordData.city || '________________',
      postalCode: landlordData.postalCode || '____-___',
      civilStatus: landlordData.civilStatus || 'single',
      ccNumber: landlordData.ccNumber || '_________',
      ccValidity: landlordData.ccValidity,
    }];

    const tenants: Party[] = [{
      id: 't1',
      type: 'tenant',
      firstName: tenantData.fullName?.split(' ')[0] || 'Inquilino',
      lastName: tenantData.fullName?.split(' ').slice(1).join(' ') || 'Nome',
      nif: tenantData.nif || '_________',
      email: tenantData.email || '',
      address: tenantData.address || '__________________________',
      city: tenantData.city || '________________',
      postalCode: tenantData.postalCode || '____-___',
      civilStatus: tenantData.civilStatus || 'single',
      ccNumber: tenantData.ccNumber || '_________',
      ccValidity: tenantData.ccValidity,
    }];

    const guarantors: Party[] = guarantorData ? [{
      id: 'g1',
      type: 'guarantor',
      firstName: guarantorData.fullName?.split(' ')[0] || 'Fiador',
      lastName: guarantorData.fullName?.split(' ').slice(1).join(' ') || 'Nome',
      nif: guarantorData.nif || '_________',
      email: guarantorData.email || '',
      address: guarantorData.address || '__________________________',
      city: guarantorData.city || '________________',
      postalCode: guarantorData.postalCode || '____-___',
      civilStatus: guarantorData.civilStatus || 'single',
      ccNumber: guarantorData.ccNumber || '_________',
      ccValidity: guarantorData.ccValidity,
    }] : [];

    const property: Property = {
      id: 'p1',
      address: contract.property_address || '__________________________',
      city: propertyDetails.city || '________________',
      postalCode: propertyDetails.postalCode || '____-___',
      typology: propertyDetails.bedrooms || 'T_',
      articleNumber: propertyDetails.articleNumber || '______',
      licenseNumber: propertyDetails.licenseNumber,
    };

    const terms: ContractTerms = {
      startDate: termsData.startDate || new Date().toISOString(),
      durationMonths: termsData.durationMonths || 12,
      isRenewable: termsData.isRenewable ?? false,
      rentAmount: termsData.rentAmount || 0,
      paymentDay: termsData.paymentDay || 8,
      paymentMethod: termsData.paymentMethod || 'transfer',
      securityDepositAmount: termsData.securityDeposit || 0,
      advanceRentMonths: termsData.advanceMonths || 0,
    };

    return {
      landlords,
      tenants,
      guarantors,
      property,
      terms,
      placeOfSignature: property.city !== '________________' ? property.city : 'Lisboa',
      dateOfSignature: new Date().toISOString(),
    };
  }, [contract]);

  // Generate Markdown when contract data is available
  useEffect(() => {
    if (!contractData) return;
    
    const generateMarkdown = async () => {
      const markdown = await generateContractMarkdown(contractData);
      setGeneratedMarkdown(markdown);
    };
    
    generateMarkdown();
  }, [contractData]);

  const getPayload = (isDraft = false) => {
    if (!contractData || !contractData.landlords?.[0] || !contractData.tenants?.[0]) return null;
    
    return {
      isDraft,
      contract: {
        landlord: {
          name: `${contractData.landlords[0].firstName} ${contractData.landlords[0].lastName}`,
          nif: contractData.landlords[0].nif,
          email: contractData.landlords[0].email
        },
        tenants: contractData.tenants.map(t => ({
          name: `${t.firstName} ${t.lastName}`,
          nif: t.nif,
          email: t.email
        })),
        property: {
          fraction: contractData.property.typology,
          address: contractData.property.address
        },
        terms: {
          durationMonths: contractData.terms.durationMonths,
          startDate: new Date(contractData.terms.startDate).toLocaleDateString('pt-PT'),
          rentAmount: contractData.terms.rentAmount,
          paymentDay: contractData.terms.paymentDay
        }
      }
    };
  };

  const handleDownloadPDF = async () => {
    const payload = getPayload(true);
    if (!payload) return;
    
    setIsGeneratingPDF(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-pdf', {
        body: payload,
      });

      if (error) throw error;

      if (data instanceof Blob) {
        const url = window.URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Contrato_Arrendamento.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        console.error('Unexpected response format:', data);
      }

    } catch (error) {
      console.error('PDF Generation failed:', error);
      showToast(t('contracts.wizard.steps.review.errorPdf'), 'error');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleDownloadGuide = async () => {
    if (!contractData) return;
    
    setIsGeneratingPDF(true);
    try {
      const markdown = generateFinancasGuideMarkdown(contractData);
      
      const blob = new Blob([markdown], { type: 'text/markdown' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Guia_Registo_Financas.md';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      showToast('Guia descarregado com sucesso!', 'success');

    } catch (error) {
      console.error('Guide Generation failed:', error);
      showToast('Erro ao gerar guia.', 'error');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleConfirm = async () => {
    const payload = getPayload(false);
    if (!payload) return;

    setIsSubmitting(true);
    try {
      // 1. Generate PDF first to get Base64
      const { data: pdfBlob, error: pdfError } = await supabase.functions.invoke('generate-pdf', {
        body: payload,
      });

      if (pdfError || !(pdfBlob instanceof Blob)) {
        throw new Error('Failed to generate PDF for signing');
      }

      // 2. Convert Blob to Base64
      const reader = new FileReader();
      const pdfBase64 = await new Promise<string>((resolve, reject) => {
        reader.onloadend = () => {
          const result = reader.result as string;
          const base64 = result.includes(',') ? result.split(',')[1] : result;
          if (base64) {
            resolve(base64);
          } else {
            reject(new Error('Failed to parse base64'));
          }
        };
        reader.onerror = reject;
        reader.readAsDataURL(pdfBlob);
      });

      // 3. Send to OpenSign
      const { data: opensignData, error: opensignError } = await supabase.functions.invoke('send-contract-opensign', {
        body: {
          contractId: draftId,
          contract: payload.contract,
          pdfBase64: pdfBase64
        }
      });

      if (opensignError) throw opensignError;

      showToast(t('contracts.wizard.steps.review.success'), 'success');
      
      // Call parent handler to update status in DB if needed
      onConfirm();
      
      // Redirect to dashboard
      router.push('/dashboard');

    } catch (error: any) {
      console.error('Signing failed:', error);
      showToast(`${t('contracts.wizard.steps.review.errorSend')} ${error.message || 'Unknown error'}`, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-brand"></div>
      </div>
    );
  }

  if (!contract) return null;

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
          {t('contracts.wizard.steps.review.title')}
        </h2>
        <p className="text-text-secondary dark:text-gray-400">
          {t('contracts.wizard.steps.review.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Contract Preview */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="bg-gray-50 dark:bg-gray-900/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h3 className="font-semibold text-gray-700 dark:text-gray-200 text-sm">
                {t('contracts.wizard.steps.review.previewTitle')}
              </h3>
              <div className="flex gap-3">
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedMarkdown)}
                  className="text-xs text-teal-600 hover:text-teal-700 font-medium"
                >
                  {t('contracts.wizard.steps.review.copyText')}
                </button>
                <button 
                  onClick={handleDownloadPDF}
                  disabled={isGeneratingPDF}
                  className="text-xs text-primary-brand hover:text-primary-brand/80 font-medium flex items-center gap-1"
                >
                  {isGeneratingPDF ? t('contracts.wizard.steps.review.generating') : t('contracts.wizard.steps.review.downloadPdf')}
                </button>
              </div>
            </div>
            <div className="relative p-8 max-h-[600px] overflow-y-auto bg-white text-black select-none">
              {/* Watermark Overlay */}
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center opacity-10 z-10 overflow-hidden">
                <div className="transform -rotate-45 text-6xl font-black text-gray-900 whitespace-nowrap">
                  RASCUNHO • PREVIEW
                </div>
                <div className="transform -rotate-45 text-6xl font-black text-gray-900 whitespace-nowrap mt-32">
                  RASCUNHO • PREVIEW
                </div>
                <div className="transform -rotate-45 text-6xl font-black text-gray-900 whitespace-nowrap mt-32">
                  RASCUNHO • PREVIEW
                </div>
              </div>
              
              <div id="contract-preview-content" className="prose prose-sm max-w-none prose-headings:font-bold prose-p:text-justify prose-li:text-justify relative z-0">
                <ReactMarkdown>
                  {generatedMarkdown}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Signers & Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-text-primary dark:text-white mb-6">
              {t('contracts.wizard.steps.review.signers')}
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('contracts.wizard.steps.review.landlord')}
                </p>
                <p className="text-sm font-medium text-text-primary dark:text-white">
                  {contract.landlord_details?.email || 'senhorio@rendafacil.pt'}
                </p>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('contracts.wizard.steps.review.tenant')}
                </p>
                <p className="text-sm font-medium text-text-primary dark:text-white">
                  {contract.tenant_details?.email || 'inquilino@email.com'}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {/* Refund Waiver Checkbox */}
              <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                <input
                  type="checkbox"
                  id="refundWaiver"
                  checked={refundWaiverAccepted}
                  onChange={(e) => setRefundWaiverAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 text-primary-brand border-gray-300 rounded focus:ring-primary-brand"
                />
                <label htmlFor="refundWaiver" className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed cursor-pointer">
                  {t('contracts.wizard.steps.review.refundWaiver')}
                </label>
              </div>

              <button
                onClick={handleConfirm}
                disabled={isSubmitting || !refundWaiverAccepted}
                className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 px-4 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{t('contracts.wizard.steps.review.sending')}</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{t('contracts.wizard.steps.review.confirmAndSend')}</span>
                  </>
                )}
              </button>
              
              <button
                onClick={onBack}
                className="w-full bg-white dark:bg-gray-800 border-2 border-teal-600 dark:border-teal-500 text-teal-600 dark:text-teal-500 font-medium py-3 px-4 rounded-lg hover:bg-teal-50 dark:hover:bg-gray-700 transition-colors"
              >
              {t('contracts.wizard.steps.review.makeChanges')}
              </button>
            </div>

            {/* Finanças Helper Button */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
               <button
                onClick={handleDownloadGuide}
                className="w-full flex items-center justify-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium py-3 px-4 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 011.414.586l4 4a1 1 0 01.586 1.414V19a2 2 0 01-2 2z" />
                </svg>
                <span>{t('contracts.wizard.steps.review.downloadFinancas')}</span>
              </button>
            </div>

            {/* Manual Sign / CMD Option */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  <div className="flex-1">
                    <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-1">
                      {t('contracts.wizard.steps.review.manualSign.title')}
                    </h4>
                    <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
                      {t('contracts.wizard.steps.review.manualSign.description')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={handleDownloadPDF}
                        disabled={isGeneratingPDF}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium disabled:opacity-50"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        {isGeneratingPDF ? t('contracts.wizard.steps.review.generating') : t('contracts.wizard.steps.review.manualSign.downloadDraft')}
                      </button>
                      <label className={`flex items-center justify-center gap-2 px-4 py-2 ${signedFile ? 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-white dark:bg-gray-800 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'} border rounded-lg hover:bg-amber-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium cursor-pointer`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          {signedFile ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          )}
                        </svg>
                        {signedFile ? t('contracts.wizard.steps.review.manualSign.fileSelected') : t('contracts.wizard.steps.review.manualSign.uploadSigned')}
                        <input
                          type="file"
                          accept=".pdf"
                          className="sr-only"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setSignedFile(file);
                              showToast(`${t('contracts.wizard.steps.review.manualSign.fileSelected')}: "${file.name}"`, 'success');
                            }
                          }}
                        />
                      </label>
                    </div>
                    {signedFile && (
                      <div className="mt-2 text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <span className="font-semibold">Ficheiro:</span> {signedFile.name}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
