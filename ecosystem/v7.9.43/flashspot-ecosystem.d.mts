export interface EcosystemController {
  setProgress(progress: number, opacity?: number): void;
  destroy(): void;
}
export function mountFlashspotEcosystem(host: HTMLElement, kind: "icons" | "wave"): EcosystemController;
