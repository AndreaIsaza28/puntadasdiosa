import { Component } from '@angular/core';
import { support } from './site-content';

@Component({
  selector: 'app-support-details',
  template: `
    <div class="support-details">
      <p><strong>Horarios</strong><br>{{ support.hours }}<br>{{ support.closed }}</p>
      <p><strong>Escríbenos</strong><br><a [href]="'mailto:' + support.email" target="_blank" rel="noopener noreferrer">{{ support.email }}</a></p>
      <p><strong>Línea WhatsApp</strong><br><a [href]="support.whatsappUrl" target="_blank" rel="noopener noreferrer">{{ support.whatsappNumber }}</a></p>
    </div>
  `,
})
export class SupportDetails {
  readonly support = support;
}
