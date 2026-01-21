/**
 * Impact calculation utilities
 */

const CO2_PER_LOCAL_CALL = 2.5; // grams
const CO2_PER_CLOUD_CALL = 15; // grams (cloud is more expensive)
const WH_PER_LOCAL_CALL = 85; // Wh
const WH_PER_CLOUD_CALL = 200; // Wh (cloud is more expensive)

export const calculateImpact = (localCount: number, cloudCount: number) => {
  const co2Saved = localCount * CO2_PER_LOCAL_CALL;
  const whSaved = localCount * WH_PER_LOCAL_CALL;

  // Cloud emissions (what would have been emitted without local routing)
  const cloudCo2 = cloudCount * CO2_PER_CLOUD_CALL;
  const cloudWh = cloudCount * WH_PER_CLOUD_CALL;

  return {
    co2Saved,
    whSaved,
    cloudCo2,
    cloudWh,
    totalCo2Avoided: co2Saved + cloudCo2,
  };
};

export const calculateEcoScore = (
  localCount: number,
  cloudCount: number,
  streak: number,
  co2Saved: number,
): number => {
  const totalRequests = localCount + cloudCount;
  if (totalRequests === 0) return 0;

  const localPercentage = (localCount / totalRequests) * 100;
  const streakBonus = Math.min(streak * 2, 20);
  const co2Bonus = Math.min((co2Saved / 1000) * 5, 15);

  const score = Math.min(
    (localPercentage * 0.6 + 20 + streakBonus + co2Bonus),
    100,
  );

  return Math.round(score);
};

export const estimateTreeEquivalent = (co2Grams: number): number => {
  // 1 tree absorbs approximately 20 kg CO2 per year = 20,000 grams
  const co2PerTree = 20000;
  return co2Grams / co2PerTree;
};

export const estimateMilesEquivalent = (co2Grams: number): number => {
  // Average car emits about 411 grams CO2 per mile
  const co2PerMile = 411;
  return co2Grams / co2PerMile;
};
