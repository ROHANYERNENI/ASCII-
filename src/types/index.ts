export type RenderMode = 'mono' | 'gray' | 'color';
export type PaletteName = 'Standard' | 'Dense' | 'Minimal' | 'Binary' | 'Blocks' | 'Custom';
export interface RenderSettings { width: number; brightness: number; contrast: number; gamma: number; invert: boolean; palette: string; mode: RenderMode; foreground: string; background: string; transparent: boolean; fontSize: number; spacing: number; }
export interface AsciiCell { char: string; color: string; }
export interface AsciiFrame { rows: AsciiCell[][]; columns: number; rowsCount: number; }
