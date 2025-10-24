# Budget Maker - JW Perfurações

A React Native mobile application for creating and managing construction budget estimates for artesian well drilling services.

## 📱 Features

- **Wizard-based Budget Creation**: Step-by-step flow for creating detailed budgets
- **Budget Types**: 
  - **Normal**: Full budgets with itemized products and services
  - **Clean**: Simplified budgets with basic information only
- **PDF Export**: Generate professional PDF estimates with company branding
- **Cloud Backup**: Sync budgets to GitHub Gists for data safety
- **Budget Management**: View, edit, and delete existing budgets
- **Preset System**: Quick selection of common products and services
- **Custom Items**: Add custom line items with quantities and pricing

## 🛠️ Tech Stack

- **Framework**: React Native 0.70.6
- **Language**: TypeScript
- **Navigation**: React Navigation (Native Stack)
- **Storage**: AsyncStorage for local persistence
- **PDF Generation**: react-native-html-to-pdf
- **Styling**: React Native StyleSheet

## 📋 Prerequisites

- Node.js 16+
- Yarn package manager
- React Native development environment set up
  - For Android: Android Studio, JDK 11
  - For iOS: Xcode (macOS only)

## 🚀 Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/webergnr/budget-maker.git
   cd budget-maker
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your GitHub credentials (see [Environment Setup](#-environment-variables))

4. For iOS, install pods:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

**Start Metro bundler:**
```bash
yarn start
```

**Run on Android:**
```bash
yarn android
```

**Run on iOS:**
```bash
yarn ios
```

## 🔐 Environment Variables

The app uses environment variables for GitHub Gist integration (cloud backup feature).

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```

2. Add your credentials to `.env`:
   ```
   GH_TOKEN=your_github_personal_access_token
   GIST_ID=your_gist_id
   ```

3. Restart Metro with cache cleared:
   ```bash
   yarn start --reset-cache
   ```

For detailed setup instructions, see [ENV_SETUP.md](./ENV_SETUP.md)

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Wizard*.tsx     # Wizard step components
│   └── Form*.tsx       # Form input components
├── screens/            # Main screen components
│   ├── Home.tsx        # Budget list and management
│   ├── NewBudget.tsx   # Budget creation wizard
│   └── EditBudget.tsx  # Budget editing interface
├── utils/              # Utility functions
│   ├── storageBudget.ts    # AsyncStorage operations
│   ├── budgetHTML.ts       # PDF template generation
│   ├── pdfShare.ts         # PDF sharing functionality
│   └── date.ts             # Date formatting utilities
├── constants.tsx       # Product presets and configuration
└── imgs/              # Base64 encoded assets
```

## 🔨 Available Scripts

- `yarn start` - Start Metro bundler
- `yarn android` - Run on Android device/emulator
- `yarn ios` - Run on iOS device/simulator
- `yarn lint` - Run ESLint
- `yarn test` - Run Jest tests

## 🤝 Contributing

This is a private project for JW Perfurações. If you have access and want to contribute:

1. Create a feature branch
2. Make your changes
3. Run linting: `yarn lint`
4. Submit a pull request

## 📄 License

Private - All rights reserved

## 👨‍💻 Author

**JW Perfurações**
- Email: jwperfuracoes@yahoo.com.br
- Phone: (17) 99776.0629

---

Built with ❤️ using React Native
