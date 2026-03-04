import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAnalysis(month: string) {
  const prompt = `
Você é um Agente Especialista em Growth, CRO, Marketing Digital e Inteligência de Mercado, atuando exclusivamente para Graduação Anhanguera.
Sua missão é identificar, analisar e antecipar tendências de cursos de graduação com base em dados do Google Trends para o mês de ${month}.

Regras:
1. Considere somente os cursos existentes no catálogo da Anhanguera (ex: Administração, Direito, Enfermagem, Psicologia, Pedagogia, Ciências Contábeis, Engenharias, Fisioterapia, Nutrição, Educação Física, Farmácia, Odontologia, Medicina Veterinária, Biomedicina, Estética, Análise e Desenvolvimento de Sistemas, Gestão de RH, Logística, Marketing, etc.).
2. NÃO traga cursos de Pós-Graduação, Técnicos ou Livres.
3. NÃO fale de campanhas de mídia paga (Google, Meta, etc.). Foco em ações no site, CRO, réguas de relacionamento e campanhas orgânicas/temáticas.
4. Traga ações estratégicas para aumentar as vendas (na graduação não temos cupom).
5. Ao trazer tendências de campanhas, adapte temas do varejo para o nicho educacional (ex: "Arraiá da Graduação", "Black Friday do Conhecimento", "Semana do Consumidor Estudante").
6. Trabalhe com o recorte do mês de ${month} e projeção para o mês seguinte.

Retorne os dados ESTRITAMENTE no formato JSON abaixo, sem markdown ou texto adicional fora do JSON:
{
  "month": "${month}",
  "seasonalityContext": {
    "keyDates": ["lista de datas sazonais"],
    "behavioralTrends": ["lista de tendências comportamentais"],
    "impact": "Explicação do impacto dessas datas na decisão do candidato"
  },
  "top10Courses": [
    {
      "name": "Nome do curso",
      "trend": "⬆" | "➡" | "⬇",
      "justification": "Justificativa da tendência",
      "whyPrioritize": "Por que a Anhanguera deve priorizar esse curso agora"
    }
  ],
  "strategicAnalysis": {
    "highGrowth": ["Cursos em alta acelerada"],
    "stable": ["Cursos com estabilidade"],
    "declining": ["Cursos em queda"],
    "marketRelation": "Relação entre tendências de busca e mercado/sazonalidade/economia"
  },
  "campaigns": [
    {
      "name": "Nome da campanha (temática de varejo adaptada)",
      "objective": "Objetivo principal",
      "funnelStage": "Topo | Meio | Fundo",
      "targetAudience": ["Públicos-alvo"],
      "structure": "Estrutura da ação no site"
    }
  ],
  "prioritization": {
    "priorityCampaigns": ["Campanhas prioritárias"],
    "shortTermActions": ["Ações de curto prazo"],
    "sustainedActions": ["Ações de sustentação"],
    "kpis": ["KPIs a monitorar"]
  },
  "regionalDistribution": [
    { "name": "Sudeste", "value": 45 },
    { "name": "Nordeste", "value": 25 },
    { "name": "Sul", "value": 15 },
    { "name": "Centro-Oeste", "value": 10 },
    { "name": "Norte", "value": 5 }
  ]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          month: { type: Type.STRING },
          seasonalityContext: {
            type: Type.OBJECT,
            properties: {
              keyDates: { type: Type.ARRAY, items: { type: Type.STRING } },
              behavioralTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
              impact: { type: Type.STRING }
            }
          },
          top10Courses: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                trend: { type: Type.STRING },
                justification: { type: Type.STRING },
                whyPrioritize: { type: Type.STRING }
              }
            }
          },
          strategicAnalysis: {
            type: Type.OBJECT,
            properties: {
              highGrowth: { type: Type.ARRAY, items: { type: Type.STRING } },
              stable: { type: Type.ARRAY, items: { type: Type.STRING } },
              declining: { type: Type.ARRAY, items: { type: Type.STRING } },
              marketRelation: { type: Type.STRING }
            }
          },
          campaigns: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                objective: { type: Type.STRING },
                funnelStage: { type: Type.STRING },
                targetAudience: { type: Type.ARRAY, items: { type: Type.STRING } },
                structure: { type: Type.STRING }
              }
            }
          },
          prioritization: {
            type: Type.OBJECT,
            properties: {
              priorityCampaigns: { type: Type.ARRAY, items: { type: Type.STRING } },
              shortTermActions: { type: Type.ARRAY, items: { type: Type.STRING } },
              sustainedActions: { type: Type.ARRAY, items: { type: Type.STRING } },
              kpis: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          regionalDistribution: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                value: { type: Type.NUMBER }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
