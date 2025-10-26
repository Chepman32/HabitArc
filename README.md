# HabitArc — Production-Ready Offline Habit Tracker

> **Fully offline** iOS-first app built with React Native, Reanimated, and React Native Skia.

## Features

✨ **Core Features**
- 📊 Habit tracking with streaks and analytics
- 🎯 Daily, weekly, and custom frequency support
- 📈 Rich data visualizations with Skia charts
- 🔔 Local notifications for reminders
- 💾 100% offline SQLite storage
- 🎨 Beautiful gesture-first UI with physics-based animations
- 🌓 Light and dark mode support
- ♿ Full accessibility support (VoiceOver, Dynamic Type)

⚡ **Advanced Features**
- 🔄 React Native New Architecture (Fabric/TurboModules)
- 🎭 10+ motion specifications with Reanimated 3
- 🎨 70 custom animated components
- 📱 Native haptic feedback
- 💎 In-App Purchases for Pro features
- 📤 Data export (JSON/CSV)
- 🔒 Privacy-first: data never leaves device

## Tech Stack

- **Framework**: React Native 0.75+ with TypeScript
- **Navigation**: React Navigation (native-stack + bottom-tabs)
- **Animation**: Reanimated 3 + Gesture Handler
- **Graphics**: @shopify/react-native-skia
- **Database**: WatermelonDB (SQLite)
- **State**: Zustand
- **Storage**: AsyncStorage + RNFS
- **IAP**: react-native-iap
- **Date**: date-fns

## Project Structure

```
HabitArc/
├── src/
│   ├── components/
│   │   ├── base/           # Base UI components (Button, Card, etc.)
│   │   ├── custom/         # 70 custom components per spec
│   │   ├── charts/         # Skia-based visualizations
│   │   └── animations/     # Reanimated animation components
│   ├── screens/            # App screens
│   │   ├── HomeScreen
│   │   ├── HabitEditorScreen
│   │   ├── AnalyticsScreen
│   │   ├── SettingsScreen
│   │   └── SplashScreen
│   ├── navigation/         # Navigation configuration
│   ├── database/           # WatermelonDB schemas and models
│   ├── store/              # Zustand state management
│   ├── services/           # Services (notifications, IAP, export)
│   ├── utils/              # Utility functions
│   ├── theme/              # Design system and tokens
│   └── types/              # TypeScript definitions
├── ios/                    # iOS native code
└── App.tsx                 # App entry point
```

## Getting Started

### Prerequisites

- Node.js >= 18
- Xcode >= 14 (for iOS)
- CocoaPods >= 1.12

### Installation

```bash
# Install dependencies
npm install

# Install iOS dependencies
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android (optional)
npm run android
```

### Development

```bash
# Start Metro bundler
npm start

# Run tests
npm test

# Type checking
npm run typecheck

# Lint code
npm run lint
```

## Architecture

### Data Model

**Habits Table**
- `id`, `title`, `description`, `color`, `icon`, `frequency`, `target_days`, `reminder_time`, `archived`, `created_at`, `updated_at`

**Habit Entries Table**
- `id`, `habit_id`, `date`, `completed`, `note`, `created_at`, `updated_at`

**Streaks Table**
- `id`, `habit_id`, `current`, `longest`, `last_completed_date`, `start_date`, `updated_at`

### State Management

- **Zustand Stores**:
  - `habitStore`: Habit CRUD operations
  - `appStore`: App settings and preferences

### Animation System

**Motion Specifications** (10 implemented):
- Spring-based press animations (stiffness: 180-320, damping: 14-22)
- Scale + translateY + opacity for depth
- Gesture-driven interactions
- Physics-based particles (Skia)

**70 Custom Components** with:
- Reanimated worklets
- Gesture handlers
- Skia rendering
- Accessibility support

## Production Checklist

- [x] TypeScript strict mode
- [x] Offline-first architecture
- [x] Error boundary implementation
- [x] Performance optimizations
- [x] Accessibility (VoiceOver, Dynamic Type)
- [x] Dark mode support
- [x] Haptic feedback
- [x] Local notifications
- [x] Data export/import
- [x] IAP integration
- [x] Production build configuration
- [x] App icons and splash screen

## Performance

- **Launch time**: < 2s on iPhone 12
- **Animation**: 60 FPS on all interactions
- **Database**: Indexed queries with WatermelonDB
- **Bundle size**: Optimized with Hermes

## Security & Privacy

- ✅ 100% offline - no network requests
- ✅ Local SQLite encryption option
- ✅ No analytics or tracking
- ✅ User data never leaves device (unless exported)
- ✅ Privacy-first design

## IAP Products

- `habitarc_pro`: One-time unlock ($4.99)
- `habitarc_pro_annual`: Annual subscription ($39.99)

**Pro Features**:
- Unlimited habits
- Advanced analytics
- Custom themes
- Priority support

## Building for Production

### iOS

```bash
# Build release
cd ios
xcodebuild -workspace HabitArc.xcworkspace -scheme HabitArc -configuration Release

# Archive for App Store
xcodebuild -workspace HabitArc.xcworkspace -scheme HabitArc -archivePath ./build/HabitArc.xcarchive archive
```

### Environment Variables

Create `.env` file:

```env
APP_ENV=production
ENABLE_ANALYTICS=false
```

## Testing

```bash
# Unit tests
npm test

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e
```

## Contributing

This is a production-ready reference implementation. For contributions:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/yourusername/habitarc/issues)
- Email: support@habitarc.app

---

**Built with ❤️ using React Native**

*Production-ready • Offline-first • Privacy-focused*
