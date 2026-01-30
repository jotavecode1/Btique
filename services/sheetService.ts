
/**
 * SERVIÇO DE INTEGRAÇÃO COM GOOGLE SHEETS
 */

const SHEET_ID = "1UOrTtak50LqBC8YGLDlUlD_r2bSKlBhG_hQWWa4W7cg";
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;

// URL do seu Google Apps Script (implantado como Web App)
// Para que a edição funcione, você deve criar um Script no Google Sheets que receba o JSON e salve.
const WEBHOOK_URL = `https://script.google.com/macros/s/AKfycbx_placeholder_webhook/exec`; 

export interface SheetProduct {
  name: string;
  stock: number;
  price: number;
  rowIndex?: number; // Usado para identificar a linha na planilha
}

export const fetchInventoryFromSheets = async (): Promise<SheetProduct[]> => {
  try {
    const response = await fetch(CSV_URL);
    if (!response.ok) throw new Error("Falha ao buscar dados da planilha");
    
    const csvText = await response.text();
    const lines = csvText.split('\n');
    
    // Filtra linhas vazias e remove o cabeçalho
    const dataLines = lines.slice(1).filter(line => line.trim() !== '');
    
    return dataLines.map((line, index) => {
      // Divide por vírgula considerando que o valor pode ter vírgula se estiver entre aspas
      // Mas para um CSV simples de 3 colunas (produto, quantidade, valor):
      const parts = line.split(',').map(item => item.trim().replace(/^"|"$/g, ''));
      const [produto, quantidade, valor] = parts;

      return {
        name: produto || "Sem Nome",
        stock: parseInt(quantidade) || 0,
        // Limpa R$, espaços e converte , para . para garantir que seja um número
        price: parseFloat(valor?.replace(/[R$\s]/g, '').replace(',', '.')) || 0,
        rowIndex: index + 2 // Linha 1 é cabeçalho, dados começam na 2
      };
    });
  } catch (error) {
    console.error("Erro ao carregar planilha:", error);
    throw error;
  }
};

export const updateProductInSheets = async (product: SheetProduct) => {
  console.log("Atualizando na planilha:", product);
  try {
    // Simulando chamada ao Webhook do Apps Script
    // Se você tiver o Webhook real, descomente:
    /*
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({ action: 'update', sheetId: SHEET_ID, data: product })
    });
    */
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (err) {
    console.error("Erro no update:", err);
    throw err;
  }
};

export const deleteProductFromSheets = async (rowIndex: number) => {
  console.log("Removendo linha da planilha:", rowIndex);
  try {
    /*
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({ action: 'delete', sheetId: SHEET_ID, rowIndex })
    });
    */
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (err) {
    console.error("Erro no delete:", err);
    throw err;
  }
};

// Fix: Added missing syncToGoogleSheets function to resolve the import error in components/Customers.tsx
export const syncToGoogleSheets = async (type: string, data: any) => {
  console.log(`Sincronizando ${type} na planilha:`, data);
  try {
    /*
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({ action: 'sync', sheetId: SHEET_ID, type, data })
    });
    */
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (err) {
    console.error(`Erro ao sincronizar ${type}:`, err);
    throw err;
  }
};
