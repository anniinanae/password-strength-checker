import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Password Strength Checker', () => {
  let app: App;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();

    app = TestBed.createComponent(App).componentInstance;
  });

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  it('should detect an empty password', () => {
    app.password = '';
    expect(app.score).toBe(0);
    expect(app.strength).toBe('Syötä salasana');
  });

  it('should detect a weak password', () => {
    app.password = 'abc';
    expect(app.strength).toBe('Heikko');
  });

  it('should detect a medium password', () => {
    app.password = 'Testi123';
    expect(app.strength).toBe('Kohtalainen');
  });

  it('should detect a strong password by rules', () => {
    app.password = 'TestiSalasana123!';
    expect(app.score).toBe(5);
    expect(app.strength).toBe('Vahva sääntöjen perusteella');
  });
});