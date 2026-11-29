import React from "react";
import { Bot, Code2, Layers, Megaphone, ShoppingCart, Smartphone, Workflow, type LucideProps } from "lucide-react";
import type { ServiceItem } from "@/data/services";

const MAP = {
  code: Code2,
  cart: ShoppingCart,
  layers: Layers,
  phone: Smartphone,
  sparkles: Bot,
  megaphone: Megaphone,
  workflow: Workflow,
} as const;

export function ServiceIcon({ name, ...props }: { name: ServiceItem["icon"] } & LucideProps) {
  const Icon = MAP[name];
  return <Icon aria-hidden="true" {...props} />;
}
