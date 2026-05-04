(function createSiteState(globalScope) {
  const dashboardData = {
    overview: {
      title: "Overview",
      periods: ["últimos 7 dias", "últimos 30 dias", "últimos 90 dias"],
      alerts: ["2 alertas ativos", "3 alertas ativos", "5 alertas ativos"],
      stats: [
        {
          label: "Receita prevista",
          values: ["R$ 180k", "R$ 248k", "R$ 312k"],
          notes: ["meta em linha", "12,4% acima da meta", "expansão acelerada"],
        },
        {
          label: "Win rate",
          values: ["3,8%", "4,9%", "5,4%"],
          notes: ["leve recuperação", "consistência por squad", "pico no canal enterprise"],
        },
        {
          label: "Tempo até decisão",
          values: ["11 min", "6 min", "4 min"],
          notes: ["dados consolidados", "ritmo saudável", "fluxo altamente automatizado"],
        },
      ],
      chart: [
        [30, 36, 40, 38, 45, 52, 58, 62],
        [40, 48, 44, 56, 64, 72, 80, 88],
        [48, 60, 66, 74, 82, 86, 94, 100],
      ],
      activity: [
        [
          ["Pipeline revisado", "Agora"],
          ["Playbook de onboarding", "5 min"],
          ["Anomalia de churn", "12 min"],
        ],
        [
          ["Escala de expansão ativada", "Agora"],
          ["NPS em queda monitorado", "8 min"],
          ["Conta enterprise sinalizada", "22 min"],
        ],
        [
          ["Forecast recalculado", "Agora"],
          ["Risco de renewals ajustado", "11 min"],
          ["Três squads sincronizados", "19 min"],
        ],
      ],
    },
    sales: {
      title: "Sales",
      periods: ["ciclo atual", "últimos 45 dias", "último trimestre"],
      alerts: ["1 alerta ativo", "2 alertas ativos", "4 alertas ativos"],
      stats: [
        {
          label: "Deals em negociação",
          values: ["26", "41", "63"],
          notes: ["pipeline saudável", "upgrade em andamento", "alto volume enterprise"],
        },
        {
          label: "Ticket médio",
          values: ["R$ 6,2k", "R$ 8,8k", "R$ 12,4k"],
          notes: ["mix equilibrado", "canal inbound dominante", "upsell consolidado"],
        },
        {
          label: "Ciclo de venda",
          values: ["28 dias", "19 dias", "14 dias"],
          notes: ["ganho incremental", "playbooks reduzindo espera", "handoffs eficientes"],
        },
      ],
      chart: [
        [26, 34, 38, 42, 46, 50, 56, 61],
        [34, 40, 52, 48, 60, 72, 76, 84],
        [42, 54, 68, 64, 80, 88, 96, 100],
      ],
      activity: [
        [
          ["Lead score recalibrado", "Agora"],
          ["Proposta enviada", "9 min"],
          ["Stage crítico revisado", "17 min"],
        ],
        [
          ["Execução outbound otimizada", "Agora"],
          ["Reunião enterprise criada", "13 min"],
          ["Playbook de fechamento ativado", "27 min"],
        ],
        [
          ["Forecast regional atualizado", "Agora"],
          ["Oportunidade multissquad aberta", "15 min"],
          ["Meta trimestral 91% concluída", "31 min"],
        ],
      ],
    },
    retention: {
      title: "Retention",
      periods: ["última semana", "últimos 30 dias", "último semestre"],
      alerts: ["2 alertas ativos", "4 alertas ativos", "6 alertas ativos"],
      stats: [
        {
          label: "Saúde da base",
          values: ["82/100", "89/100", "93/100"],
          notes: ["monitoramento ativo", "contas críticas reduzidas", "alto engajamento contínuo"],
        },
        {
          label: "Risco de churn",
          values: ["18 contas", "14 contas", "9 contas"],
          notes: ["alertas priorizados", "intervenções rápidas", "playbooks preventivos"],
        },
        {
          label: "Expansão da base",
          values: ["R$ 24k", "R$ 38k", "R$ 61k"],
          notes: ["baixa oscilação", "upsell aquecido", "renovações estratégicas"],
        },
      ],
      chart: [
        [34, 42, 40, 52, 58, 64, 66, 74],
        [40, 46, 58, 64, 68, 74, 82, 90],
        [48, 56, 64, 72, 80, 88, 94, 98],
      ],
      activity: [
        [
          ["Conta com baixa adoção", "Agora"],
          ["Ritual QBR preparado", "11 min"],
          ["Renovação antecipada", "26 min"],
        ],
        [
          ["Segmento em risco revisado", "Agora"],
          ["Touchpoint automatizado", "7 min"],
          ["Chance de expansão sinalizada", "29 min"],
        ],
        [
          ["Base enterprise estabilizada", "Agora"],
          ["Renovação anual confirmada", "12 min"],
          ["Playbook de advocates rodando", "34 min"],
        ],
      ],
    },
  };

  function clampIndex(value, maxIndex) {
    const numericValue = Number.isFinite(Number(value)) ? Number(value) : 0;
    return Math.min(Math.max(numericValue, 0), maxIndex);
  }

  function getDashboardState(tab, scenarioIndex) {
    const resolvedTab = dashboardData[tab] ? tab : "overview";
    const data = dashboardData[resolvedTab];
    const index = clampIndex(scenarioIndex, data.periods.length - 1);

    return {
      tab: resolvedTab,
      title: data.title,
      period: data.periods[index],
      alerts: data.alerts[index],
      stats: data.stats.map((stat) => ({
        label: stat.label,
        value: stat.values[index],
        note: stat.notes[index],
      })),
      chart: data.chart[index],
      activity: data.activity[index],
    };
  }

  function getPricingMetadata(isYearly) {
    return {
      ariaLabel: isYearly ? "Alternar para cobrança mensal" : "Alternar para cobrança anual",
      suffix: isYearly ? "/mês no anual" : "/mês",
    };
  }

  function getThemeLabel(theme) {
    return theme === "light" ? "Modo escuro" : "Modo claro";
  }

  function getNextTheme(theme) {
    return theme === "light" ? "dark" : "light";
  }

  const siteState = {
    dashboardData,
    getDashboardState,
    getNextTheme,
    getPricingMetadata,
    getThemeLabel,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = siteState;
  }

  if (globalScope) {
    globalScope.SiteState = siteState;
  }
})(typeof window !== "undefined" ? window : globalThis);
