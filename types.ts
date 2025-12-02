import { LucideIcon } from 'lucide-react';

export interface Point {
  label?: string;
  text: string;
  highlight?: boolean;
}

export interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  colorTheme: 'teal' | 'emerald' | 'rose' | 'blue';
  points: Point[];
  footer?: string;
}
