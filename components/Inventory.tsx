
import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Sparkles, Loader2, Edit2, Trash2, 
  RefreshCw, AlertCircle, Package, X, Save, CheckCircle
} from 'lucide-react';
import { Category, Product } from '../types';
import { generateProductDescription } from '../services/geminiService';
import { fetchInventoryFromSheets, updateProductInSheets, deleteProductFromSheets, SheetProduct } from '../services/sheetService';

const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const loadDataFromSheets = async () => {
    setLoading(true);
    setError(null);
    try {
      const sheetData = await fetchInventoryFromSheets();
      const mappedProducts: Product[] = sheetData.map((item) => ({
        id: `row-${item.rowIndex}`,
        name: item.name,
        category: Category.TOPS,
        price: item.price,
        stock: item.stock,
        description: "Item sincronizado com a planilha.",
        imageUrl: `https://picsum.photos/400/600?random=${item.rowIndex}`,
        tags: [item.rowIndex?.toString() || '0'] // rowIndex armazenado na tag
      }));
      setProducts(mappedProducts);
    } catch (err) {
      setError("Erro ao conectar com a planilha pública. Verifique as permissões de compartilhamento.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDataFromSheets();
  }, []);

  const handleRemove = async (product: Product) => {
    if (!window.confirm(`Remover "${product.name}" permanentemente da planilha?`)) return;
    
    setProcessingId(product.id);
    const rowIndex = parseInt(product.tags[0]);
    
    try {
      await deleteProductFromSheets(rowIndex);
      setProducts(prev => prev.filter(p => p.id !== product.id));
    } catch (err) {
      alert("Erro ao remover da planilha.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    setProcessingId(editingProduct.id);
    const rowIndex = parseInt(editingProduct.tags[0]);

    const sheetData: SheetProduct = {
      name: editingProduct.name,
      stock: editingProduct.stock,
      price: editingProduct.price,
      rowIndex: rowIndex
    };

    try {
      await updateProductInSheets(sheetData);
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p));
      setEditingProduct(null);
    } catch (err) {
      alert("Erro ao salvar alterações na planilha.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleAIDescription = async (product: Product) => {
    setProcessingId(`ai-${product.id}`);
    try {
      const newDesc = await generateProductDescription(product.name, product.category, []);
      if (newDesc) {
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, description: newDesc } : p));
      }
    } catch (error) {
      console.error('AI Error:', error);
    } finally {
      setProcessingId(null);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
        <p className="text-slate-500 font-medium animate-pulse text-lg">Acessando Google Sheets...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-700 px-6 py-4 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-2">
          <AlertCircle size={24} />
          <div className="flex-1">
            <p className="font-bold">Erro de Conexão</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
          <button onClick={loadDataFromSheets} className="bg-rose-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors">
            Tentar Novamente
          </button>
        </div>
      )}

      {/* Ações e Busca */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar produto..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3">
          <button 
            onClick={loadDataFromSheets}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 font-bold text-sm shadow-sm"
          >
            <RefreshCw className={loading ? "animate-spin" : ""} size={18} />
            Atualizar Dados
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-bold text-sm shadow-md">
            <Plus size={18} />
            Novo Item
          </button>
        </div>
      </div>

      {/* Grid de Produtos */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-20 text-center space-y-4 shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
            <Package className="text-slate-300" size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-800">Estoque vazio</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Nenhum produto encontrado na planilha ou nos filtros.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group relative">
              {processingId === product.id && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="animate-spin text-indigo-600" size={32} />
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-tighter">Sincronizando Planilha...</p>
                </div>
              )}
              
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-black text-indigo-600 shadow-sm border border-indigo-50">
                  {product.stock} DISPONÍVEIS
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-slate-900 text-lg leading-tight line-clamp-1">{product.name}</h4>
                  <span className="text-indigo-600 font-black text-lg">
                    R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <p className="text-slate-500 text-xs line-clamp-2 mb-6 min-h-[32px]">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-5 border-t border-slate-100">
                  <button 
                    onClick={() => handleAIDescription(product)}
                    disabled={!!processingId}
                    className="flex items-center gap-1.5 text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 px-2.5 py-2 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {processingId === `ai-${product.id}` ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
                    IA Bio
                  </button>
                  
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setEditingProduct(product)}
                      className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                      title="Editar na Planilha"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => handleRemove(product)}
                      className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                      title="Remover da Planilha"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Edição */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Editar Produto</h3>
                <p className="text-xs text-slate-500 font-medium">Lugar na Planilha: Linha {editingProduct.tags[0]}</p>
              </div>
              <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X size={20} className="text-slate-500" />
              </button>
            </div>
            
            <form onSubmit={handleUpdate} className="p-8 space-y-5">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nome do Produto</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={editingProduct.name}
                  onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Preço (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={editingProduct.price}
                    onChange={e => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Estoque</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    value={editingProduct.stock}
                    onChange={e => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})}
                    required
                  />
                </div>
              </div>
              
              <div className="pt-6 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  disabled={!!processingId}
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
                >
                  {processingId === editingProduct.id ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                  Salvar Mudanças
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
