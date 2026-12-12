import { useEffect, useRef } from "react";
import { mountFlashspotCinematic } from "./flashspot-cinematic.mjs";

type Props = { mode?: "transition" | "complete" };
export default function FlashspotCinematic({ mode = "transition" }: Props) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    return mountFlashspotCinematic(host.current, { mode });
  }, [mode]);
  return <div ref={host} style={{ width: "100%" }} className="flashspot-cinematic-host" />;
}
