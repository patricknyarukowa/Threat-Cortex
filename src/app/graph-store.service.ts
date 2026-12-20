import { Injectable, signal } from '@angular/core';

/**
 * Shared UI state for the graph: selection, focus mode, legend visibility and
 * per-term "learned" progress. Components read/write these signals instead of
 * talking to each other directly.
 */
@Injectable({ providedIn: 'root' })
export class GraphStore {
  readonly selectedId = signal<string | null>(null);
  readonly focusMode = signal(false);
  readonly hiddenSections = signal<ReadonlySet<string>>(new Set());
  readonly learnedIds = signal<ReadonlySet<string>>(new Set());

  select(id: string | null): void {
    this.selectedId.set(id);
  }

  toggleFocus(): void {
    this.focusMode.update((v) => !v);
  }

  isSectionHidden(id: string): boolean {
    return this.hiddenSections().has(id);
  }

  toggleSection(id: string): void {
    this.hiddenSections.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  isLearned(id: string): boolean {
    return this.learnedIds().has(id);
  }

  toggleLearned(id: string): void {
    this.learnedIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
}
