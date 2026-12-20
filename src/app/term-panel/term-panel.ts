import { Component, computed, effect, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { GraphNode, Section } from '../models';

type Tab = 'definition' | 'connections' | 'tools' | 'references' | 'notes';

interface NeighbourGroup {
  section: Section;
  items: GraphNode[];
}

@Component({
  selector: 'app-term-panel',
  templateUrl: './term-panel.html',
  styleUrl: './term-panel.scss',
})
export class TermPanel {
  private data = inject(DataService);
  private store = inject(GraphStore);
  private sanitizer = inject(DomSanitizer);

  readonly node = computed<GraphNode | null>(() => {
    const id = this.store.selectedId();
    return id ? this.data.nodeById(id) : null;
  });

  readonly section = computed<Section | null>(() => {
    const n = this.node();
    return n ? this.data.sectionById(n.section) : null;
  });

  readonly tab = signal<Tab>('definition');

  readonly neighbors = computed<NeighbourGroup[]>(() => {
    const n = this.node();
    const g = this.data.graph();
    if (!n || !g) return [];
    const ids = new Set<string>();
    for (const l of g.links) {
      if (l.source === n.id) ids.add(l.target);
      else if (l.target === n.id) ids.add(l.source);
    }
    const bySection = new Map<string, GraphNode[]>();
    for (const x of g.nodes) {
      if (!ids.has(x.id)) continue;
      const arr = bySection.get(x.section);
      if (arr) arr.push(x);
      else bySection.set(x.section, [x]);
    }
    return [...bySection.entries()].map(([sid, items]) => ({
      section: g.sections.find((s) => s.id === sid) ?? { id: sid, title: sid, order: 99, color: '#8a94a6' },
      items,
    }));
  });

  private readonly ordered = computed<GraphNode[]>(() => this.data.orderedNodes());
  private readonly index = computed<number>(() => {
    const n = this.node();
    if (!n) return -1;
    return this.ordered().findIndex((x) => x.id === n.id);
  });
  readonly prev = computed<GraphNode | null>(() => {
    const i = this.index();
    return i > 0 ? this.ordered()[i - 1] : null;
  });
  readonly next = computed<GraphNode | null>(() => {
    const i = this.index();
    const o = this.ordered();
    return i >= 0 && i < o.length - 1 ? o[i + 1] : null;
  });

  constructor() {
    effect(() => {
      this.store.selectedId();
      this.tab.set('definition');
    });
  }

  trust(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  close(): void {
    this.store.select(null);
  }

  isLearned(id: string): boolean {
    return this.store.isLearned(id);
  }

  toggleLearned(id: string): void {
    this.store.toggleLearned(id);
  }

  select(id: string): void {
    this.store.select(id);
  }

  goPrev(): void {
    const p = this.prev();
    if (p) this.select(p.id);
  }

  goNext(): void {
    const n = this.next();
    if (n) this.select(n.id);
  }

  /** Intercept clicks on rendered inline term links and select that node. */
  onBodyClick(event: MouseEvent): void {
    const el = (event.target as HTMLElement).closest<HTMLElement>('.term-link');
    if (el) {
      event.preventDefault();
      const slug = el.getAttribute('data-slug');
      if (slug) this.select(slug);
    }
  }
}
