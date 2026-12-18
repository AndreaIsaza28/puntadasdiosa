import { Routes } from '@angular/router';
import { catalogSections } from './catalog';
import { CatalogPage } from './catalog-page';
import { Home } from './home';
import { Ordering } from './ordering';
import { StoreInformation } from './store-information';
import { aboutPages, policyPages } from './site-content';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', title: 'Puntadas de Diosa · Navidad hecha a mano' },
  { path: 'catalogo', component: CatalogPage, title: 'Catálogo navideño · Puntadas de Diosa' },
  ...catalogSections.map(section => ({
    path: 'catalogo/' + section.id,
    component: CatalogPage,
    title: section.name + ' · Puntadas de Diosa',
    data: { category: section.id },
  })),
  { path: 'catalogo/:categoria', redirectTo: 'catalogo' },
  { path: 'como-pedir', component: Ordering, title: 'Cómo pedir · Puntadas de Diosa' },
  ...[...policyPages, ...aboutPages].map(page => ({
    path: page.slug,
    component: StoreInformation,
    title: page.title + ' · Puntadas de Diosa',
    data: { page },
  })),
  { path: '**', redirectTo: '' },
];
