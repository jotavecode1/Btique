
import React, { useState } from 'react';
// Added missing icon imports TrendingUp and Users
import { Send, Instagram, MessageCircle, Copy, Sparkles, Loader2, TrendingUp, Users } from 'lucide-react';
import { generateMarketingPost } from '../services/geminiService';

const Marketing: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const post = await generateMarketingPost(topic, "Boutique Bella");
      setResult(post || '');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('Copiado para a área de transferência!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Assistente de Marketing Digital</h3>
          <p className="text-indigo-100 opacity-90 max-w-lg">
            Crie legendas para Instagram, mensagens de WhatsApp e posts de Facebook em segundos com o poder da nossa IA.
          </p>
        </div>
        <Sparkles className="absolute -right-8 -bottom-8 text-white/10 w-64 h-64" />
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Qual o tema do post?</label>
          <input 
            type="text" 
            placeholder="Ex: Promoção de dia das mães, Chegada da nova coleção de outono..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading || !topic}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          Gerar Conteúdo com IA
        </button>

        {result && (
          <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center px-2">
              <h4 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Resultado Sugerido</h4>
              <div className="flex gap-2">
                <button 
                  onClick={copyToClipboard}
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="Copiar texto"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
            
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 border-dashed text-slate-800 whitespace-pre-wrap leading-relaxed">
              {result}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-tr from-purple-600 to-pink-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity">
                <Instagram size={18} />
                Postar no Instagram
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity">
                <MessageCircle size={18} />
                Enviar no WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp size={24} />
          </div>
          <h5 className="font-bold text-slate-900 mb-1">Tendências Locais</h5>
          <p className="text-sm text-slate-500 leading-tight">Sugestões baseadas no que está vendendo na sua região.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users size={24} />
          </div>
          <h5 className="font-bold text-slate-900 mb-1">Público Fiel</h5>
          <p className="text-sm text-slate-500 leading-tight">Segmentação automática para seus melhores clientes.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={24} />
          </div>
          <h5 className="font-bold text-slate-900 mb-1">Agendamento</h5>
          <p className="text-sm text-slate-500 leading-tight">Postagens automáticas nos horários de maior pico.</p>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
