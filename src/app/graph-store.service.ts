import { Injectable, effect, signal } from '@angular/core';

const LEARNED_KEY = 'ai-sb.learned';

/**
 * Shared UI state for the graph: selection, focus mode, legend visibility,
 * per-term "learned" progress, and the active learning path.
 */
@Injectable({ providedIn: 'root' })
export class GraphStore {
  readonly selectedId = signal<string | null>(null);
  readonly hiddenSections = signal<ReadonlySet<string>>(new Set());
  readonly learnedIds = signal<ReadonlySet<string>>(new Set());
  readonly activePathId = signal<string | null>(null);
  readonly pathStepIndex = signal(0);
  readonly overlayOpen = signal(false);
  readonly overviewTick = signal(0);

  constructor() {
    // Restore learned progress from browser storage (best-effort).
    try {
      const raw = localStorage.getItem(LEARNED_KEY);
      if (raw) this.learnedIds.set(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* storage unavailable or unreadable */
    }
    effect(() => {
      const learned = this.learnedIds();
      try {
        localStorage.setItem(LEARNED_KEY, JSON.stringify([...learned]));
      } catch {
        /* storage unavailable */
      }
    });
  }

  select(id: string | null): void {
    this.selectedId.set(id);
  }

  requestOverview(): void {
    this.overviewTick.update((n) => n + 1);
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

  activatePath(id: string | null): void {
    this.activePathId.set(id);
    this.pathStepIndex.set(0);
  }

  setPathStep(i: number): void {
    this.pathStepIndex.set(i);
  }

  setOverlayOpen(open: boolean): void {
    this.overlayOpen.set(open);
  }
}
