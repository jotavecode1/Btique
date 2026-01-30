
import React from 'react';
import { ShoppingBag, Table } from 'lucide-react';
import Inventory from './components/Inventory';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header Simplificado */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <ShoppingBag size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              Boutique<span className="text-indigo-600">Inventory</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Gestão Local Simplificada</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
            <Table size={14} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Planilha Ativa</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
            <img src="https://picsum.photos/100/100" alt="Admin" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Gerenciamento de Estoque</h2>
          <p className="text-slate-500">Visualize, edite e remova produtos sincronizados com o Google Sheets.</p>
        </div>
        <Inventory />
      </main>
    </div>
  );
};

export default App;
