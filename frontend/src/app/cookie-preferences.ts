import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

const cookieName = 'puntadas_cookie_preference';
const maxAge = 180 * 24 * 60 * 60;
type CookieChoice = 'accepted' | 'declined';

@Injectable({ providedIn: 'root' })
export class CookiePreferences {
  private readonly document = inject(DOCUMENT);
  private readonly decisionState = signal(this.readDecision());
  private readonly openState = signal(this.decisionState() === null);
  readonly decision = this.decisionState.asReadonly();
  readonly visible = this.openState.asReadonly();

  dismiss() {
    this.openState.set(false);
  }

  save(choice: CookieChoice) {
    const secure = this.document.location?.protocol === 'https:' ? '; Secure' : '';
    this.document.cookie = `${cookieName}=${choice}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
    this.decisionState.set(choice);
    this.dismiss();
  }

  private readDecision(): CookieChoice | null {
    const cookie = this.document.cookie.split(';')
      .map(entry => entry.trim())
      .find(entry => entry.startsWith(`${cookieName}=`));
    const value = cookie?.slice(cookieName.length + 1);
    return value === 'accepted' || value === 'declined' ? value : null;
  }
}
