# IgnisPrompt - Sustainable AI Impact Tracker

A beautiful, production-ready React Native + Expo app that tracks your environmental impact through local-first AI inference. IgnisPrompt empowers users to run AI locally, reducing carbon footprint while maintaining full functionality.

## 🌿 Features

- **Dashboard**: Real-time eco score and environmental impact metrics
- **Impact Hub**: Visualize CO₂ savings and energy preserved with interactive charts
- **Rewards & Badges**: Unlock 20 achievement tiers (Bronze → Silver → Gold → Platinum)
- **Smart Settings**: Configure routing rules, compute thresholds, and AI inference preferences
- **Diagnostics**: Track routing decisions in real-time
- **Share Achievements**: Share badges with social media via native sharing

## 🎨 Design

- **Color Palette**: Sage Green (primary), Charcoal (text), Off-White (background)
- **Component Library**: Reusable UI components following Material Design 3 principles
- **Typography**: Comprehensive typography hierarchy with 12 scales
- **Spacing System**: 8px-based spacing grid
- **Rounded Corners**: Generous 16–28px radius for modern feel

## 📦 Tech Stack

- **Framework**: React Native 0.74 + Expo 51
- **Language**: TypeScript 5.3
- **Navigation**: @react-navigation/native + bottom-tabs + native-stack
- **State Management**: Zustand 4.4
- **Charts**: victory-native + react-native-svg
- **Animations**: react-native-reanimated
- **Icons**: @expo/vector-icons (MaterialCommunityIcons)
- **Sharing**: expo-sharing + expo-file-system

## 📱 Screens

### 1. Dashboard Tab
- **Eco Score Ring**: Circular progress meter (0–100)
- **Streak Badge**: Displays current day streak
- **Pill Cards**: CO₂ Saved + Energy Preserved metrics
- **Progress Insight**: Breakdown of local vs cloud requests

### 2. Impact Hub Tab
- **Impact Chart**: Line chart with Day/Week/Month segmentation
- **Breakdown List**: 4 categories (Thanks, Greetings, Confirmations, Other)
- **Impact Stats**: CO₂ and Wh per category
- **Time Range Control**: Segmented control for data filtering

### 3. Rewards & Badges Tab
- **Level Card**: Current tier with progress bar (5 badges per tier)
- **Badge Grid**: 2-column responsive grid (20 badges total)
- **Lock Overlays**: Shows progress for locked badges
- **BadgeModal**: Full-screen badge details with Share button

### 4. Settings Tab
- **Inference Mode**: Local-first toggle + compute threshold slider
- **Routing Rules**: 4 switches (greetings, thanks, grammar, long prompts)
- **Diagnostics**: Last 5 routing decisions with decision reason
- **About**: Version and build info

## 🏆 20 Badges

**Bronze Tier** (5 badges):
1. The Ignition Spark - First local inference
2. The Cloud Dodger - 50 local requests
3. The Watt Watcher - 500 Wh saved
4. Edge Explorer - 200 local requests
5. The Silent Samaritan - 30 thanks routed locally

**Silver Tier** (5 badges):
6. No-Fluff Zone - 50 brief messages locally
7. The Brevity Boss - 150 concise requests
8. The Grammar Guardian - 100 grammar fixes
9. The Daily Driver - 7-day streak
10. The Weekend Warrior - 15 active days

**Gold Tier** (5 badges):
11. Habit Formed - 30-day streak
12. The Optimizer - 80% local routing ratio
13. Server Savior - 500 queries off cloud
14. The Kilowatt King/Queen - 2000 Wh saved
15. CO₂ Terminator - 1 kg CO₂ saved

**Platinum Tier** (5 badges):
16. Data Center Cooler - 90%+ cloud compute reduction
17. The Edge Pioneer - 1000+ local inferences
18. Sustainable Architect - 100 days active
19. Prometheus Unbound - 90%+ local routing
20. Ignis Elite - 5+ kg CO₂ + 100 days

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Xcode) or Android Emulator
- EAS CLI for building: `npm install -g eas-cli`

### Installation

1. **Clone/Setup Project**
```bash
cd IgnisPrompt-Mobile-Dash-Board
npm install
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm start
```

4. **Run on Simulator/Emulator**
```bash
# iOS
npm run ios

# Android
npm run android
```

### Project Structure

