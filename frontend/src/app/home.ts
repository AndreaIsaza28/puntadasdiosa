import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { priceLabel } from './cart';
import { categories, seasonalCombo, storeSettings } from './catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly categories = categories;
  readonly combo = seasonalCombo;
  readonly money = priceLabel;
  readonly sampleCatalog = storeSettings.sampleCatalog;
}
