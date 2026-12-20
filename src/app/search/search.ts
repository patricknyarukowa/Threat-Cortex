import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { GraphNode } from '../models';

interface Result {
  node: GraphNode;
  score: number;
}

@Component({
  selector: 'app-search',
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit, OnDestroy {
  private data = inject(DataService);
  private store = inject(GraphStore);

  @ViewChild('input') inputEl!: ElementRef<HTMLInputElement>;

  readonly open = signal(false);
  readonly query = signal('');
  readonly active = signal(0);

  readonly results = computed<Result[]>(() => {
    const q = this.query().trim();
    const g = this.data.graph();
    if (!q || !g) return [];
    return g.nodes
      .map((n) => ({ node: n, score: bestScore(q, n) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
  });

  ngOnInit(): void {
    document.addEventListener('keydown', this.onKeydown);
  }

  ngOnDestroy(): void {
    document.removeEventListener('keydown', this.onKeydown);
  }

  private onKeydown = (e: KeyboardEvent): void => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.toggle();
      return;
    }
    if (this.open()) {
      if (e.key === 'Escape') this.close();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.active.update((i) => Math.min(i + 1, this.results().length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.active.update((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        this.choose(this.active());
      }
      return;
    }
    if (e.key === '/' && !isTyping(e.target)) {
      e.preventDefault();
      this.openIt();
    }
  };

  toggle(): void {
    if (this.open()) this.close();
    else this.openIt();
  }

  openIt(): void {
    this.open.set(true);
    this.store.setOverlayOpen(true);
    this.query.set('');
    this.active.set(0);
    setTimeout(() => this.inputEl?.nativeElement.focus(), 0);
  }

  close(): void {
    this.open.set(false);
    this.store.setOverlayOpen(false);
    this.query.set('');
  }

  onInput(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    this.active.set(0);
  }

  choose(i: number): void {
    const r = this.results()[i];
    if (r) {
      this.store.select(r.node.id);
      this.close();
    }
  }

  sectionTitle(id: string): string {
    return this.data.sectionById(id)?.title ?? id;
  }
}

function isTyping(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
}

function bestScore(q: string, n: GraphNode): number {
  const ql = q.toLowerCase();
  let best = fuzzyScore(ql, n.name.toLowerCase());
  for (const a of n.aliases) best = Math.max(best, fuzzyScore(ql, a.toLowerCase()));
  best = Math.max(best, fuzzyScore(ql, n.description.toLowerCase()) * 0.5);
  return best;
}

function fuzzyScore(q: string, t: string): number {
  if (!q) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  const idx = t.indexOf(q);
  if (idx >= 0) return 60 - Math.min(idx, 40);
  let qi = 0;
  let score = 0;
  let last = -2;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) {
      score += i === last + 1 ? 12 : 6;
      last = i;
      qi++;
    }
  }
  return qi === q.length ? score : 0;
}