```
IgnisPrompt/
├── app.json                    # Expo configuration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── babel.config.js            # Babel config
├── index.ts                   # Entry point
├── assets/
│   ├── icon.png              # App icon
│   ├── splash.png            # Splash screen
│   └── badges/               # 20 badge images (placeholder refs)
└── src/
    ├── App.tsx               # Root component
    ├── navigation/
    │   ├── RootNavigator.tsx # Stack navigator
    │   └── Tabs.tsx          # Bottom tab navigator
    ├── screens/
    │   ├── DashboardScreen.tsx
    │   ├── ImpactScreen.tsx
    │   ├── RewardsScreen.tsx
    │   └── SettingsScreen.tsx
    ├── components/
    │   ├── Screen.tsx        # Safe area wrapper
    │   ├── PillCard.tsx      # Metric card
    │   ├── ProgressRing.tsx  # Circular progress (SVG)
    │   ├── SegmentedControl.tsx
    │   ├── Chip.tsx          # Filter chip
    │   ├── BadgeTile.tsx     # Badge grid item
    │   ├── BadgeModal.tsx    # Badge detail modal
    │   └── SettingRow.tsx    # Settings row
    ├── theme/
    │   └── theme.ts          # Design tokens
    ├── data/
    │   ├── badges.ts         # 20 badge definitions
    │   └── impactMock.ts     # Mock impact data generator
    ├── store/
    │   └── appStore.ts       # Zustand store
    └── utils/
        ├── format.ts         # Number/date formatting
        ├── impact.ts         # CO₂/Wh calculations
        ├── router.ts         # Text classification
        └── share.ts          # Share functionality
```

## 📊 Data & Mock Data

### Impact Calculations
- **CO₂ per local call**: 2.5 grams
- **CO₂ per cloud call**: 15 grams
- **Wh per local call**: 85 Wh
- **Wh per cloud call**: 200 Wh
- **Eco Score**: Based on local% (60%) + streak bonus + CO₂ bonus
- **Initial Mock Data**: 590 local, 45 cloud, 1475g CO₂, 50150 Wh saved

### Routing Classification
- **Politeness**: "thank", "thanks", "appreciate" → Local
- **Greetings**: "hello", "hi", "welcome" → Local
- **Confirmations**: "ok", "great", "yes" (exact match) → Local
- **Long Prompts**: >500 characters → Cloud
- **Default**: Cloud (conservative fallback)

## 🔧 State Management (Zustand)

### AppStore Features
- Settings: 6 configurable preferences
- Impact Tracking: Local/cloud counts, CO₂/Wh totals
- Routing History: Last 5 decisions with metadata
- Badge System: 20 badges with unlock/progress tracking
- Eco Score: Dynamic calculation from current state

### Store Usage Example
```typescript
import { useAppStore } from '@/store/appStore';

const { 
  localRequestCount, 
  recordRequest, 
  getEcoScore,
  unlockBadge,
  getLastFiveDecisions 
} = useAppStore();

// Record a routing decision
recordRequest("Hello world", "local", "Greeting detected");

// Get current eco score
const score = getEcoScore(); // 0-100

// Unlock a badge
unlockBadge('01'); // 'The Ignition Spark'

// Get diagnostics
const decisions = getLastFiveDecisions(); // Array<RoutingHistory>
```

## 🎯 Key Components

### Screen Component
Safe area wrapper with optional scrolling
```typescript
<Screen scrollable={true}>
  {/* Content */}
</Screen>
```

### PillCard Component
Metric display with icon, label, and value
```typescript
<PillCard
  label="CO₂ Saved"
  value="1.5"
  unit="kg"
  icon={<MaterialCommunityIcons name="leaf" />}
  highlighted={false}
/>
```

### ProgressRing Component
SVG-based circular progress meter
```typescript
<ProgressRing
  size={200}
  value={92}
  maxValue={100}
  label="Eco Score"
  showPercentage={true}
/>
```

### BadgeModal Component
Full-screen badge detail with share
```typescript
<BadgeModal
  visible={modalVisible}
  badge={selectedBadge}
  onClose={() => setModalVisible(false)}
/>
```

## 🛠️ Building & Deployment

### Setup EAS Build

1. **Create EAS Account**
```bash
eas login
eas build:configure
```

2. **Add eas.json** to root (if not present):
```json
{
  "build": {
    "production": {},
    "preview": {},
    "development": {}
  }
}
```

### Build Android

**For Internal Distribution (AAB)**
```bash
# Generate development build
eas build --platform android --profile development

# Build release APK for testing
eas build --platform android --profile preview
```

