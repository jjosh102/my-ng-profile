import { Component, DestroyRef, DOCUMENT, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-dashboard-section',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './dashboard-section.html',
})
export class DashboardSection {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly email = 'joshuajpiluden@gmail.com';
  readonly experience = [
    { company: 'IBM', role: 'Senior Application Developer', start: 2016 },
    { company: 'Accenture', role: 'Senior Software Engineer', start: 2012, end: 2016 },
    { company: 'Texas Instruments', role: 'Application Developer', start: 2011, end: 2012 },
  ];
  readonly apps = [
    {
      slug: 'bayadak',
      title: 'Bayadak',
      url: 'https://bayadak.jjosh.dev/',
      summary: 'Track bills and payments in an encrypted vault.',
    },
    {
      slug: 'buyaek',
      title: 'Buyaek',
      url: 'https://buyaek.jjosh.dev/',
      summary: 'Discover movies, TV shows, anime and games.',
    },
  ];
  readonly resources = [
    { title: 'Notes', url: 'https://jjosh.dev/notes/' },
    { title: 'Guides', url: 'https://jjosh.dev/guides/' },
    { title: 'Documentation', url: 'https://docs.jjosh.dev/' },
  ];
  readonly copyStatus = signal('');
  readonly previewOpened = signal(false);
  readonly previewZoomed = signal(false);

  printProfile(): void {
    this.document.defaultView?.print();
  }

  openPreview(dialog: HTMLDialogElement, viewport: HTMLElement): void {
    this.previewOpened.set(true);
    this.previewZoomed.set(false);
    dialog.showModal();
    viewport.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }

  togglePreviewZoom(viewport: HTMLElement): void {
    this.previewZoomed.update((zoomed) => !zoomed);
    viewport.scrollTo({ left: 0, top: 0, behavior: 'instant' });
  }

  closePreviewOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    }
  }

  async copyEmail(): Promise<void> {
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (!clipboard) throw new Error('Clipboard unavailable');
      await clipboard.writeText(this.email);
      if (!this.destroyRef.destroyed) this.copyStatus.set('Email copied.');
    } catch {
      if (!this.destroyRef.destroyed) this.copyStatus.set('Copy unavailable. Select the email address above.');
    }
  }
}
