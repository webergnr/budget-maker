# Budget Maker - AI Coding Instructions

## Project Overview
This is a React Native (0.70.6) app for creating and managing construction budget estimates for artesian well drilling services ("JW Perfurações"). The app uses TypeScript and follows a wizard-based flow for budget creation.

## Architecture & Core Patterns

### Navigation Structure
- **Stack Navigator**: Uses `@react-navigation/native-stack` with three main screens:
  - `Home`: Budget list with pagination, PDF export, and cloud backup
  - `NewBudget`: 10-step wizard for creating budgets
  - `EditBudget`: Budget modification interface

### Data Flow & State Management
- **Local Storage**: Uses `AsyncStorage` with custom serialization for Date objects
- **Wizard State**: Multi-step forms use `useState` with indexed switching (`wizardIndex`)
- **Type Safety**: Central interfaces in `src/screens/NewBudget.tsx`:
  ```typescript
  interface IBudget {
    id: number; date: Date; name: string; phone?: string;
    place: string; size: string; payment: string; items: IItem[];
  }
  ```

### Business Logic Patterns

#### Preset System
- **Static Configuration**: All product presets defined in `src/constants.tsx` with nested structure
- **Dynamic Wizard Flow**: Conditional navigation based on selected presets (case 4 skips to case 9 if no presets)
- **Preset Processing**: Each preset category has `questionType`, `qtyType`, and predefined items

#### PDF Generation & Export
- **HTML Templates**: Uses `react-native-html-to-pdf` with custom HTML generation in `src/utils/budgetHTML.ts`
- **Base64 Assets**: Logos/icons embedded as base64 strings in `src/imgs/` directory
- **Native Sharing**: Direct integration with platform share dialogs via `react-native-share`

### Data Persistence Strategy
- **Single Storage Key**: All budgets stored under `@budgets` key as JSON array
- **Date Serialization**: Custom type `TBudgetDateString` handles Date ↔ string conversion
- **Cloud Backup**: GitHub Gists integration for data backup/restore (tokens in `src/screens/Home.tsx`)

## Development Workflows

### Build & Run Commands
```bash
# Development
npm run start          # Metro bundler
npm run android        # Android development build
npm run ios           # iOS development build

# Code Quality
npm run lint          # ESLint with TypeScript support
npm test             # Jest unit tests
```

### Platform-Specific Considerations
- **Android**: Configured for both old and new React Native architecture
- **iOS**: Standard configuration with proper Info.plist setup
- **Base64 Assets**: All images stored as base64 to avoid bundling issues

## Code Conventions & Patterns

### Error Handling
- **Silent Failures**: Most async operations use `try/catch` with `console.log`/`console.error`
- **No User Feedback**: Errors typically don't surface to UI (except backup operations)
- **Graceful Degradation**: Missing data returns empty arrays/default values

### Component Structure
- **Wizard Components**: Named `Wizard*` with consistent `nextWizard()` callback pattern
- **Inline Styles**: Heavy use of React Native StyleSheet objects defined inline
- **Modal Patterns**: Full-screen overlays with `position: 'absolute'` and dark backgrounds

### TypeScript Usage
- **Interface Exports**: Main data types exported from screen files
- **Prop Typing**: Navigation props properly typed with `RootStackParamList`
- **Any Usage**: Some components use `any` for props (e.g., `SingleItem.tsx`)

### Styling Conventions
- **Color Palette**: Green (`#00aa00`, `#88aa88`), Blue (`#3989c6`), Gray variants
- **Consistent Patterns**: Rounded buttons (8px radius), consistent padding (10px)
- **Responsive**: Uses flex layouts with percentage widths

## Key Files to Understand
- `src/constants.tsx`: Product catalog and preset definitions
- `src/utils/storageBudget.ts`: Data persistence layer with AsyncStorage
- `src/screens/NewBudget.tsx`: Core wizard flow and business logic
- `src/utils/budgetHTML.ts`: PDF template generation
- `src/screens/Home.tsx`: List view with backup/restore functionality

## Integration Points
- **Currency Formatting**: Uses `currency.js` library for monetary values
- **Date Handling**: Custom utilities in `src/utils/date.ts`
- **File System**: React Native FS for PDF generation and sharing
- **External APIs**: GitHub Gists API for cloud backup functionality

When working with this codebase, prioritize understanding the wizard flow state management and the preset system configuration, as these drive most of the application's core functionality.