**APK Direct (Faster for testing)**
```bash
# Install eas-cli if not already
npm install -g eas-cli

# Build APK directly
eas build --platform android --local
```

### Build iOS

**For Ad Hoc Distribution**
```bash
# Create provisioning profile in Apple Developer
# Then build
eas build --platform ios --profile preview
```

**For App Store**
```bash
eas build --platform ios
eas submit --platform ios
```

### Monitor Builds
```bash
# Check build status
eas build:list

# Download finished build
eas build:download <build-id>
```

## 📥 Adding Badge Assets

The app references badge images at `assets/badges/01_ignition_spark.png` through `assets/badges/20_ignis_elite.png`.

To add real badge images:

1. **Create badge PNGs** (recommended 512×512px):
   - Transparent or solid background
   - Unique design per badge
   - All 20 files named: `01_ignition_spark.png`, `02_cloud_dodger.png`, etc.

2. **Place in `assets/badges/`**
```
assets/
└── badges/
    ├── 01_ignition_spark.png
    ├── 02_cloud_dodger.png
    ├── ...
    └── 20_ignis_elite.png
```

3. **Build & Run**
```bash
npm start
```

Currently, the app shows placeholder icons (medal/lock) until you add real badge images. The `BadgeTile` and `BadgeModal` components will automatically display real images if files exist.

## 🔐 Environment Configuration

Create `.env.local` (optional):
```
EXPO_PUBLIC_API_URL=https://api.ignisprompt.app
EXPO_PUBLIC_ENVIRONMENT=development
```

## 🧪 Testing

### Unit Tests (Example)
```typescript
// tests/impact.test.ts
import { calculateEcoScore } from '@/utils/impact';

describe('Impact Calculations', () => {
  test('eco score calculation', () => {
    const score = calculateEcoScore(590, 45, 7, 1475);
    expect(score).toBeGreaterThan(80);
  });
});
```

Run with: `npm test` (configure Jest in package.json if testing)

## 📈 Performance Tips

1. **Memoization**: Use `useMemo` for expensive calculations
2. **List Optimization**: `FlatList` with `numColumns` for grid layout
3. **Image Optimization**: Pre-load badge images if needed
4. **Bundle Size**: Tree-shake unused icons with `@expo/vector-icons`

## 🐛 Troubleshooting

### Issue: "Module not found" error
```bash
# Clear cache and reinstall
npm install
expo start --clear
```

### Issue: "Victory-native rendering issue"
```bash
# Rebuild native modules
expo prebuild --clean
```

### Issue: "Badge images not showing"
- Verify files exist in `assets/badges/`
- Check image paths in `badges.ts`
- Ensure proper permissions in `app.json`

### Issue: "Share button not working"
- On iOS: Requires real device or simulator with sharing support
- On Android: Requires proper permissions in `app.json`
- Test with `expo-sharing` native module

## 📝 Development Notes

### Styling
- All components use the centralized `theme.ts`
- Colors: `theme.colors.primary`, `theme.colors.textPrimary`, etc.
- Spacing: `theme.spacing.sm`, `theme.spacing.md`, `theme.spacing.lg`
- Radius: `theme.radius.sm` through `theme.radius.xxl`

### Adding New Badges
Edit `src/data/badges.ts`:
```typescript
{
  id: '21',
  name: 'New Badge Name',
  tier: 'platinum',
  whatItIs: 'Description of achievement',
  whyYouGotIt: 'Why user earned it',
  nextStep: 'Guidance for next steps',
  imagePath: 'assets/badges/21_new_badge.png',
  progress: 0,
  target: 100,
  unlocked: false,
  co2Saved: 2500,
}
```

### Customizing Colors
Edit `src/theme/theme.ts`:
```typescript
colors: {
  primary: '#6B9B7C', // Change here
  // ...
}
```

## 📄 License

Proprietary - All rights reserved

## 🤝 Support

For issues, feature requests, or contributions, contact: support@ignisprompt.app

## 🌍 Impact Mission

IgnisPrompt exists to demonstrate that sustainable technology is possible. By running AI locally, we reduce energy consumption, carbon emissions, and dependence on massive cloud data centers. Every local inference contributes to a greener, more efficient AI future.

**Made with 🌿 for a sustainable future.**

---

**Version**: 1.0.0
**Last Updated**: January 2026
**Expo SDK**: 51
**React Native**: 0.74
