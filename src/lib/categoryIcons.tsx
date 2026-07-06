import { Laptop, Monitor, Keyboard, Mouse, Cpu, HardDrive, Headphones, Package } from 'lucide-react';

export function getCategoryIcon(name: string) {
  const key = name.toLowerCase();
  if (key.includes('laptop')) return Laptop;
  if (key.includes('monitor') || key.includes('display')) return Monitor;
  if (key.includes('keyboard')) return Keyboard;
  if (key.includes('mouse') || key.includes('mice')) return Mouse;
  if (key.includes('storage') || key.includes('ssd') || key.includes('drive')) return HardDrive;
  if (key.includes('headphone') || key.includes('audio')) return Headphones;
  if (key.includes('component') || key.includes('cpu') || key.includes('gpu')) return Cpu;
  return Package;
}
