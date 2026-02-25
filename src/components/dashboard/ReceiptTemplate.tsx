"use client";

import { useApp } from '@/contexts/AppContext';

interface ReceiptTemplateProps {
  landlordName?: string;
  propertyAddress?: string;
}

export default function ReceiptTemplate({ landlordName = "[NOME DO SENHORIO]", propertyAddress = "[MORADA DO IMÓVEL]" }: ReceiptTemplateProps) {
  const { t } = useApp();

  // Function removed in favor of PDF generation

  const handleDownload = async () => {
    // Dynamically import html2pdf to avoid SSR issues
    const html2pdf = (await import('html2pdf.js')).default;
    
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; color: #333;">
        <div style="border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center;">
          <h1 style="margin: 0; font-size: 24px; text-transform: uppercase;">Recibo de Renda</h1>
          <div style="text-align: right;">
            <p style="margin: 5px 0;"><strong>Recibo N.º:</strong> _______________</p>
            <p style="margin: 5px 0;"><strong>Data:</strong> ___/___/______</p>
          </div>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 14px; text-transform: uppercase; color: #666; border-bottom: 1px solid #eee; padding-bottom: 5px;">Identificação do Senhorio</h2>
          <p><strong>Nome:</strong> ${landlordName}</p>
          <p><strong>NIF:</strong> _______________</p>
          <p><strong>Morada:</strong> _______________</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 14px; text-transform: uppercase; color: #666; border-bottom: 1px solid #eee; padding-bottom: 5px;">Identificação do Arrendatário</h2>
          <p><strong>Nome:</strong> _______________</p>
          <p><strong>NIF:</strong> _______________</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 14px; text-transform: uppercase; color: #666; border-bottom: 1px solid #eee; padding-bottom: 5px;">Imóvel</h2>
          <p><strong>Morada:</strong> ${propertyAddress}</p>
        </div>

        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 14px; text-transform: uppercase; color: #666; border-bottom: 1px solid #eee; padding-bottom: 5px;">Discriminação</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tr style="background-color: #f9f9f9;">
              <th style="text-align: left; padding: 10px; border: 1px solid #ddd;">Descrição</th>
              <th style="text-align: right; padding: 10px; border: 1px solid #ddd; width: 150px;">Valor</th>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd;">Renda do mês de _______________ de _______</td>
              <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">€_______</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd;">Despesas incluídas (água, luz, etc.)</td>
              <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">€_______</td>
            </tr>
            <tr style="font-weight: bold;">
              <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">TOTAL:</td>
              <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">€_______</td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom: 40px;">
          <h2 style="font-size: 14px; text-transform: uppercase; color: #666; border-bottom: 1px solid #eee; padding-bottom: 5px;">Declaração</h2>
          <p style="line-height: 1.6;">Declaro ter recebido do Arrendatário identificado a quantia acima discriminada, referente ao mês de _______________ de ${new Date().getFullYear()}.</p>
        </div>

        <div style="display: flex; justify-content: space-between; margin-top: 60px;">
          <div style="text-align: center; width: 200px;">
            <div style="border-top: 1px solid #333; padding-top: 10px;">Assinatura do Senhorio</div>
          </div>
        </div>

        <div style="margin-top: 50px; font-size: 10px; color: #999; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
          <p>Este documento é um modelo. O Senhorio deve emitir o recibo eletrónico no Portal das Finanças.</p>
        </div>
      </div>
    `;

    const opt = {
      margin: 10,
      filename: 'Modelo_Recibo_Renda.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Modelo de Recibo
    </button>
  );
}
