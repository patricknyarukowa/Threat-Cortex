import { Component, OnDestroy, OnInit, computed, effect, inject, signal } from '@angular/core';
import { DataService } from './data.service';
import { GraphStore } from './graph-store.service';
import { Graph } from './graph/graph';
import { TermPanel } from './term-panel/term-panel';
import { Search } from './search/search';
import { Legend } from './legend/legend';
import { ListView } from './list-view/list-view';
import { Paths } from './paths/paths';

function detectWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [Graph, TermPanel, Search, Legend, ListView, Paths],
})
export class App implements OnInit, OnDestroy {
  protected readonly data = inject(DataService);
  protected readonly store = inject(GraphStore);
  protected readonly webgl = signal(true);

  protected readonly termCount = computed(() => this.data.graph()?.nodes.length ?? 0);
  protected readonly sectionCount = computed(() => this.data.graph()?.sections.length ?? 0);

  // Captured before the hash-writing effect runs, so a deep link survives load.
  private readonly initialHash = typeof window !== 'undefined' ? window.location.hash : '';

  constructor() {
    effect(() => {
      const id = this.store.selectedId();
      const target = id ? `#/term/${encodeURIComponent(id)}` : '#/';
      if (window.location.hash !== target) {
        history.replaceState(null, '', target);
      }
    });
  }

  ngOnInit(): void {
    this.webgl.set(detectWebGL());
    document.addEventListener('keydown', this.onKeydown, true);
    void this.data.load().then(() => this.applyInitialHash());
  }

  ngOnDestroy(): void {
    document.removeEventListener('keydown', this.onKeydown, true);
  }

  private onKeydown = (e: KeyboardEvent): void => {
    // Escape returns to the full brain, unless the search/path overlay is open
    // (those close themselves). Capture phase runs this before their handlers.
    if (e.key === 'Escape' && !this.store.overlayOpen()) {
      this.store.select(null);
      this.store.requestOverview();
    }
  };

  private applyInitialHash(): void {
    const termMatch = /^#\/term\/([^/]+)$/.exec(this.initialHash);
    if (termMatch) {
      this.store.select(decodeURIComponent(termMatch[1]));
      return;
    }
    const pathMatch = /^#\/path\/([^/]+)$/.exec(this.initialHash);
    if (pathMatch) {
      const pid = decodeURIComponent(pathMatch[1]);
      this.store.activatePath(pid);
      const p = this.data.graph()?.paths.find((x) => x.id === pid);
      if (p?.steps[0]) this.store.select(p.steps[0]);
    }
  }
}
