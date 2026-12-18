import { computed, Injectable, signal } from '@angular/core';
import { Product, products } from './catalog';

const storageKey = 'puntadas-de-diosa.cart.v1';
export const maxQuantity = 99;

export const priceLabel = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
}).format;

@Injectable({ providedIn: 'root' })
export class Cart {
  private readonly quantities = signal(this.restore());
  readonly items = computed(() =>
    products.flatMap(product => {
      const quantity = this.quantities()[product.id] ?? 0;
      return quantity ? [{ product, quantity, subtotal: product.price * quantity }] : [];
    }),
  );
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly total = computed(() => this.items().reduce((sum, item) => sum + item.subtotal, 0));

  quantity(product: Product) {
    return this.quantities()[product.id] ?? 0;
  }

  setQuantity(product: Product, quantity: number) {
    const next = { ...this.quantities() };
    if (quantity <= 0) {
      delete next[product.id];
    } else {
      next[product.id] = Math.min(quantity, maxQuantity);
    }
    this.quantities.set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // El carrito de esta sesión sigue disponible si el navegador bloquea el almacenamiento.
    }
  }

  private restore(): Record<string, number> {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
      const quantities: Record<string, number> = {};
      for (const product of products) {
        const quantity = saved?.[product.id];
        if (Number.isSafeInteger(quantity) && quantity > 0) {
          quantities[product.id] = Math.min(quantity, maxQuantity);
        }
      }
      return quantities;
    } catch {
      return {};
    }
  }
}
