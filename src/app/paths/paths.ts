import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { GraphNode, PathItem } from '../models';

@Component({
  selector: 'app-paths',
  templateUrl: './paths.html',
  styleUrl: './paths.scss',
})
export class Paths implements OnInit, OnDestroy {
  private data = inject(DataService);
  private store = inject(GraphStore);

  readonly menuOpen = signal(false);

  readonly paths = computed<PathItem[]>(() => this.data.graph()?.paths ?? []);

  readonly activePath = computed<PathItem | null>(() => {
    const id = this.store.activePathId();
    return this.paths().find((p) => p.id === id) ?? null;
  });

  readonly stepCount = computed(() => this.activePath()?.steps.length ?? 0);
  readonly stepIndex = computed(() => this.store.pathStepIndex());

  readonly currentStep = computed<GraphNode | null>(() => {
    const p = this.activePath();
    if (!p) return null;
    const slug = p.steps[this.store.pathStepIndex()];
    return slug ? this.data.nodeById(slug) : null;
  });

  openMenu(): void {
    this.menuOpen.set(true);
    this.store.setOverlayOpen(true);
  }

  ngOnInit(): void {
    document.addEventListener('keydown', this.onKeydown);
  }

  ngOnDestroy(): void {
    document.removeEventListener('keydown', this.onKeydown);
  }

  private onKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.menuOpen()) this.closeMenu();
  };

  closeMenu(): void {
    this.menuOpen.set(false);
    this.store.setOverlayOpen(false);
  }

  activate(id: string): void {
    const p = this.paths().find((x) => x.id === id);
    if (!p) return;
    this.store.activatePath(id);
    this.menuOpen.set(false);
    this.store.setOverlayOpen(false);
    const first = p.steps[0];
    if (first) this.store.select(first);
  }

  clear(): void {
    this.store.activatePath(null);
  }

  goto(i: number): void {
    const p = this.activePath();
    if (!p) return;
    const clamped = Math.max(0, Math.min(i, p.steps.length - 1));
    this.store.setPathStep(clamped);
    const slug = p.steps[clamped];
    if (slug) this.store.select(slug);
  }

  next(): void {
    this.goto(this.store.pathStepIndex() + 1);
  }

  prev(): void {
    this.goto(this.store.pathStepIndex() - 1);
  }
}
