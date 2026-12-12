import { useEffect, useRef } from "react";
import { mountFlashspotEcosystem } from "./flashspot-ecosystem.mjs";
import type { EcosystemController } from "./flashspot-ecosystem.mjs";

type Source = number | { get(): number; on(event: "change", listener: (value: number) => void): () => void };
type Props = { progress: Source; opacity?: Source; className?: string };
function EcosystemSlot({ kind, progress, opacity = 1, className }: Props & { kind: "icons" | "wave" }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<EcosystemController | null>(null);
  useEffect(() => {
    if (!host.current) return;
    const instance = mountFlashspotEcosystem(host.current, kind);
    controller.current = instance;
    return () => { instance.destroy(); controller.current = null; };
  }, [kind]);
  useEffect(() => {
    const read = (source: Source) => typeof source === "number" ? source : source.get();
    const update = () => controller.current?.setProgress(read(progress), read(opacity));
    update();
    const offP = typeof progress === "number" ? undefined : progress.on("change", update);
    const offO = typeof opacity === "number" ? undefined : opacity.on("change", update);
    return () => { offP?.(); offO?.(); };
  }, [kind, progress, opacity]);
  return <div ref={host} className={className} data-fs-ecosystem-slot={kind} />;
}
export function FlashspotEcosystemIcons(props: Props) { return <EcosystemSlot {...props} kind="icons" />; }
export function FlashspotEcosystemWave(props: Props) { return <EcosystemSlot {...props} kind="wave" />; }
