import { TestBed } from '@angular/core/testing';
import { DashboardSection } from './dashboard-section';

describe('DashboardSection', () => {
  function render() {
    const fixture = TestBed.createComponent(DashboardSection);
    fixture.detectChanges();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  it('keeps the live apps separate from their project notes', () => {
    const { page } = render();
    const cards = page.querySelectorAll<HTMLElement>('article[data-project]');
    expect(Array.from(cards, card => card.dataset['project'])).toEqual(['bayadak', 'buyaek']);

    for (const card of cards) {
      const slug = card.dataset['project'];
      const links = card.querySelectorAll('a');
      expect(links.length).toBe(2);
      expect(links[0].href).toBe(`https://${slug}.jjosh.dev/`);
      expect(links[1].href).toBe(`https://jjosh.dev/work/${slug}/`);
      expect(links[1].getAttribute('aria-label')).toContain(card.querySelector('h3')!.innerText.trim());
    }
  });

  it('loads the full Bagiyo preview on demand and resets zoom on reopen', () => {
    const { fixture, page } = render();
    const trigger = page.querySelector<HTMLButtonElement>('.preview-trigger')!;
    const dialog = page.querySelector('dialog')!;
    const zoom = dialog.querySelector<HTMLButtonElement>('.preview-zoom')!;
    expect(dialog.querySelector('img')).toBeNull();

    trigger.click();
    fixture.detectChanges();
    expect(dialog.open).toBeTrue();
    expect(dialog.querySelector('img')?.getAttribute('src')).toBe('images/bagiyo-screenshot.webp');
    zoom.click();
    fixture.detectChanges();
    expect(dialog.dataset['zoomed']).toBe('true');

    dialog.close();
    trigger.click();
    fixture.detectChanges();
    expect(dialog.dataset['zoomed']).toBe('false');
    dialog.close();
  });
});
