"use client";

import {
  Gauge,
  Flame,
  ShieldAlert,
  BellRing,
  Droplets,
  CloudRain,
  DoorClosed,
  Lightbulb,
  HardHat,
  Wrench,
  FileCheck2,
  Cpu,
  Wind,
  Fan,
  Megaphone,
  ShieldCheck,
} from "lucide-react";

const ICON_MAP = {
  Gauge,
  Flame,
  ShieldAlert,
  BellRing,
  Droplets,
  CloudRain,
  DoorClosed,
  Lightbulb,
  HardHat,
  Wrench,
  FileCheck2,
  Cpu,
  Wind,
  Fan,
  Megaphone,
};

export function CategoryIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] || ShieldCheck;
  return <Icon className={className} />;
}
