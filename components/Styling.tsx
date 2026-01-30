
import React, { useState } from 'react';
import { Sparkles, MessageSquare, Loader2, Send, ShoppingCart } from 'lucide-react';
import { suggestOutfit } from '../services/geminiService';
import { Category, Product } from '../types';

const MOCK_INVENTORY: Product[] = [
  { id: '1', name: 'Vestido Midi Verão', category: Category.DRESSES, price: 189, stock: 10, description: '', imageUrl: '', tags: [] },
  { id: '2', name: 'Calça Jeans Premium', category: Category.BOTTOMS, price: 249, stock: 5, description: '', imageUrl: '', tags: [] },
  { id: '3', name: 'Blusa Seda Rose', category: Category.TOPS, price: 129, stock: 8, description: '', imageUrl: '', tags: [] },
  { id: '4', name: 'Jaqueta Couro Slim', category: Category.OUTERWEAR, price: 399, stock: 3, description: '', imageUrl: '', tags: [] },
  { id: '5', name: 'Sandália Minimalista', category: Category.ACCESSORIES, price: 159, stock: 12, description: '', imageUrl: '', tags: [] },
];

const Styling: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{suggestion: string, items: string[]} | null>(null);

  const handleConsult = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const result = await suggestOutfit(MOCK_INVENTORY, query);
      setResponse(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 overflow-y-auto mb-6 flex flex-col">
        {!response && !loading ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 max-w-sm mx-auto">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center animate-bounce">
              <Sparkles size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">Assistente de Estilo</h3>
            <p className="text-slate-500">
              Descreva a ocasião ou o que o cliente está procurando, e eu encontrarei o look perfeito no seu estoque.
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              <button onClick={() => setQuery("Casamento à tarde no sítio")} className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors">"Casamento à tarde..."</button>
              <button onClick={() => setQuery("Entrevista de emprego formal")} className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors">"Entrevista de emprego..."</button>
              <button onClick={() => setQuery("Jantar romântico à noite")} className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors">"Jantar romântico..."</button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* User message bubble */}
            <div className="flex justify-end">
              <div className="bg-slate-100 px-6 py-3 rounded-2xl rounded-tr-none max-w-[80%]">
                <p className="text-slate-800 font-medium">{query}</p>
              </div>
            </div>

            {/* AI message bubble */}
            <div className="flex justify-start gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white flex-shrink-0">
                <Sparkles size={20} />
              </div>
              <div className="bg-indigo-50 border border-indigo-100 px-6 py-5 rounded-2xl rounded-tl-none max-w-[85%] space-y-4 shadow-sm">
                {loading ? (
                  <div className="flex items-center gap-3 text-indigo-600 font-medium">
                    <Loader2 className="animate-spin" size={20} />
                    Analisando estoque e tendências...
                  </div>
                ) : (
                  <>
                    <p className="text-indigo-900 leading-relaxed font-medium">
                      {response?.suggestion}
                    </p>
                    <div className="space-y-3 pt-4 border-t border-indigo-200">
                      <p className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Peças Recomendadas:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {response?.items.map((item, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-xl border border-indigo-200 flex items-center justify-between group cursor-pointer hover:bg-indigo-600 hover:text-white transition-all">
                            <span className="text-sm font-bold">{item}</span>
                            <ShoppingCart size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative group">
        <input 
          type="text" 
          placeholder="Peça sugestões: 'Look para formatura' ou 'Casual para o frio'..."
          className="w-full pl-6 pr-16 py-5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none transition-all shadow-xl"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleConsult()}
        />
        <button 
          onClick={handleConsult}
          disabled={loading || !query}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default Styling;
