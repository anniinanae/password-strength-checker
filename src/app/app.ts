import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  password = '';
  showPassword = false;

  get checks() {
    return [
      { label: 'Vähintään 12 merkkiä', valid: this.password.length >= 12 },
      { label: 'Iso kirjain', valid: /[A-Z]/.test(this.password) },
      { label: 'Pieni kirjain', valid: /[a-z]/.test(this.password) },
      { label: 'Numero', valid: /[0-9]/.test(this.password) },
      { label: 'Erikoismerkki', valid: /[^a-zA-Z0-9\s]/.test(this.password) }
    ];
  }

  get score(): number {
    return this.checks.filter(check => check.valid).length;
  }

  get strength(): string {
    if (!this.password) return 'Syötä salasana';
    if (this.score <= 2) return 'Heikko';
    if (this.score <= 4) return 'Kohtalainen';
    return 'Vahva sääntöjen perusteella';
  }
}