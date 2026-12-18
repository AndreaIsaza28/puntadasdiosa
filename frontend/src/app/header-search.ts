import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { searchProducts } from './catalog-search';
import { priceLabel } from './cart';

@Component({
  selector: 'app-header-search',
  imports: [FormsModule, RouterLink],
  templateUrl: './header-search.html',
})
export class HeaderSearch {
  private readonly router = inject(Router);
  readonly query = signal('');
  readonly expanded = signal(false);
  readonly suggestions = computed(() => searchProducts(this.query()).slice(0, 5));
  readonly showSuggestions = computed(() => this.expanded() && !!this.query().trim());
  readonly money = priceLabel;

  constructor() {
    this.syncQuery();
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed(),
    ).subscribe(() => this.syncQuery());
  }

  updateQuery(value: string) {
    this.query.set(value);
    this.expanded.set(true);
  }

  submit() {
    const search = this.query().trim();
    this.expanded.set(false);
    void this.router.navigate(['/catalogo'], { queryParams: { buscar: search || null } });
  }

  clear(input: HTMLInputElement) {
    this.query.set('');
    input.focus();
    void this.router.navigate([], { queryParams: { buscar: null }, queryParamsHandling: 'merge' });
  }

  closeOnFocusOut(event: FocusEvent, search: HTMLElement) {
    if (!(event.relatedTarget instanceof Node) || !search.contains(event.relatedTarget)) {
      this.expanded.set(false);
    }
  }

  private syncQuery() {
    this.query.set(this.router.parseUrl(this.router.url).queryParamMap.get('buscar') ?? '');
    this.expanded.set(false);
  }
}
