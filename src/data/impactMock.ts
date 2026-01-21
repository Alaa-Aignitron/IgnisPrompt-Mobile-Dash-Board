export interface ImpactBreakdown {
  category: string;
  count: number;
  co2Avoided: number;
  whSaved: number;
}

export interface DailyImpact {
  date: string;
  totalCo2: number;
  totalWh: number;
  localCount: number;
  cloudCount: number;
}

export const generateMockImpactData = () => {
  const today = new Date();
  const dayData: DailyImpact[] = [];

  // Generate 30 days of mock data
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const localCount = Math.floor(Math.random() * 25) + 5;
    const cloudCount = Math.floor(Math.random() * 10) + 2;
    const totalCo2 = localCount * 2.5 + cloudCount * 0.5;
    const totalWh = localCount * 85 + cloudCount * 25;

    dayData.push({
      date: dateStr,
      totalCo2,
      totalWh,
      localCount,
      cloudCount,
    });
  }

  return dayData;
};

export const generateWeeklyImpact = (dailyData: DailyImpact[]) => {
  const weeks: DailyImpact[] = [];

  for (let week = 0; week < 4; week++) {
    const weekStart = week * 7;
    const weekEnd = Math.min(weekStart + 7, dailyData.length);
    const weekData = dailyData.slice(weekStart, weekEnd);

    if (weekData.length === 0) continue;

    const totalCo2 = weekData.reduce((sum, d) => sum + d.totalCo2, 0);
    const totalWh = weekData.reduce((sum, d) => sum + d.totalWh, 0);
    const localCount = weekData.reduce((sum, d) => sum + d.localCount, 0);
    const cloudCount = weekData.reduce((sum, d) => sum + d.cloudCount, 0);

    weeks.push({
      date: `Week ${week + 1}`,
      totalCo2,
      totalWh,
      localCount,
      cloudCount,
    });
  }

  return weeks;
};

export const generateMonthlyImpact = (dailyData: DailyImpact[]) => {
  if (dailyData.length === 0) return [];

  const totalCo2 = dailyData.reduce((sum, d) => sum + d.totalCo2, 0);
  const totalWh = dailyData.reduce((sum, d) => sum + d.totalWh, 0);
  const localCount = dailyData.reduce((sum, d) => sum + d.localCount, 0);
  const cloudCount = dailyData.reduce((sum, d) => sum + d.cloudCount, 0);

  return [
    {
      date: 'This Month',
      totalCo2,
      totalWh,
      localCount,
      cloudCount,
    },
  ];
};

export const mockImpactBreakdown: ImpactBreakdown[] = [
  {
    category: 'Thank You Messages',
    count: 47,
    co2Avoided: 117.5,
    whSaved: 3995,
  },
  {
    category: 'Greetings',
    count: 89,
    co2Avoided: 222.5,
    whSaved: 7565,
  },
  {
    category: 'Confirmations (OK/Great)',
    count: 156,
    co2Avoided: 390,
    whSaved: 13260,
  },
  {
    category: 'Other',
    count: 298,
    co2Avoided: 745,
    whSaved: 25330,
  },
];

export const totalMockImpact = {
  co2Saved: 1475,
  whSaved: 50150,
  localRequests: 590,
  cloudRequests: 45,
  ecoScore: 92,
  streak: 7,
};
