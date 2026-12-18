import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Cart, maxQuantity, priceLabel } from './cart';
import { catalogSections, CatalogSectionId, Product, products, storeSettings } from './catalog';

import { searchProducts } from './catalog-search';

@Component({
  selector: 'app-catalog-page',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './catalog-page.html',
})
export class CatalogPage {
  readonly category = input<CatalogSectionId>();
  readonly buscar = input<string>();
  readonly sections = catalogSections;
  readonly activeSection = computed(() => this.sections.find(item => item.id === this.category()));
  readonly searchTerm = computed(() => this.buscar()?.trim() ?? '');
  private readonly categoryProducts = computed(() => {
    const category = this.category();
    return category ? products.filter(product => product.category === category) : products;
  });
  readonly matchingProducts = computed(() => searchProducts(this.searchTerm(), this.categoryProducts()));
  readonly priceSteps = computed(() =>
    [...new Set([0, ...this.matchingProducts().map(product => product.price)])]
      .sort((first, second) => first - second),
  );
  readonly selectedPriceStep = linkedSignal({
    source: this.priceSteps,
    computation: steps => steps.length - 1,
  });
  readonly maxPrice = computed(() => this.priceSteps().at(-1) ?? 0);
  readonly priceLimit = computed(() => this.priceSteps()[this.selectedPriceStep()] ?? this.maxPrice());
  readonly visibleProducts = computed(() => {
    const priceLimit = this.priceLimit();
    return this.matchingProducts().filter(product => product.price <= priceLimit);
  });
  readonly cart = inject(Cart);
  readonly sampleCatalog = storeSettings.sampleCatalog;
  readonly money = priceLabel;
  readonly product = signal<Product | null>(null);
  readonly detailQuantity = signal(1);
  readonly selectedQuantities = signal<Record<string, number>>({});
  readonly notice = signal('');
  private noticeTimer?: ReturnType<typeof setTimeout>;

  quantity(product: Product) {
    return this.selectedQuantities()[product.id] ?? 1;
  }

  remaining(product: Product) {
    return maxQuantity - this.cart.quantity(product);
  }

  changeSelection(product: Product, change: number) {
    this.selectedQuantities.update(quantities => ({
      ...quantities,
      [product.id]: Math.max(1, Math.min(this.quantity(product) + change, this.remaining(product))),
    }));
  }

  add(product: Product, quantity: number) {
    const added = Math.min(quantity, this.remaining(product));
    if (added <= 0) return;
    this.cart.setQuantity(product, this.cart.quantity(product) + added);
    this.changeSelection(product, 0);
    this.notice.set(`${added} × ${product.name} en tu carrito.`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 4400);
  }

  openDetails(product: Product, dialog: HTMLDialogElement) {
    this.product.set(product);
    this.detailQuantity.set(1);
    dialog.showModal();
  }

  changeDetailQuantity(product: Product, change: number) {
    this.detailQuantity.update(quantity =>
      Math.max(1, Math.min(quantity + change, this.remaining(product))),
    );
  }

  closeOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement) {
    if (event.target === dialog) dialog.close();
  }
}
