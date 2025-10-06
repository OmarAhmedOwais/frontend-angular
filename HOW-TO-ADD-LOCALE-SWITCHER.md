# How to Add the Locale Switcher to Your App

The locale switcher component allows users to change the language/locale of your application.

## Option 1: Add to App Component (Global Header)

If you want the locale switcher available on all pages:

### 1. Update `src/app/app.ts`

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocaleSwitcher } from './shared/locale-switcher/locale-switcher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LocaleSwitcher],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'angular-starter';
}
```

### 2. Update `src/app/app.html`

Add the locale switcher to your header/nav:

```html
<header class="navbar navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">My App</a>
    <div class="ms-auto">
      <app-locale-switcher></app-locale-switcher>
    </div>
  </div>
</header>

<router-outlet />
```

## Option 2: Add to Specific Component

If you only want the locale switcher on certain pages:

### Update Your Component

```typescript
import { Component } from '@angular/core';
import { LocaleSwitcher } from '../../shared/locale-switcher/locale-switcher';

@Component({
  selector: 'app-your-component',
  imports: [LocaleSwitcher, /* other imports */],
  templateUrl: './your-component.html',
  styleUrl: './your-component.css'
})
export class YourComponent {
  // ...
}
```

### Update Your Template

```html
<div class="container">
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h1>My Page</h1>
    <app-locale-switcher></app-locale-switcher>
  </div>
  <!-- Rest of your content -->
</div>
```

## Option 3: Add to Navigation Menu

### Example with Bootstrap Navbar

```html
<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">Brand</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
            data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link" routerLink="/">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" routerLink="/about">About</a>
        </li>
      </ul>
      <!-- Add locale switcher to right side -->
      <app-locale-switcher></app-locale-switcher>
    </div>
  </div>
</nav>
```

## Styling Tips

### Customize Button Style

Edit `src/app/shared/locale-switcher/locale-switcher.css`:

```css
/* Make button larger */
.btn-outline-primary {
  border-radius: 20px;
  padding: 0.5rem 1.25rem;
  font-size: 1rem;
}

/* Different color scheme */
.btn-outline-primary {
  border-color: #28a745;
  color: #28a745;
}

.btn-outline-primary:hover {
  background-color: #28a745;
  color: white;
}
```

### Make it Circular

```css
.btn-outline-primary {
  border-radius: 50%;
  width: 40px;
  height: 40px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Hide text, show only flag */
.btn-outline-primary span:last-child {
  display: none;
}
```

## How It Works

1. **Current Locale Detection:** Uses Angular's `LOCALE_ID` token
2. **URL Structure:** 
   - English: `/` or `/en-US/`
   - Spanish: `/es/`
   - French: `/fr/`
3. **Switching:** Redirects to the same page in the new locale
4. **State Preservation:** Maintains the current route path

## Important Notes

### For Production Deployment

The locale switcher works with properly configured multi-locale builds:

1. Build all locales:
   ```bash
   npm run build:i18n
   ```

2. Your server must be configured to serve different locales at different paths

3. Example Nginx configuration (see `I18N-README.md` for full example)

### Development Mode

In development (`npm start`), the locale switcher won't work perfectly because:
- Dev server only serves one locale at a time
- Use production builds to test locale switching

### Testing Locale Switching

```bash
# Build all locales
npm run build:i18n

# Test each locale
npm run serve:en
npm run serve:es
npm run serve:fr
```

## See It in Action

The locale switcher is already demonstrated in the i18n example component at `/i18n-example`

---

**That's it!** The locale switcher is now integrated and ready to use.
