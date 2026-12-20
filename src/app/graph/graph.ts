import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import ForceGraph3D, { ForceGraph3DInstance } from '3d-force-graph';
import * as THREE from 'three';
import { DataService } from '../data.service';
import { GraphStore } from '../graph-store.service';
import type { Graph as GraphData, GraphNode } from '../models';

const WHITE = new THREE.Color(0xffffff);

interface NodeVisual {
  group: THREE.Group;
  sphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  glow: THREE.Sprite;
  baseColor: THREE.Color;
  baseGlow: number;
  phase: number;
  dim: number; // 0..1 selection dimming factor
  glowOpacity: number;
}

type ForceNode = GraphNode & { x?: number; y?: number; z?: number };

function makeGlowTexture(): THREE.Texture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

@Component({
  selector: 'app-graph',
  templateUrl: './graph.html',
  styleUrl: './graph.scss',
})
export class Graph implements AfterViewInit, OnDestroy {
  @ViewChild('container') private container!: ElementRef<HTMLDivElement>;

  private data = inject(DataService);
  private store = inject(GraphStore);

  private graph?: ForceGraph3DInstance;
  private visuals = new Map<string, NodeVisual>();
  private adjacency = new Map<string, Set<string>>();
  private currentNodes: ForceNode[] = [];
  private glowTexture?: THREE.Texture;
  private reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    effect(() => {
      const g = this.data.graph();
      if (g && this.graph) this.setData(g);
    });
    effect(() => {
      this.flyTo(this.store.selectedId());
      this.applyHighlight();
    });
    effect(() => {
      this.store.focusMode();
      this.applyHighlight();
      this.applyVisibility();
    });
    effect(() => {
      this.store.hiddenSections();
      this.applyVisibility();
    });
  }

  ngAfterViewInit(): void {
    this.initGraph();
    const g = this.data.graph();
    if (g) this.setData(g);
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.onResize);
    this.graph?._destructor();
  }

  // ------------------------------------------------------------------
  // Setup
  // ------------------------------------------------------------------
  private initGraph(): void {
    const el = this.container.nativeElement;
    this.glowTexture = makeGlowTexture();

    const graph = new ForceGraph3D(el, {
      controlType: 'orbit',
      rendererConfig: { antialias: true, alpha: true },
    })
      .width(el.clientWidth || window.innerWidth)
      .height(el.clientHeight || window.innerHeight)
      .backgroundColor('#000000')
      .showNavInfo(false)
      .showPointerCursor(true)
      .nodeThreeObject((node: unknown) => this.buildNode(node as ForceNode))
      .nodeLabel((node: unknown) => (node as ForceNode).name)
      .onNodeClick((node: unknown) => this.store.select((node as ForceNode)?.id ?? null))
      .onBackgroundClick(() => this.store.select(null))
      .linkCurvature(0.28)
      .linkOpacity(0.6)
      .linkWidth((l: unknown) => this.linkWidth(l))
      .linkColor((l: unknown) => this.linkColor(l))
      .linkDirectionalParticles((l: unknown) => this.particles(l))
      .linkDirectionalParticleWidth(2.1)
      .linkDirectionalParticleSpeed(0.004)
      .linkDirectionalParticleColor((l: unknown) => this.particleColor(l))
      .onEngineTick(() => this.tick());

    this.graph = graph;

    const controls = graph.controls() as {
      autoRotate?: boolean;
      autoRotateSpeed?: number;
      enableDamping?: boolean;
      dampingFactor?: number;
    };
    if (controls) {
      controls.autoRotate = !this.reducedMotion;
      controls.autoRotateSpeed = 0.5;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
    }

    window.addEventListener('resize', this.onResize);
  }

  private setData(g: GraphData): void {
    if (!this.graph) return;
    this.currentNodes = g.nodes as ForceNode[];

    // Adjacency for neighbour lookups.
    this.adjacency = new Map();
    for (const l of g.links) {
      addEdge(this.adjacency, l.source, l.target);
      addEdge(this.adjacency, l.target, l.source);
    }

    // Resolve string link endpoints to node objects (3d-force-graph mutates
    // node objects with x/y/z as it lays them out).
    const nodeById = new Map(g.nodes.map((n) => [n.id, n]));
    const links = g.links.map((l) => ({
      source: nodeById.get(l.source) ?? l.source,
      target: nodeById.get(l.target) ?? l.target,
    }));

    this.visuals.clear();
    this.graph.graphData({ nodes: g.nodes, links });

    // Tune the force layout for a "brain-lobe" cluster feel.
    (this.graph.d3Force('charge') as any)?.strength?.(-260);
    (this.graph.d3Force('link') as any)?.distance?.(95);
    (this.graph.d3Force('center') as any)?.strength?.(0.08);

    setTimeout(() => this.graph?.zoomToFit(this.reducedMotion ? 0 : 650, 70), 220);
  }

  // ------------------------------------------------------------------
  // Node rendering (sphere + additive glow sprite)
  // ------------------------------------------------------------------
  private buildNode(node: ForceNode): THREE.Group {
    const baseColor = new THREE.Color(this.sectionColor(node.section));
    const radius = this.nodeRadius(node.degree);
    const group = new THREE.Group();

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 24, 24),
      new THREE.MeshBasicMaterial({ color: baseColor.clone() }),
    );

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: baseColor.clone(),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.scale.set(radius * 6, radius * 6, 1);

    group.add(sphere);
    group.add(glow);

    this.visuals.set(node.id, {
      group,
      sphere,
      glow,
      baseColor: baseColor.clone(),
      baseGlow: 0.5 + Math.min(node.degree, 8) * 0.06,
      phase: Math.random() * Math.PI * 2,
      dim: 1,
      glowOpacity: 0,
    });
    return group;
  }

  private sectionColor(id: string): string {
    return this.data.sectionById(id)?.color ?? '#8a94a6';
  }

  private nodeRadius(degree: number): number {
    return 3.4 + Math.min(degree, 12) * 0.9;
  }

  private nodeById(id: string): ForceNode | undefined {
    return this.currentNodes.find((n) => n.id === id);
  }

  // ------------------------------------------------------------------
  // Link accessors (per-link colour/width/particles; opacity is global)
  // ------------------------------------------------------------------
  private linkState(l: unknown): 'hidden' | 'dim' | 'active' | 'normal' {
    const link = l as { source: ForceNode; target: ForceNode };
    const sel = this.store.selectedId();
    if (this.store.isSectionHidden(link.source.section) || this.store.isSectionHidden(link.target.section)) {
      return 'hidden';
    }
    if (!sel) return 'normal';
    const touches = link.source.id === sel || link.target.id === sel;
    if (this.store.focusMode()) return touches ? 'active' : 'hidden';
    return touches ? 'active' : 'dim';
  }

  private linkWidth(l: unknown): number {
    switch (this.linkState(l)) {
      case 'hidden':
        return 0;
      case 'active':
        return 2.4;
      case 'dim':
        return 0.4;
      default:
        return 1.2;
    }
  }

  private linkColor(l: unknown): string {
    switch (this.linkState(l)) {
      case 'active':
        return '#bcd7ff';
      case 'dim':
        return '#10141f';
      default:
        return '#39455f';
    }
  }

  private particles(l: unknown): number {
    switch (this.linkState(l)) {
      case 'active':
        return 2;
      case 'normal':
        return 1;
      default:
        return 0;
    }
  }

  private particleColor(l: unknown): string {
    return this.linkState(l) === 'active' ? '#eaf4ff' : '#7fb3ff';
  }

  private refreshLinks(): void {
    const g = this.graph;
    if (!g) return;
    g.linkColor(g.linkColor());
    g.linkWidth(g.linkWidth());
    g.linkDirectionalParticles(g.linkDirectionalParticles());
    g.linkDirectionalParticleColor(g.linkDirectionalParticleColor());
  }

  // ------------------------------------------------------------------
  // Selection / visibility / animation
  // ------------------------------------------------------------------
  private applyHighlight(): void {
    if (!this.graph) return;
    const sel = this.store.selectedId();
    const neighbors = sel ? (this.adjacency.get(sel) ?? new Set()) : new Set();

    for (const [id, v] of this.visuals) {
      if (!sel) {
        v.dim = 1;
        v.sphere.material.color.copy(v.baseColor);
      } else if (id === sel) {
        v.dim = 1;
        v.sphere.material.color.copy(v.baseColor).lerp(WHITE, 0.5);
      } else if (neighbors.has(id)) {
        v.dim = 0.9;
        v.sphere.material.color.copy(v.baseColor);
      } else {
        v.dim = 0;
        v.sphere.material.color.copy(v.baseColor).multiplyScalar(0.18);
      }
    }
    this.refreshLinks();
  }

  private applyVisibility(): void {
    if (!this.graph) return;
    const sel = this.store.selectedId();
    const focus = this.store.focusMode();
    const neighbors = sel ? (this.adjacency.get(sel) ?? new Set()) : new Set();

    for (const [id, v] of this.visuals) {
      const node = this.nodeById(id);
      if (!node) {
        v.group.visible = true;
        continue;
      }
      let visible = !this.store.isSectionHidden(node.section);
      if (visible && focus && sel) {
        visible = id === sel || neighbors.has(id);
      }
      v.group.visible = visible;
    }
    this.refreshLinks();
  }

  private flyTo(id: string | null): void {
    if (!this.graph) return;
    const controls = this.graph.controls() as { autoRotate?: boolean; autoRotateSpeed?: number };
    if (!id) {
      if (controls) {
        controls.autoRotate = !this.reducedMotion;
        controls.autoRotateSpeed = 0.5;
      }
      return;
    }
    const node = this.nodeById(id);
    if (!node) return;
    if (controls) controls.autoRotate = false;
    const dist = 70;
    this.graph.cameraPosition(
      { x: (node.x ?? 0) + dist * 0.5, y: (node.y ?? 0) + dist * 0.35, z: (node.z ?? 0) + dist },
      { x: node.x ?? 0, y: node.y ?? 0, z: node.z ?? 0 },
      this.reducedMotion ? 0 : 900,
    );
  }

  private tick(): void {
    if (this.reducedMotion) return;
    const t = performance.now() * 0.001;
    for (const v of this.visuals.values()) {
      const breath = 0.75 + 0.25 * Math.sin(t * 1.6 + v.phase);
      const target = v.dim * v.baseGlow * breath;
      v.glowOpacity += (target - v.glowOpacity) * 0.12;
      v.glow.material.opacity = v.glowOpacity;
    }
  }

  private onResize = (): void => {
    const el = this.container.nativeElement;
    this.graph?.width(el.clientWidth || window.innerWidth).height(el.clientHeight || window.innerHeight);
  };
}

function addEdge(map: Map<string, Set<string>>, a: string, b: string): void {
  let set = map.get(a);
  if (!set) {
    set = new Set();
    map.set(a, set);
  }
  set.add(b);
}
