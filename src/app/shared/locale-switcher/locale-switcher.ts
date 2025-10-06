import { Component, Inject, LOCALE_ID } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';

interface LocaleOption {
  code: string;
  name: string;
  flag: string;
}

@Component({
  selector: 'app-locale-switcher',
  imports: [CommonModule],
  templateUrl: './locale-switcher.html',
  styleUrl: './locale-switcher.css',
})
export class LocaleSwitcher {
  currentLocale: string;
  locales: LocaleOption[] = [
    { code: 'en-US', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  constructor(
    @Inject(LOCALE_ID) locale: string,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.currentLocale = locale;
  }

  getCurrentLocaleName(): string {
    const currentLocaleObj = this.locales.find(
      (loc) => loc.code === this.currentLocale
    );

    return currentLocaleObj ? currentLocaleObj.name : 'English';
  }

  getCurrentLocaleFlag(): string {
    const currentLocaleObj = this.locales.find(
      (loc) => loc.code === this.currentLocale
    );

    return currentLocaleObj ? currentLocaleObj.flag : '🇺🇸';
  }

  switchLocale(localeCode: string): void {
    const currentPath = this.document.location.pathname;

    // Remove existing locale prefix
    const localePattern = /^\/(en-US|es|fr)\//;
    let newPath = currentPath.replace(localePattern, '/');

    // Add new locale prefix (except for en-US which is default)

    newPath = `/${localeCode}${newPath}`;

    // Navigate to new locale
    this.document.location.href = newPath;
  }
}
