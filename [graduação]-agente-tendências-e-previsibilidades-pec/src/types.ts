export interface AnalysisData {
  month: string;
  seasonalityContext: {
    keyDates: string[];
    behavioralTrends: string[];
    impact: string;
  };
  top10Courses: {
    name: string;
    trend: string;
    justification: string;
    whyPrioritize: string;
  }[];
  strategicAnalysis: {
    highGrowth: string[];
    stable: string[];
    declining: string[];
    marketRelation: string;
  };
  campaigns: {
    name: string;
    objective: string;
    funnelStage: string;
    targetAudience: string[];
    structure: string;
  }[];
  prioritization: {
    priorityCampaigns: string[];
    shortTermActions: string[];
    sustainedActions: string[];
    kpis: string[];
  };
  regionalDistribution: {
    name: string;
    value: number;
  }[];
}
