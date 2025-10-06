# 🌍 How to Change Language in the Application

The language switcher has been added to the navbar and is now visible on all pages!

## 📍 Location

Look at the **top-right corner** of the navbar. You'll see a button with a flag emoji and the current language name.

## 🔄 How to Switch Languages

### In Development Mode (`npm start`)

**Important:** The language switcher **won't fully work** in development mode because the dev server only runs one locale at a time.

To test different languages in development:
1. Stop the server (Ctrl+C)
2. The default is English

### In Production Mode (Recommended)

This is where the language switcher works perfectly!

#### Step 1: Build All Locales
```bash
npm run build:i18n
```

This creates separate builds for:
- 🇺🇸 English (en-US)
- 🇪🇸 Spanish (es)
- 🇫🇷 French (fr)

#### Step 2: Serve a Locale

**For Spanish:**
```bash
npm run serve:es
```
Visit: http://localhost:4000

**For French:**
```bash
npm run serve:fr
```
Visit: http://localhost:4000

**For English:**
```bash
npm run serve:en
```
Visit: http://localhost:4000

#### Step 3: Use the Language Switcher

1. **Look at the navbar** (top-right corner)
2. **Click the language button** (shows flag + language name)
3. **Select your preferred language** from the dropdown:
   - 🇺🇸 English
   - 🇪🇸 Español
   - 🇫🇷 Français
4. **The page reloads** in the selected language!

## ✨ What Changes When You Switch Languages?

### Everything Gets Translated:
- ✅ All page text
- ✅ Dates (formatted for locale)
- ✅ Numbers (formatted for locale)
- ✅ Currency symbols
- ✅ Button labels
- ✅ Tooltips and placeholders
- ✅ Plural forms

### Example:

**In English:**
- Date: "January 15, 2025"
- Number: "1,234.56"
- Currency: "$1,234.56"

**In Spanish:**
- Date: "15 de enero de 2025"
- Number: "1.234,56"
- Currency: "1.234,56 €"

**In French:**
- Date: "15 janvier 2025"
- Number: "1 234,56"
- Currency: "1 234,56 €"

## 🎯 Quick Test Instructions

### Full Test (All Languages)

```bash
# 1. Build all locales
npm run build:i18n

# 2. Serve Spanish
npm run serve:es

# 3. Open browser
# Visit: http://localhost:4000

# 4. Click language switcher (top-right)
# 5. Try switching between languages
# 6. Notice everything translates!
```

### What You'll See:

1. **Navbar:** Language switcher button with flag
2. **Click it:** Dropdown with 3 languages
3. **Current language:** Has a green checkmark ✓
4. **Select different language:** Page reloads in new language

## 🔧 How It Works Behind the Scenes

### URL Structure:

- **English (default):** `http://localhost:4000/`
- **Spanish:** `http://localhost:4000/es/`
- **French:** `http://localhost:4000/fr/`

### When You Click a Language:

1. Detects current URL path
2. Removes old locale prefix (if any)
3. Adds new locale prefix
4. Redirects to new URL
5. Server serves the correct locale bundle
6. Everything appears in the selected language!

## 📱 Where Is the Language Switcher?

The language switcher appears in the **navbar** on:
- ✅ Home page
- ✅ i18n Example page
- ✅ All pages (global navigation)

It looks like this:
```
┌─────────────────────┐
│ 🇺🇸 English    ▼    │
└─────────────────────┘
```

When clicked:
```
┌─────────────────────┐
│ 🇺🇸 English    ▼    │
├─────────────────────┤
│ 🇺🇸 English      ✓ │
│ 🇪🇸 Español         │
│ 🇫🇷 Français        │
└─────────────────────┘
```

## 💡 Pro Tips

### 1. **Always Build Before Testing**
```bash
npm run build:i18n
```

### 2. **Open in Private/Incognito**
This prevents caching issues when testing different locales.

### 3. **Check the URL**
After switching languages, verify the URL:
- English: No `/es/` or `/fr/` in URL
- Spanish: Has `/es/` in URL
- French: Has `/fr/` in URL

### 4. **Visit i18n Example Page**
Go to `/i18n-example` to see all translation features in action!

## ❓ Troubleshooting

### Issue: "Language switcher doesn't change anything"
**Solution:** You must build first!
```bash
npm run build:i18n
npm run serve:es
```

### Issue: "I only see English"
**Solution:** Make sure you're running the correct serve command:
- `npm run serve:es` for Spanish
- `npm run serve:fr` for French

### Issue: "Dropdown doesn't work"
**Solution:** 
- Make sure you built the project
- Check that Bootstrap JavaScript is loaded
- Try refreshing the page

### Issue: "404 error after switching"
**Solution:** 
- Each locale needs its own server running
- Switch to correct serve command for desired locale

## 🎓 Learn More

Visit the **i18n Example** page (`/i18n-example`) to see:
- All translation patterns
- How dates/numbers format differently
- Plural translations
- And much more!

## 📚 Additional Documentation

- `I18N-README.md` - Complete i18n guide
- `QUICKSTART-I18N.md` - Quick reference
- `HOW-TO-ADD-LOCALE-SWITCHER.md` - Technical details

---

**The language switcher is now in your navbar! Build and test it out! 🌍**
