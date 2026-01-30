
import React, { useState } from 'react';
import { Search, UserPlus, Mail, Phone, ShoppingBag, Star, CloudUpload, Loader2, CheckCircle } from 'lucide-react';
import { Customer } from '../types';
import { syncToGoogleSheets } from '../services/sheetService';

const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Maria Oliveira', lastPurchase: '2023-10-15', totalSpent: 1250.00, preferences: ['Dresses', 'Elegante'] },
  { id: '2', name: 'João Santos', lastPurchase: '2023-10-18', totalSpent: 890.50, preferences: ['Tops', 'Casual'] },
  { id: '3', name: 'Ana Costa', lastPurchase: '2023-10-20', totalSpent: 2100.00, preferences: ['Bottoms', 'Premium'] },
  { id: '4', name: 'Carla Lima', lastPurchase: '2023-09-25', totalSpent: 450.00, preferences: ['Accessories'] },
];

const Customers: React.FC = () => {
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const handleSync = async (customer: Customer) => {
    setSyncingId(customer.id);
    try {
      await syncToGoogleSheets('customer', customer);
      setSyncingId("done-" + customer.id);
      setTimeout(() => setSyncingId(null), 3000);
    } catch (error) {
      alert("Erro ao sincronizar cliente.");
      setSyncingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar cliente por nome ou celular..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium">
          <UserPlus size={18} />
          Cadastrar Cliente
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Última Compra</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Total Gasto</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_CUSTOMERS.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{customer.name}</p>
                        <div className="flex gap-2 mt-1">
                          {customer.preferences.map(pref => (
                            <span key={pref} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-tight">
                              {pref}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full w-fit">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold">VIP</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(customer.lastPurchase).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">
                    R$ {customer.totalSpent.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleSync(customer)}
                        className={`p-2 rounded-lg transition-colors ${
                          syncingId === "done-" + customer.id ? 'bg-emerald-100 text-emerald-600' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                        }`}
                        title="Sincronizar com Planilha"
                      >
                        {syncingId === customer.id ? <Loader2 className="animate-spin" size={18} /> : 
                         syncingId === "done-" + customer.id ? <CheckCircle size={18} /> : <CloudUpload size={18} />}
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Phone size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Mail size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
          <p className="text-sm text-slate-500">Mostrando {MOCK_CUSTOMERS.length} clientes ativos na cidade</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-sm text-slate-600 disabled:opacity-50">Anterior</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded text-sm text-slate-600">Próximo</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customers;
