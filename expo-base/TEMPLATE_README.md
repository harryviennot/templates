# Expo React Native Template

A production-ready Expo React Native template with TypeScript, NativeWind (Tailwind CSS), i18next, and a flexible API client.

## Features

- ✅ **Expo Router** - File-based routing
- ✅ **TypeScript** - Full type safety
- ✅ **NativeWind v4** - Tailwind CSS for React Native
- ✅ **i18next** - Internationalization (English & French included)
- ✅ **Flexible API Client** - Axios with automatic token refresh
- ✅ **Secure Token Storage** - expo-secure-store
- ✅ **Path Aliases** - Clean imports with `@/` prefix
- ✅ **Custom Theme** - Pre-configured color system
- ✅ **ESLint & Prettier** - Code quality and formatting

## Quick Start

### 1. Use This Template

Click the "Use this template" button on GitHub or:

```bash
# Clone this repository
git clone https://github.com/YOUR_USERNAME/YOUR_TEMPLATE_NAME.git my-new-app
cd my-new-app

# Remove git history and start fresh
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Your API

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` and set your API URL:

```bash
EXPO_PUBLIC_API_URL=https://your-api-url.com
```

### 4. Customize App Name

Update in `package.json`:
```json
{
  "name": "your-app-name"
}
```

Update in `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-name"
  }
}
```

### 5. Run the App

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Project Structure

```
src/
├── api/                    # API client and services
│   ├── api-client.ts      # Flexible Axios client
│   ├── token-manager.ts   # Secure token storage
│   ├── services/          # API service layer
│   └── README.md          # API documentation
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Home screen
├── components/             # Reusable components
│   └── LanguageSwitcher.tsx
├── locales/               # i18next translations
│   ├── i18n.ts
│   ├── en.json
│   └── fr.json
├── types/                 # TypeScript types
│   ├── auth.ts
│   └── index.ts
├── utils/                 # Utility functions
├── hooks/                 # Custom React hooks
├── contexts/              # React contexts
├── constants.ts           # App constants
├── theme.ts               # Theme configuration
└── global.css            # Global Tailwind styles
```

## API Client Usage

### Basic Request
```typescript
import { api } from "@/api";

// Authenticated request
const user = await api.get<User>("/users/me");

// Public request (no auth)
await api.public.post("/auth/login", credentials);

// External API
await api.external.get("https://api.github.com/users/octocat");
```

See [src/api/README.md](src/api/README.md) for complete API documentation.

## Internationalization (i18n)

### Using translations:
```typescript
import { useTranslation } from "react-i18next";

function MyComponent() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <Text>{t("common.welcome")}</Text>
      <Button onPress={() => i18n.changeLanguage("fr")}>
        Français
      </Button>
    </>
  );
}
```

### Adding a new language:
1. Create `src/locales/es.json` (for Spanish)
2. Add to `src/locales/i18n.ts`:
```typescript
import es from "./es.json";

const resources = {
  en: { translation: en },
  fr: { translation: fr },
  es: { translation: es }, // Add this
};
```

## Styling with NativeWind

Use Tailwind CSS classes directly:

```tsx
<View className="flex-1 items-center justify-center bg-surface">
  <Text className="text-2xl font-bold text-foreground-heading">
    Hello World
  </Text>
  <Button className="mt-4 rounded-lg bg-primary px-6 py-3">
    <Text className="text-white">Press Me</Text>
  </Button>
</View>
```

Custom colors defined in `tailwind.config.js`:
- `primary` - Brand color
- `surface` - Background colors
- `foreground` - Text colors
- `border` - Border colors
- And many more...

## Path Aliases

Import with clean aliases instead of relative paths:

```typescript
// ✅ Clean imports
import { api } from "@/api";
import { Button } from "@/components/Button";
import type { User } from "@/types";
import { formatDate } from "@/utils/dates";

// ❌ Avoid this
import { api } from "../../../api";
import { Button } from "../../components/Button";
```

## Authentication Flow

This template includes a complete auth setup:

1. **Login/Signup** - Use `api.public.post()` for auth endpoints
2. **Token Storage** - Automatic secure storage with expo-secure-store
3. **Token Refresh** - Automatic refresh on 401 errors
4. **Session Expiry** - Auto-redirect to login when session expires

Example:
```typescript
import { api, tokenManager } from "@/api";

// Login
const response = await api.public.post<AuthResponse>("/auth/login", {
  email: "user@example.com",
  password: "password",
});

// Store tokens (client does this automatically after login)
await tokenManager.setTokens(
  response.data.access_token,
  response.data.refresh_token,
  response.data.expires_in
);

// All subsequent requests automatically include the token
const user = await api.get("/users/me");

// Logout
await tokenManager.clearTokens();
```

## Customization

### Update Theme Colors

Edit `tailwind.config.js` to change your brand colors:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#your-color",
          light: "#lighter-shade",
          dark: "#darker-shade",
        },
      },
    },
  },
};
```

### Add New API Services

Create service files in `src/api/services/`:

```typescript
// src/api/services/recipe.service.ts
import { api } from "../api-client";

export const recipeService = {
  getAll: async () => {
    const response = await api.get<Recipe[]>("/recipes");
    return response.data;
  },

  create: async (data: CreateRecipeRequest) => {
    const response = await api.post<Recipe>("/recipes", data);
    return response.data;
  },
};
```

Export from `src/api/services/index.ts`:
```typescript
export * from "./recipe.service";
```

## Scripts

```bash
npm start          # Start Expo dev server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in web browser
npm run lint       # Run ESLint
npm run type-check # Run TypeScript checker
npm run format     # Format code with Prettier
```

## Environment Variables

Create a `.env` file with:

```bash
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:8000

# Add other environment variables as needed
# EXPO_PUBLIC_ANALYTICS_KEY=your-key
```

**Note:** Variables must start with `EXPO_PUBLIC_` to be accessible in the app.

## Next Steps

1. ✅ Configure your API URL in `.env`
2. ✅ Update app name in `package.json` and `app.json`
3. ✅ Customize theme colors in `tailwind.config.js`
4. ✅ Add your app icon and splash screen
5. ✅ Set up your backend API endpoints
6. ✅ Create your app screens in `src/app/`
7. ✅ Add your API services in `src/api/services/`
8. ✅ Build your components in `src/components/`

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [NativeWind](https://www.nativewind.dev/)
- [i18next](https://react.i18next.com/)
- [API Client Guide](src/api/README.md)

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
