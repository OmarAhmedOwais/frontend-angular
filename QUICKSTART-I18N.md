# Quick Start Guide - Angular i18n with SSR

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```
Visit `http://localhost:4200` and navigate to `/i18n-example`

### 3. View the i18n Example
The example component demonstrates:
- Text translation
- Date/number formatting (locale-aware)
- Plural handling (ICU messages)
- Attribute translation
- Variables in translations

## 📝 Step-by-Step i18n Workflow

### Step 1: Extract Translation Messages
After you've added i18n markers to your components:

```bash
npm run extract-i18n
```

This creates `src/locale/messages.xlf` - the base translation file.

### Step 2: Build with All Locales
Build the application with SSR for all configured languages:

```bash
npm run build:i18n
```

This creates separate builds for:
- English (en-US) - default
- Spanish (es)
- French (fr)

### Step 3: Serve a Specific Locale

**English (Default):**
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

Then visit `http://localhost:4000`

## 🎯 Testing the Example

1. **Build all locales:**
   ```bash
   npm run build:i18n
   ```

2. **Serve Spanish version:**
   ```bash
   npm run serve:es
   ```

3. **Open browser:** `http://localhost:4000`

4. **Navigate to:** `/i18n-example`

5. **Observe:**
   - All text is in Spanish
   - Dates formatted for Spanish locale
   - Currency shows EUR symbol
   - Plurals use Spanish rules

6. **Try French:**
   ```bash
   npm run serve:fr
   ```
   Repeat steps 3-5

## 📂 Important Files

| File | Purpose |
|------|---------|
| `src/app/features/i18n-example/` | Example component showing all i18n features |
| `src/locale/messages.es.xlf` | Spanish translations |
| `src/locale/messages.fr.xlf` | French translations |
| `angular.json` | i18n configuration |
| `I18N-README.md` | Full documentation |

## 🔧 Common Commands

```bash
# Development
npm start                    # Start dev server (port 4200)
npm run extract-i18n         # Extract i18n messages

# Building
npm run build                # Build without localization
npm run build:i18n           # Build all locales with SSR

# Production Serving
npm run serve:en             # Serve English version
npm run serve:es             # Serve Spanish version  
npm run serve:fr             # Serve French version

# Testing
npm test                     # Run tests
npm run lint                 # Run linter
```

## ✅ What's Already Configured

- ✅ i18n setup in `angular.json`
- ✅ Example component with all i18n patterns
- ✅ Spanish translations (complete)
- ✅ French translations (complete)
- ✅ NPM scripts for extraction and serving
- ✅ SSR support for all locales

## 🎨 Adding i18n to Your Components

### Simple Example

**Component HTML:**
```html
<h1 i18n="@@myPageTitle">My Page</h1>
<p i18n="@@myDescription">This is a description</p>
```

**Extract and translate:**
```bash
npm run extract-i18n
```

Then edit `messages.es.xlf` and `messages.fr.xlf` to add translations.

**Build and test:**
```bash
npm run build:i18n
npm run serve:es
```

## 🌍 Supported Locales

| Locale | Language | Code | Status |
|--------|----------|------|--------|
| en-US  | English  | Default | ✅ Complete |
| es     | Spanish  | Español | ✅ Complete |
| fr     | French   | Français | ✅ Complete |

## 📚 Next Steps

1. **Explore the example:** `/i18n-example`
2. **Read full docs:** `I18N-README.md`
3. **Add i18n to your components:** Follow patterns in the example
4. **Extract and translate:** Use the workflow above

## ❓ Need Help?

- Check `I18N-README.md` for detailed documentation
- See troubleshooting section in main README
- Review the example component code

---

**Happy Internationalizing! 🌍**
