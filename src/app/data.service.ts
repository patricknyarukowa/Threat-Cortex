import { Injectable, signal } from '@angular/core';
import type { Graph } from './models';

@Injectable({ providedIn: 'root' })
export class DataService {
  readonly graph = signal<Graph | null>(null);
  readonly loaded = signal(false);
  readonly error = signal<string | null>(null);

  async load(): Promise<void> {
    try {
      const res = await fetch('data/graph.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.graph.set((await res.json()) as Graph);
      this.loaded.set(true);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : String(e));
    }
  }

  /** Node by slug id. */
  nodeById(id: string) {
    return this.graph()?.nodes.find((n) => n.id === id) ?? null;
  }

  /** Section definition by id. */
  sectionById(id: string) {
    return this.graph()?.sections.find((s) => s.id === id) ?? null;
  }

  /** Nodes in curriculum reading order (the order they appear in graph.json). */
  orderedNodes() {
    return this.graph()?.nodes ?? [];
  }
}
