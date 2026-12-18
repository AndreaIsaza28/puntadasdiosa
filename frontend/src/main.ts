import { provideExperimentalZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { routes } from './app/routes';
import { Storefront } from './app/storefront';

bootstrapApplication(Storefront, {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideRouter(routes, withHashLocation(), withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
  ],
}).catch(console.error);
