import { Component, inject, input } from '@angular/core';
import { CookiePreferences } from './cookie-preferences';
import { SupportDetails } from './support-details';
import { aboutPages, policyPages } from './site-content';

type StorePage = (typeof policyPages)[number] | (typeof aboutPages)[number];

@Component({
  selector: 'app-store-information',
  imports: [SupportDetails],
  template: `
    <section class="catalog-banner">
      <div class="wrap">
        <h1>{{ page().title }}</h1>
        <p>{{ page().intro }}</p>
      </div>
    </section>

    <div class="wrap information-content">
      @for (section of page().sections; track section.title) {
        @if (page().questions) {
          <details class="information-question">
            <summary>{{ section.title }}</summary>
            <p>{{ section.text }}</p>
          </details>
        } @else {
          <section class="information-section">
            <h2>{{ section.title }}</h2>
            <p>{{ section.text }}</p>
            @if (section.source; as source) {
              <a class="text-link" [href]="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a>
            }
          </section>
        }
      }
      @if (page().contact) {
        <section class="information-section information-contact">
          <h2>Servicio al cliente</h2>
          <app-support-details/>
        </section>
      }
      @if (page().cookieSettings) {
        <button type="button" class="button button-outline" aria-haspopup="dialog"
          (click)="preferencesDialog.showModal()">Cambiar preferencias de cookies</button>
        <dialog #preferencesDialog class="cookie-settings-dialog" aria-labelledby="cookie-settings-title">
          <div class="dialog-content">
            <div class="dialog-header">
              <h2 id="cookie-settings-title">Preferencias de cookies</h2>
            </div>
            <p>
              @switch (cookies.decision()) {
                @case ('accepted') { Actualmente aceptas las cookies opcionales. }
                @case ('declined') { Actualmente rechazas las cookies opcionales. }
                @default { Elige si deseas aceptar las cookies opcionales. }
              }
            </p>
            <div class="cookie-actions">
              <button class="button button-outline" type="button" (click)="preferencesDialog.close()">Cerrar</button>
              <button class="button button-outline" type="button"
                (click)="cookies.save('declined'); preferencesDialog.close()">No acepto</button>
              <button class="button button-green" type="button"
                (click)="cookies.save('accepted'); preferencesDialog.close()">Sí, acepto</button>
            </div>
          </div>
        </dialog>
      }
    </div>
  `,
})
export class StoreInformation {
  readonly page = input.required<StorePage>();
  readonly cookies = inject(CookiePreferences);
}
