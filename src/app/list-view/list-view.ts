import { Component, computed, inject } from '@angular/core';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { GraphNode, Section } from '../models';

interface SectionGroup {
  section: Section;
  nodes: GraphNode[];
}

@Component({
  selector: 'app-list-view',
  templateUrl: './list-view.html',
  styleUrl: './list-view.scss',
})
export class ListView {
  private data = inject(DataService);
  private store = inject(GraphStore);

  readonly groups = computed<SectionGroup[]>(() => {
    const g = this.data.graph();
    if (!g) return [];
    return g.sections.map((s) => ({ section: s, nodes: g.nodes.filter((n) => n.section === s.id) }));
  });

  select(id: string): void {
    this.store.select(id);
  }
}
