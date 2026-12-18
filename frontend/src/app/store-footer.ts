import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SupportDetails } from './support-details';
import { aboutPages, policyPages } from './site-content';

@Component({
  selector: 'app-store-footer',
  imports: [RouterLink, SupportDetails],
  template: `
    <footer class="site-footer">
      <div class="wrap footer-grid">
        <section aria-labelledby="footer-policies">
          <h2 id="footer-policies">Nuestras políticas</h2>
          <ul>
            @for (page of policies; track page.slug) {
              <li><a [routerLink]="['/', page.slug]">{{ page.title }}</a></li>
            }
          </ul>
        </section>
        <section aria-labelledby="footer-about">
          <h2 id="footer-about">Acerca de nosotros</h2>
          <ul>
            @for (page of about; track page.slug) {
              <li><a [routerLink]="['/', page.slug]">{{ page.title }}</a></li>
            }
          </ul>
        </section>
        <section aria-labelledby="footer-support">
          <h2 id="footer-support">Servicio al cliente</h2>
          <app-support-details/>
        </section>
      </div>
      <div class="footer-copyright">© Puntadas de Diosa</div>
    </footer>
  `,
})
export class StoreFooter {
  readonly policies = policyPages;
  readonly about = aboutPages;
}
