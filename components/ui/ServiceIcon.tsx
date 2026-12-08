import {
  CloudLightning,
  Compass,
  FileSearch,
  Recycle,
  Scale,
  ShieldCheck,
  Sprout,
  Sun,
  type LucideProps,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/lib/types";

const icons = {
  compass: Compass,
  sprout: Sprout,
  "file-search": FileSearch,
  "cloud-lightning": CloudLightning,
  scale: Scale,
  "shield-check": ShieldCheck,
  sun: Sun,
  recycle: Recycle,
} satisfies Record<ServiceIconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.25} aria-hidden="true" {...props} />;
}
