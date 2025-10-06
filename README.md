# Angular i18n with SSR Example

A minimal Angular project demonstrating internationalization (i18n) with Server-Side Rendering (SSR).

## Features

- ✅ Angular 20.1.3 with SSR
- ✅ i18n support for multiple languages
- ✅ **Language switcher in navbar** (top-right)
- ✅ Complete example component
- ✅ Spanish and French translations included
- ✅ Bootstrap 5.3.7 UI
- ✅ FontAwesome 7.0.0 icons

## Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm start
```
Visit [http://localhost:4200](http://localhost:4200) and click on the i18n Example card.

**Note:** Look at the **top-right corner** of the navbar to see the language switcher! 🌍

## i18n Workflow

### 1. View the Example
Navigate to `/i18n-example` to see all i18n features in action.

### 2. Build All Locales
```bash
npm run build:i18n
```

This creates builds for:
- English (en-US) - default
- Spanish (es)
- French (fr)

### 3. Serve Specific Locale

**English:**
```bash
npm run serve:en
```

**Spanish:**
```bash
npm run serve:es
```

**French:**
```bash
npm run serve:fr
```

Then visit [http://localhost:4000](http://localhost:4000)

**Click the language button** in the top-right corner to switch languages!

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start development server (port 4200) |
| `npm run build` | Build for production |
| `npm run build:i18n` | Build all locales with SSR |
| `npm run extract-i18n` | Extract translation messages |
| `npm run serve:en` | Serve English version (SSR) |
| `npm run serve:es` | Serve Spanish version (SSR) |
| `npm run serve:fr` | Serve French version (SSR) |
| `npm test` | Run unit tests |
| `npm run lint` | Run linter |

## Project Structure

```
src/
├── app/
│   └── features/
│       ├── home/              # Home page with i18n card
│       ├── i18n-example/      # Complete i18n example
│       └── not-found/         # 404 page
├── locale/                    # Translation files
│   ├── messages.es.xlf       # Spanish
│   └── messages.fr.xlf       # French
└── assets/                    # Static assets
```

## Documentation

- **LANGUAGE-SWITCHER-GUIDE.md** - Quick guide to using the language switcher
- **HOW-TO-CHANGE-LANGUAGE.md** - Detailed language switching instructions
- **I18N-README.md** - Complete i18n guide
- **QUICKSTART-I18N.md** - Quick reference
- **I18N-INTEGRATION.md** - Integration summary
- **HOW-TO-ADD-LOCALE-SWITCHER.md** - Locale switcher guide

## Supported Languages

| Language | Code | Status |
|----------|------|--------|
| English | en-US | ✅ Default |
| Spanish | es | ✅ Complete |
| French | fr | ✅ Complete |

## Author

danny
