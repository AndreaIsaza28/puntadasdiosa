import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HeaderSearch } from './header-search';
import { CookiePreferences } from './cookie-preferences';
import { StoreFooter } from './store-footer';
import { support } from './site-content';
import { Cart, maxQuantity, priceLabel } from './cart';

interface OrderConfirmation {
  codigo: string;
  total: number;
  estado: string;
  whatsappUrl: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet, HeaderSearch, StoreFooter],
  host: { '(window:scroll)': 'updateScrollPosition()' },
  templateUrl: './storefront.html',
})
export class Storefront {
  readonly cart = inject(Cart);
  readonly cookies = inject(CookiePreferences);
  readonly support = support;
  readonly showBackToTop = signal(false);
  readonly shippingNotice = 'Envíos por ahora solo a Cali y zonas cercanas';
  readonly announcementPaused = signal(false);
  readonly money = priceLabel;
  readonly limit = maxQuantity;
  readonly name = signal('');
  readonly address = signal('');
  readonly notes = signal('');
  readonly submitting = signal(false);
  readonly checkoutError = signal('');
  private readonly confirmation = signal<{ payload: string; order: OrderConfirmation } | null>(null);
  private attempt?: { payload: string; id: string };
  private readonly orderData = computed(() => ({
    nombre: this.name().trim(),
    direccion: this.address().trim(),
    nota: this.notes().trim(),
    productos: this.cart.items().map(({ product, quantity }) => ({
      productoId: product.id,
      cantidad: quantity,
    })),
  }));
  readonly savedOrder = computed(() => {
    const confirmation = this.confirmation();
    return confirmation?.payload === JSON.stringify(this.orderData()) ? confirmation.order : null;
  });

  updateScrollPosition() {
    this.showBackToTop.set(window.scrollY > 64);
  }

  scrollToTop(homeLink: HTMLAnchorElement) {
    homeLink.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  closeOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement) {
    if (event.target === dialog && !this.submitting()) dialog.close();
  }

  async continuePurchase() {
    if (this.submitting()) return;
    const data = this.orderData();
    this.checkoutError.set('');
    if (!data.nombre || !data.direccion || !data.nota || !data.productos.length) {
      this.checkoutError.set('Completa tu nombre, dirección y nota para registrar el pedido.');
      return;
    }

    this.submitting.set(true);
    let whatsappTab = this.openCheckoutTab();
    try {
      const payload = JSON.stringify(data);
      if (this.attempt?.payload !== payload) {
        this.attempt = { payload, id: crypto.randomUUID() };
      }
      const response = await fetch('/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, solicitudId: this.attempt.id }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        if (response.status === 409) this.attempt = undefined;
        this.checkoutError.set(response.status === 400
          ? 'Revisa los datos y las cantidades de tu pedido.'
          : 'El registro del pedido no se pudo confirmar. Intenta de nuevo.');
        return;
      }
      const order: OrderConfirmation = await response.json();
      this.confirmation.set({ payload, order });
      if (whatsappTab && !whatsappTab.closed) {
        try {
          whatsappTab.location.replace(order.whatsappUrl);
          whatsappTab = null;
        } catch {
          // El pedido guardado conserva el enlace para abrir WhatsApp desde el carrito.
        }
      }
    } catch {
      this.checkoutError.set('El registro del pedido no se pudo confirmar. Intenta de nuevo.');
    } finally {
      whatsappTab?.close();
      this.submitting.set(false);
    }
  }

  private openCheckoutTab(): Window | null {
    let tab: Window | null = null;
    try {
      tab = window.open('about:blank', '_blank');
      if (tab) {
        tab.opener = null;
        tab.document.title = 'Puntadas de Diosa';
        tab.document.body.textContent = 'Registrando tu pedido…';
      }
      return tab;
    } catch {
      tab?.close();
      return null;
    }
  }
}
