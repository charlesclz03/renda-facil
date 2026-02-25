import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// @ts-ignore
import pdfMake from "npm:pdfmake/build/pdfmake.js";
// @ts-ignore
import pdfFonts from "npm:pdfmake/build/vfs_fonts.js";

// Configure fonts
const vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;
if (vfs) {
  (pdfMake as any).vfs = vfs;
} else {
  console.error("Could not find vfs in pdfFonts");
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { contract, isDraft } = await req.json()

    if (!contract) {
      throw new Error('Contract data is required')
    }

    console.log("Generating PDF for contract:", contract.landlord?.name, "Draft:", isDraft);

    const docDefinition = {
      watermark: isDraft ? { text: 'RASCUNHO / DRAFT', color: 'gray', opacity: 0.1, bold: true, italics: false, fontSize: 60 } : undefined,
      content: [
        { text: 'CONTRATO DE ARRENDAMENTO', style: 'header' },
        { text: `Celebrado em: ${new Date().toLocaleDateString('pt-PT')}`, style: 'subheader' },
        { text: '\n' },
        { text: 'PRIMEIRO OUTORGANTE (Senhorio):', style: 'sectionHeader' },
        { text: `${contract.landlord?.name || 'N/A'}`, style: 'body' },
        { text: `NIF: ${contract.landlord?.nif || 'N/A'}`, style: 'body' },
        { text: '\n' },
        { text: 'SEGUNDO OUTORGANTE (Inquilino):', style: 'sectionHeader' },
        { text: `${contract.tenants?.[0]?.name || 'N/A'}`, style: 'body' },
        { text: `NIF: ${contract.tenants?.[0]?.nif || 'N/A'}`, style: 'body' },
        { text: '\n' },
        { text: 'CLÁUSULA PRIMEIRA (Objeto):', style: 'sectionHeader' },
        { text: `O Primeiro Outorgante é dono e legítimo possuidor da fração autónoma designada pela letra "${contract.property?.fraction || ''}", sita em ${contract.property?.address || 'N/A'}.`, style: 'body' },
        { text: '\n' },
        { text: 'CLÁUSULA SEGUNDA (Prazo):', style: 'sectionHeader' },
        { text: `O arrendamento é feito pelo prazo de ${contract.terms?.durationMonths || 12} meses, com início em ${contract.terms?.startDate || 'N/A'}.`, style: 'body' },
        { text: '\n' },
        { text: 'CLÁUSULA TERCEIRA (Renda):', style: 'sectionHeader' },
        { text: `A renda mensal é de €${contract.terms?.rentAmount || 0}, a pagar até ao dia ${contract.terms?.paymentDay || 8} do mês anterior aquele a que disser respeito.`, style: 'body' },
        { text: '\n\n' },
        { text: 'Assinaturas:', style: 'sectionHeader' },
        { text: '\n\n__________________________________________\n(Senhorio)', style: 'signature' },
        { text: '\n\n__________________________________________\n(Inquilino)', style: 'signature' },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          alignment: 'center',
          margin: [0, 0, 0, 10]
        },
        subheader: {
          fontSize: 12,
          italics: true,
          alignment: 'center',
          margin: [0, 0, 0, 20]
        },
        sectionHeader: {
          fontSize: 12,
          bold: true,
          margin: [0, 5, 0, 5]
        },
        body: {
          fontSize: 11,
          alignment: 'justify'
        },
        signature: {
          fontSize: 11,
          alignment: 'center'
        }
      }
    };

    const pdfDoc = pdfMake.createPdf(docDefinition);
    
    // In Deno/Edge, pdfMake.createPdf doesn't return a stream directly in the same way as Node.
    // We need to get the buffer.
    const pdfBuffer = await new Promise((resolve, reject) => {
      pdfDoc.getBuffer((buffer: any) => {
        resolve(buffer);
      });
    });

    return new Response(
      pdfBuffer as BodyInit,
      { 
        headers: { 
          ...corsHeaders,
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="contrato.pdf"'
        } 
      }
    )
  } catch (error: any) {
    console.error("PDF Generation Error:", error);
    return new Response(
      JSON.stringify({ error: error.message, stack: error.stack }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    )
  }
})
