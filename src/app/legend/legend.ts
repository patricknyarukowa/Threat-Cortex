import { Component, computed, inject } from '@angular/core';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { Section } from '../models';

@Component({
  selector: 'app-legend',
  templateUrl: './legend.html',
  styleUrl: './legend.scss',
})
export class Legend {
  private data = inject(DataService);
  private store = inject(GraphStore);

  readonly sections = computed<Section[]>(() => this.data.graph()?.sections ?? []);

  count(sectionId: string): number {
    const g = this.data.graph();
    if (!g) return 0;
    return g.nodes.filter((n) => n.section === sectionId).length;
  }

  isHidden(id: string): boolean {
    return this.store.isSectionHidden(id);
  }

  toggle(id: string): void {
    this.store.toggleSection(id);
  }
}
