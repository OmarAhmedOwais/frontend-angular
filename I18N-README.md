# Angular i18n (Internationalization) with SSR

This project demonstrates how to implement internationalization (i18n) in an Angular application with Server-Side Rendering (SSR) support.

## Features

- ✅ Multiple language support (English, Spanish, French)
- ✅ Server-Side Rendering (SSR) compatible
- ✅ Text translation with i18n markers
- ✅ Date and number formatting (locale-aware)
- ✅ Plural translations (ICU messages)
- ✅ Attribute translations (title, placeholder, etc.)
- ✅ Select/ICU messages for conditional text

## Quick Start

### 1. View the i18n Example

Navigate to `/i18n-example` route to see the internationalization demo component with various examples.

### 2. Extract Translation Messages

After adding i18n markers to your templates, extract them:

```bash
npm run extract-i18n
```

This will generate `src/locale/messages.xlf` (source XLIFF file).

### 3. Create Translation Files

Copy the source file to create translations for other languages:

```bash
copy src\locale\messages.xlf src\locale\messages.es.xlf
copy src\locale\messages.xlf src\locale\messages.fr.xlf
```

### 4. Translate the Files

Open `messages.es.xlf` and `messages.fr.xlf` and translate the `<target>` elements.

Example for Spanish (`messages.es.xlf`):
```xml
<trans-unit id="pageTitle" datatype="html">
  <source>Internationalization Example</source>
  <target>Ejemplo de Internacionalización</target>
  <context-group purpose="location">
    <context context-type="sourcefile">src/app/features/i18n-example/i18n-example.html</context>
    <context context-type="linenumber">4</context>
  </context-group>
</trans-unit>
```

### 5. Build with Localization

Build the application with all locales:

```bash
npm run build:i18n
```

This creates separate builds for each locale in:
- `dist/angular-starter/browser/en-US/`
- `dist/angular-starter/browser/es/`
- `dist/angular-starter/browser/fr/`

### 6. Serve Localized Version

Serve the localized application with SSR:

```bash
# English (default)
npm run serve:en

# Spanish
npm run serve:es

# French
npm run serve:fr
```

Then open your browser at `http://localhost:4000`

## How to Use i18n in Your Components

### Basic Text Translation

```html
<h1 i18n="@@uniqueId">Text to translate</h1>
<p i18n>Simple text without ID</p>
```

### Text with Variables

```html
<p i18n>Hello, {{ userName }}!</p>
<p i18n>You have {{ count }} messages.</p>
```

### Attribute Translation

```html
<button i18n-title title="Click me">Button</button>
<input i18n-placeholder placeholder="Enter your name">
```

### Plural Translation (ICU)

```html
<p i18n>
  {count, plural,
    =0 {No items}
    =1 {One item}
    other {{{ count }} items}
  }
</p>
```

### Select Messages (ICU)

```html
<p i18n>
  {gender, select,
    male {He}
    female {She}
    other {They}
  } will arrive soon.
</p>
```

### Date and Number Formatting

These automatically adapt to the locale:

```html
<p>{{ currentDate | date:'fullDate' }}</p>
<p>{{ price | currency }}</p>
<p>{{ percentage | percent }}</p>
<p>{{ bigNumber | number }}</p>
```

## Project Structure

```
src/
├── locale/                          # Translation files
│   ├── messages.xlf                # Source (English)
│   ├── messages.es.xlf             # Spanish translations
│   └── messages.fr.xlf             # French translations
├── app/
│   ├── features/
│   │   └── i18n-example/           # Example component
│   │       ├── i18n-example.ts     # Component with LOCALE_ID injection
│   │       ├── i18n-example.html   # Template with i18n markers
│   │       └── i18n-example.css
│   └── app.config.ts               # App configuration
└── environments/                    # Environment configs
```

## Configuration

### angular.json

```json
{
  "i18n": {
    "sourceLocale": "en-US",
    "locales": {
      "es": {
        "translation": "src/locale/messages.es.xlf",
        "baseHref": "/es/"
      },
      "fr": {
        "translation": "src/locale/messages.fr.xlf",
        "baseHref": "/fr/"
      }
    }
  }
}
```

### Package.json Scripts

```json
{
  "extract-i18n": "ng extract-i18n",
  "build:i18n": "ng build --localize",
  "serve:en": "node dist/angular-starter/server/en-US/server.mjs",
  "serve:es": "node dist/angular-starter/server/es/server.mjs",
  "serve:fr": "node dist/angular-starter/server/fr/server.mjs"
}
```

## Best Practices

1. **Use Unique IDs**: Always use `@@uniqueId` for your i18n markers to avoid conflicts
   ```html
   <h1 i18n="@@pageTitle">My Page</h1>
   ```

2. **Meaningful IDs**: Use descriptive IDs that indicate the context
   ```html
   <button i18n="@@loginButton">Login</button>
   <button i18n="@@submitButton">Submit</button>
   ```

3. **Add Context**: Use descriptions to help translators
   ```html
   <p i18n="User greeting on homepage|@@welcomeMessage">Welcome!</p>
   ```

4. **Avoid Hard-coded Text**: Always use i18n markers for user-facing text

5. **Test All Locales**: Build and test each locale before deployment

## SSR Considerations

- Each locale gets its own server bundle
- The `LOCALE_ID` token is automatically provided based on the build locale
- Date/number pipes automatically use the current locale
- Server renders the correct locale based on the request URL

## Deployment

For production deployment with multiple locales:

1. Build all locales: `npm run build:i18n`
2. Deploy all locale folders from `dist/angular-starter/`
3. Configure your web server to route:
   - `/` → en-US version
   - `/es/` → Spanish version
   - `/fr/` → French version

### Nginx Example

```nginx
server {
  listen 80;
  
  location /es/ {
    alias /var/www/app/es/;
    try_files $uri $uri/ /es/index.html;
  }
  
  location /fr/ {
    alias /var/www/app/fr/;
    try_files $uri $uri/ /fr/index.html;
  }
  
  location / {
    root /var/www/app/en-US/;
    try_files $uri $uri/ /index.html;
  }
}
```

## Resources

- [Angular i18n Guide](https://angular.dev/guide/i18n)
- [XLIFF Format](http://docs.oasis-open.org/xliff/xliff-core/v2.0/xliff-core-v2.0.html)
- [ICU Message Format](https://formatjs.io/docs/core-concepts/icu-syntax/)

## Troubleshooting

### Issue: Translations not showing
- Ensure you ran `npm run extract-i18n`
- Check that translation files exist in `src/locale/`
- Verify `<target>` tags are filled in translation files
- Build with `--localize` flag

### Issue: Server not starting
- Make sure you built with `npm run build:i18n` first
- Check the correct locale path in the serve command

### Issue: Build errors
- Ensure all `<trans-unit>` elements have valid `<target>` tags
- Check for malformed XML in `.xlf` files
- Validate that locale codes match in `angular.json`
