import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Feature } from './feature';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  name = environment.application.name;
  version = environment.application.version;
  bootstrap = environment.application.bootstrap;
  fontawesome = environment.application.fontawesome;

  features: Feature[];

  constructor() {
    this.features =
      [
        {
          name: 'i18n Example',
          description: 'Internationalization with SSR - Multiple languages support',
          icon: 'fas fa-globe',
          link: 'i18n-example'
        }
      ];
  }
}
