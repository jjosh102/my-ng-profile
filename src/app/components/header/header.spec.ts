import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';

describe('Header navigation', () => {
  function render() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const header = fixture.nativeElement as HTMLElement;
    const toggle = header.querySelector<HTMLButtonElement>('.mobile-menu-toggle')!;
    const nav = header.querySelector('nav')!;
    toggle.click();
    fixture.detectChanges();
    return { fixture, toggle, nav };
  }

  it('dismisses the menu with Escape and restores focus to its button', () => {
    const { fixture, toggle, nav } = render();
    expect(toggle.getAttribute('aria-controls')).toBe(nav.id);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('is-open')).toBeTrue();
    const focus = spyOn(toggle, 'focus');

    nav.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('is-open')).toBeFalse();
    expect(focus).toHaveBeenCalled();
  });

  it('closes after following a section link or clicking outside', () => {
    const { fixture, toggle, nav } = render();
    nav.querySelector('a')!.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    document.body.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});
