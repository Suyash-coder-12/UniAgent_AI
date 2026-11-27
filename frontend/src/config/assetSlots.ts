import * as THREE from "three";

export type AssetSlotId =
  | "hero-brand-pattern"
  | "hero-orbit-glow"
  | "hero-orange-disc"
  | "ambient-silk-field"
  | "service-01-image"
  | "service-02-image"
  | "service-03-image"
  | "service-04-image"
  | "service-05-image"
  | "service-06-image"
  | "project-01-cover"
  | "project-02-cover"
  | "project-03-cover"
  | "project-04-cover"
  | "project-05-cover"
  | "partner-01-logo"
  | "partner-02-logo"
  | "partner-03-logo"
  | "partner-04-logo"
  | "partner-05-logo"
  | "partner-06-logo"
  | "partner-07-logo";

export interface AssetSlotDefinition {
  id: AssetSlotId;
  label: string;
  renderMode:
    | "webgl-sphere"
    | "webgl-orbit"
    | "webgl-disc"
    | "webgl-silk"
    | "studio-visual"
    | "glb-optional";
  glbUrl?: string;
  targetMaxExtent: number;
  rotationOffset: [number, number, number];
  notes: string;
}

/**
 * Stable replaceable 3D and media slots for UniAgent AI.
 * Custom .glb models or licensed artwork can replace matching instances without breaking framing.
 */
export const ASSET_SLOTS: Record<AssetSlotId, AssetSlotDefinition> = {
  "hero-brand-pattern": {
    id: "hero-brand-pattern",
    label: "Hero Embossed Pattern Sphere",
    renderMode: "webgl-sphere",
    targetMaxExtent: 4.8,
    rotationOffset: [0, 0, 0],
    notes: "Obsidian matte sphere with procedural charcoal embossed motif pattern & rim lighting",
  },
  "hero-orbit-glow": {
    id: "hero-orbit-glow",
    label: "Hero Orbital Rings",
    renderMode: "webgl-orbit",
    targetMaxExtent: 6.4,
    rotationOffset: [0, 0, 0],
    notes: "Slender elliptical orbital lines sweeping around hero sphere",
  },
  "hero-orange-disc": {
    id: "hero-orange-disc",
    label: "Hero Luminous Orange Disc",
    renderMode: "webgl-disc",
    targetMaxExtent: 3.6,
    rotationOffset: [0, 0, 0],
    notes: "Warm luminous orange solar disc offset right behind sphere",
  },
  "ambient-silk-field": {
    id: "ambient-silk-field",
    label: "Ambient Purple & Orange Silk Field",
    renderMode: "webgl-silk",
    targetMaxExtent: 12.0,
    rotationOffset: [0, 0, 0],
    notes: "Continuous WebGL liquid fold atmosphere across dark canvas",
  },
  "service-01-image": {
    id: "service-01-image",
    label: "Data Agent Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "CSV, Excel & Pandas analytics surface preview",
  },
  "service-02-image": {
    id: "service-02-image",
    label: "Coding Agent Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "Python, React & TypeScript synthesis lattice",
  },
  "service-03-image": {
    id: "service-03-image",
    label: "PDF Agent Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "Structured PDF reader and citation extraction plane",
  },
  "service-04-image": {
    id: "service-04-image",
    label: "Research Agent Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "Retrieval & synthesis beacon network",
  },
  "service-05-image": {
    id: "service-05-image",
    label: "Writing & Study Agents Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "Editorial drafting and study flashcard deck surface",
  },
  "service-06-image": {
    id: "service-06-image",
    label: "Career Agent Studio Visual",
    renderMode: "glb-optional",
    targetMaxExtent: 2.4,
    rotationOffset: [0, 0, 0],
    notes: "Resume refinement, ATS alignment, and interview prep module",
  },
  "project-01-cover": {
    id: "project-01-cover",
    label: "Command Center & Dynamic Artifact Canvas",
    renderMode: "studio-visual",
    targetMaxExtent: 3.0,
    rotationOffset: [0, 0, 0],
    notes: "Featured left mosaic showcase panel",
  },
  "project-02-cover": {
    id: "project-02-cover",
    label: "FastAPI Intent Route Engine",
    renderMode: "studio-visual",
    targetMaxExtent: 2.0,
    rotationOffset: [0, 0, 0],
    notes: "POST /api/route Pydantic engine card",
  },
  "project-03-cover": {
    id: "project-03-cover",
    label: "Seven-Agent Classification Matrix",
    renderMode: "studio-visual",
    targetMaxExtent: 2.0,
    rotationOffset: [0, 0, 0],
    notes: "Deterministic keyword & confidence score matrix",
  },
  "project-04-cover": {
    id: "project-04-cover",
    label: "Multi-Modal Canvas Tabs",
    renderMode: "studio-visual",
    targetMaxExtent: 2.0,
    rotationOffset: [0, 0, 0],
    notes: "Code, Data, and PDF live viewports",
  },
  "project-05-cover": {
    id: "project-05-cover",
    label: "Research Fallback & Career Suite",
    renderMode: "studio-visual",
    targetMaxExtent: 2.0,
    rotationOffset: [0, 0, 0],
    notes: "Automatic 0.60 Research fallback and career coaching suite",
  },
  "partner-01-logo": { id: "partner-01-logo", label: "Data Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 01" },
  "partner-02-logo": { id: "partner-02-logo", label: "Coding Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 02" },
  "partner-03-logo": { id: "partner-03-logo", label: "PDF Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 03" },
  "partner-04-logo": { id: "partner-04-logo", label: "Study Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 04" },
  "partner-05-logo": { id: "partner-05-logo", label: "Research Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 05" },
  "partner-06-logo": { id: "partner-06-logo", label: "Writing Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 06" },
  "partner-07-logo": { id: "partner-07-logo", label: "Career Agent Badge", renderMode: "studio-visual", targetMaxExtent: 1, rotationOffset: [0, 0, 0], notes: "Agent directory tile 07" },
};

export function normalizeSlotObject(
  root: THREE.Object3D,
  slot: AssetSlotDefinition
): THREE.Group {
  const container = new THREE.Group();
  container.name = `slot:${slot.id}`;
  const box = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
  const scale = slot.targetMaxExtent / maxDim;

  root.position.sub(center).multiplyScalar(scale);
  root.scale.multiplyScalar(scale);
  root.rotation.set(...slot.rotationOffset);
  container.add(root);
  return container;
}

export async function tryHydrateSlotGLB(
  anchor: THREE.Group,
  slot: AssetSlotDefinition
): Promise<boolean> {
  if (!slot.glbUrl) return false;
  try {
    const { GLTFLoader } = await import(
      "three/examples/jsm/loaders/GLTFLoader.js"
    );
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(slot.glbUrl);
    const normalized = normalizeSlotObject(gltf.scene, slot);
    while (anchor.children.length > 0) anchor.remove(anchor.children[0]);
    anchor.add(normalized);
    return true;
  } catch {
    return false;
  }
}
