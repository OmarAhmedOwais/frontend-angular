import { Component, LOCALE_ID, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-i18n-example',
  imports: [CommonModule],
  templateUrl: './i18n-example.html',
  styleUrl: './i18n-example.css'
})
export class I18nExample {
  currentLocale: string;
  currentDate = new Date();
  price = 1234.56;
  count = 5;

  constructor(@Inject(LOCALE_ID) locale: string) {
    this.currentLocale = locale;
  }
}
