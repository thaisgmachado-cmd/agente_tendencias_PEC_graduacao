import React, { useState } from 'react';
import { generateAnalysis } from '../services/gemini';
import { AnalysisData } from '../types';
import { 
  BarChart3, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Target, 
  Users, 
  Lightbulb,
  Map,
  Activity,
  AlertCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { motion } from 'motion/react';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#f43f5e'];

export default function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const handleGenerate = async () => {
    if (!selectedMonth) return;
    setLoading(true);
    setError(null);
    try {
      const result = await generateAnalysis(selectedMonth);
      setData(result);
    } catch (err) {
      console.error(err);
      setError('Erro ao gerar análise. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-sm">
              <BarChart3 size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">Anhanguera Growth Agent</h1>
              <p className="text-xs text-slate-500 font-medium">Inteligência de Mercado & CRO</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-48">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full appearance-none bg-slate-100 border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-medium"
              >
                <option value="" disabled>Selecione o Mês</option>
                {months.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <Calendar className="absolute right-3 top-2.5 text-slate-400 pointer-events-none" size={18} />
            </div>
            <button
              onClick={handleGenerate}
              disabled={!selectedMonth || loading}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
            >
              {loading ? 'Analisando...' : 'Gerar Análise'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg flex items-start gap-3">
            <AlertCircle className="text-red-500 mt-0.5" size={20} />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {!data && !loading && !error && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <Activity className="text-orange-500" size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Pronto para analisar</h2>
            <p className="text-slate-500 max-w-md">
              Selecione um mês acima para gerar insights estratégicos, tendências de cursos e ações de CRO para a Graduação Anhanguera.
            </p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-slate-600 font-medium animate-pulse">Analisando dados do Google Trends e cruzando com o catálogo...</p>
          </div>
        )}

        {data && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Section 1: Context */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Calendar className="text-orange-500" />
                Sazonalidade e Contexto: {data.month}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                  <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Target size={18} className="text-blue-500" /> Datas Chave
                  </h3>
                  <ul className="space-y-2">
                    {data.seasonalityContext.keyDates.map((date, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                        {date}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                  <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Users size={18} className="text-emerald-500" /> Comportamento
                  </h3>
                  <ul className="space-y-2">
                    {data.seasonalityContext.behavioralTrends.map((trend, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        {trend}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
                  <h3 className="font-semibold text-orange-900 mb-3 flex items-center gap-2">
                    <Lightbulb size={18} className="text-orange-500" /> Impacto na Decisão
                  </h3>
                  <p className="text-sm text-orange-800 leading-relaxed">
                    {data.seasonalityContext.impact}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Trends Table & Regional Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <section className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 overflow-hidden">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="text-orange-500" />
                  Top 10 Cursos em Alta
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="pb-3 pt-2 px-4 font-semibold text-slate-600 text-sm">Curso</th>
                        <th className="pb-3 pt-2 px-4 font-semibold text-slate-600 text-sm text-center">Trend</th>
                        <th className="pb-3 pt-2 px-4 font-semibold text-slate-600 text-sm">Justificativa</th>
                        <th className="pb-3 pt-2 px-4 font-semibold text-slate-600 text-sm">Por que priorizar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {data.top10Courses.map((course, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="py-4 px-4 font-medium text-slate-900 text-sm whitespace-nowrap">{course.name}</td>
                          <td className="py-4 px-4 text-center">
                            {course.trend === '⬆' && <TrendingUp className="inline text-emerald-500" size={18} />}
                            {course.trend === '⬇' && <TrendingDown className="inline text-red-500" size={18} />}
                            {course.trend === '➡' && <Minus className="inline text-slate-400" size={18} />}
                          </td>
                          <td className="py-4 px-4 text-sm text-slate-600 min-w-[200px]">{course.justification}</td>
                          <td className="py-4 px-4 text-sm text-slate-600 min-w-[200px]">{course.whyPrioritize}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Map className="text-orange-500" />
                  Demanda Regional
                </h2>
                <div className="flex-1 min-h-[300px] w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data.regionalDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {data.regionalDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        formatter={(value: number) => [`${value}%`, 'Demanda']}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            {/* Section 3: Strategic Analysis */}
            <section className="bg-slate-900 rounded-2xl shadow-sm p-6 sm:p-8 text-white">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="text-orange-400" />
                Leitura Estratégica de Mercado
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <h3 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2">Alta Acelerada</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.strategicAnalysis.highGrowth.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 bg-emerald-400/10 text-emerald-300 text-xs font-medium rounded-md">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <h3 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">Estabilidade (Manutenção)</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.strategicAnalysis.stable.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 bg-blue-400/10 text-blue-300 text-xs font-medium rounded-md">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">Queda (Cautela)</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.strategicAnalysis.declining.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 bg-red-400/10 text-red-300 text-xs font-medium rounded-md">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-orange-500/10 rounded-xl p-5 border border-orange-500/20">
                <h3 className="font-semibold text-orange-400 mb-2">Relação com Mercado & Economia</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{data.strategicAnalysis.marketRelation}</p>
              </div>
            </section>

            {/* Section 4: Campaigns */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Ações e Campanhas no Site</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.campaigns.map((camp, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-slate-900">{camp.name}</h3>
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-full">
                        Funil: {camp.funnelStage}
                      </span>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Objetivo</p>
                        <p className="text-sm text-slate-700 font-medium">{camp.objective}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Público-Alvo</p>
                        <div className="flex flex-wrap gap-2">
                          {camp.targetAudience.map((aud, j) => (
                            <span key={j} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">{aud}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Estrutura da Ação</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{camp.structure}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Prioritization */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Target className="text-orange-500" />
                Priorização e KPIs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h3 className="font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Prioridade Máxima</h3>
                  <ul className="space-y-2">
                    {data.prioritization.priorityCampaigns.map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-orange-500 font-bold">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Curto Prazo (Imediato)</h3>
                  <ul className="space-y-2">
                    {data.prioritization.shortTermActions.map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-orange-500 font-bold">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Sustentação</h3>
                  <ul className="space-y-2">
                    {data.prioritization.sustainedActions.map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-orange-500 font-bold">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-3">KPIs a Monitorar</h3>
                  <ul className="space-y-2">
                    {data.prioritization.kpis.map((item, i) => (
                      <li key={i} className="text-sm text-slate-700 font-medium flex items-center gap-2">
                        <Activity size={14} className="text-blue-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

          </motion.div>
        )}
      </main>
    </div>
  );
}
