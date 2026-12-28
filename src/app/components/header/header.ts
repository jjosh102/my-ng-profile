import { afterNextRender, Component, DestroyRef, DOCUMENT, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class Header {
  private readonly themeService = inject(ThemeService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly isDarkTheme = this.themeService.isDarkTheme;
  readonly menuOpen = signal(false);
  readonly activeSection = signal('');

  constructor() {
    const view = this.document.defaultView;
    if (!view) return;
    // Router fragment scrolling uses scrollTo, so CSS scroll-padding alone is insufficient.
    inject(ViewportScroller).setOffset(() => [
      0, (this.document.querySelector('app-header')?.getBoundingClientRect().height ?? 0) + 16,
    ]);

    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = this.document.querySelectorAll<HTMLElement>('main section[id]');
      const headerHeight = this.document.querySelector('app-header')?.getBoundingClientRect().height ?? 0;
      const activationLine = headerHeight + 32;
      let active = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        active = section.id;
      }
      // Two targets can land at the same scroll position on a tall screen.
      if (sections.length && view.scrollY > 0 && view.scrollY + view.innerHeight >= this.document.documentElement.scrollHeight - 2) {
        const target = this.document.getElementById(view.location.hash.slice(1));
        active = target?.matches('main section[id]') && target.getBoundingClientRect().top >= headerHeight
          ? target.id
          : sections[sections.length - 1].id;
      }
      this.activeSection.set(active);
    };
    const schedule = () => { if (!frame) frame = view.requestAnimationFrame(update); };
    const controller = new AbortController();
    const dismiss = (event: Event) => {
      if (this.menuOpen() && event.target instanceof Element && !event.target.closest('#primary-navigation, .mobile-menu-toggle')) {
        this.menuOpen.set(false);
      }
    };
    view.addEventListener('click', dismiss, { signal: controller.signal });
    view.addEventListener('focusin', dismiss, { signal: controller.signal });
    view.matchMedia('(max-width: 700px)').addEventListener('change', () => this.menuOpen.set(false), { signal: controller.signal });
    view.addEventListener('scroll', schedule, { passive: true, signal: controller.signal });
    view.addEventListener('resize', schedule, { signal: controller.signal });
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd) schedule();
    });
    afterNextRender(schedule);
    this.destroyRef.onDestroy(() => {
      controller.abort();
      view.cancelAnimationFrame(frame);
    });
  }

  closeMenu(toggle: HTMLButtonElement): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    toggle.focus();
  }

  onThemeToggle(): void {
    this.themeService.toggleTheme();
  }
}
