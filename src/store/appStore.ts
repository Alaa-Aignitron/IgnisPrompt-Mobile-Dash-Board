import { create } from 'zustand';
import { BADGES } from '../data/badges';
import { classifyText, RoutingDecision, ClassificationResult } from '../utils/router';
import { calculateEcoScore } from '../utils/impact';

export interface RoutingHistory {
  id: string;
  input: string;
  decision: RoutingDecision;
  reason: string;
  timestamp: string;
}

interface AppState {
  // Settings
  useLocalInference: boolean;
  setUseLocalInference: (value: boolean) => void;

  computeThreshold: number;
  setComputeThreshold: (value: number) => void;

  routeGreetingsLocally: boolean;
  setRouteGreetingsLocally: (value: boolean) => void;

  routeThanksLocally: boolean;
  setRouteThanksLocally: (value: boolean) => void;

  routeGrammarLocally: boolean;
  setRouteGrammarLocally: (value: boolean) => void;

  alwaysCloudLongPrompts: boolean;
  setAlwaysCloudLongPrompts: (value: boolean) => void;

  // Impact tracking
  localRequestCount: number;
  cloudRequestCount: number;
  totalCo2Saved: number;
  totalWhSaved: number;
  currentStreak: number;

  recordRequest: (
    input: string,
    decision: RoutingDecision,
    reason: string,
  ) => void;
  incrementStreak: () => void;
  resetStreak: () => void;

  // Routing history
  routingHistory: RoutingHistory[];
  getLastFiveDecisions: () => RoutingHistory[];

  // Badges
  badges: typeof BADGES;
  unlockBadge: (badgeId: string) => void;
  updateBadgeProgress: (badgeId: string, progress: number) => void;
  getEcoScore: () => number;
}

const INITIAL_CO2_SAVED = 1475;
const INITIAL_WH_SAVED = 50150;
const INITIAL_LOCAL_COUNT = 590;
const INITIAL_CLOUD_COUNT = 45;
const INITIAL_STREAK = 7;

export const useAppStore = create<AppState>((set, get) => ({
  // Settings
  useLocalInference: true,
  setUseLocalInference: (value) => set({ useLocalInference: value }),

  computeThreshold: 70,
  setComputeThreshold: (value) => set({ computeThreshold: value }),

  routeGreetingsLocally: true,
  setRouteGreetingsLocally: (value) => set({ routeGreetingsLocally: value }),

  routeThanksLocally: true,
  setRouteThanksLocally: (value) => set({ routeThanksLocally: value }),

  routeGrammarLocally: true,
  setRouteGrammarLocally: (value) => set({ routeGrammarLocally: value }),

  alwaysCloudLongPrompts: true,
  setAlwaysCloudLongPrompts: (value) => set({ alwaysCloudLongPrompts: value }),

  // Impact tracking
  localRequestCount: INITIAL_LOCAL_COUNT,
  cloudRequestCount: INITIAL_CLOUD_COUNT,
  totalCo2Saved: INITIAL_CO2_SAVED,
  totalWhSaved: INITIAL_WH_SAVED,
  currentStreak: INITIAL_STREAK,

  recordRequest: (input, decision, reason) => {
    const state = get();

    const newHistory: RoutingHistory = {
      id: `${Date.now()}`,
      input: input.substring(0, 100),
      decision,
      reason,
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [newHistory, ...state.routingHistory].slice(0, 5);

    const co2Added = decision === 'local' ? 2.5 : 0.5;
    const whAdded = decision === 'local' ? 85 : 25;

    const localCount =
      state.localRequestCount + (decision === 'local' ? 1 : 0);
    const cloudCount =
      state.cloudRequestCount + (decision === 'cloud' ? 1 : 0);

    set({
      routingHistory: updatedHistory,
      localRequestCount: localCount,
      cloudRequestCount: cloudCount,
      totalCo2Saved: state.totalCo2Saved + co2Added,
      totalWhSaved: state.totalWhSaved + whAdded,
    });
  },

  incrementStreak: () => set((state) => ({ currentStreak: state.currentStreak + 1 })),
  resetStreak: () => set({ currentStreak: 1 }),

  // Routing history
  routingHistory: [],
  getLastFiveDecisions: () => get().routingHistory.slice(0, 5),

  // Badges
  badges: BADGES,
  unlockBadge: (badgeId) => {
    set((state) => ({
      badges: state.badges.map((badge) =>
        badge.id === badgeId ? { ...badge, unlocked: true } : badge,
      ),
    }));
  },

  updateBadgeProgress: (badgeId, progress) => {
    set((state) => ({
      badges: state.badges.map((badge) =>
        badge.id === badgeId
          ? { ...badge, progress: Math.min(progress, badge.target) }
          : badge,
      ),
    }));
  },

  getEcoScore: () => {
    const state = get();
    return calculateEcoScore(
      state.localRequestCount,
      state.cloudRequestCount,
      state.currentStreak,
      state.totalCo2Saved,
    );
  },
}));
