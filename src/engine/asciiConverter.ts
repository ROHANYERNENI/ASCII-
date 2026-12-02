import type { AsciiFrame, RenderSettings } from '../types';

export const PALETTES = { Standard: '@%#*+=-:.', Dense: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`.', Minimal: '.:-=+*#@', Binary: '01', Blocks: '█▓▒░' } as const;

export function characterForBrightness(value: number, palette: string, invert = false) {
  if (!palette.length) return ' ';
  const safe = Math.max(0, Math.min(255, value));
  const index = Math.min(palette.length - 1, Math.floor((safe / 256) * palette.length));
  return palette[invert ? palette.length - 1 - index : index];
}
export function luminance(r: number, g: number, b: number) { return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
export function adjustedLuminance(r: number, g: number, b: number, brightness = 0, contrast = 1, gamma = 1) {
  const adjusted = ((luminance(r,g,b) - 128) * contrast + 128 + brightness) / 255;
  return Math.max(0, Math.min(255, Math.pow(Math.max(0, adjusted), 1 / Math.max(.1, gamma)) * 255));
}
export function dimensions(width: number, height: number, columns: number, charAspect = .52) {
  if (!width || !height || !columns) return { width: 0, height: 0 };
  return { width: Math.max(1, Math.round(columns)), height: Math.max(1, Math.round((height / width) * columns * charAspect)) };
}
export function imageDataToAscii(data: ImageData, settings: RenderSettings): AsciiFrame {
  if (!data.width || !data.height) throw new Error('Image data must have dimensions');
  const size = dimensions(data.width, data.height, settings.width);
  const canvas = document.createElement('canvas'); canvas.width = size.width; canvas.height = size.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true }); if (!ctx) throw new Error('Canvas unavailable');
  const source = document.createElement('canvas'); source.width = data.width; source.height = data.height;
  source.getContext('2d')!.putImageData(data, 0, 0); ctx.drawImage(source, 0, 0, size.width, size.height);
  const pixels = ctx.getImageData(0,0,size.width,size.height).data;
  const rows = Array.from({ length: size.height }, (_, y) => Array.from({ length: size.width }, (_, x) => {
    const p = (y * size.width + x) * 4, r = pixels[p], g = pixels[p+1], b = pixels[p+2];
    const value = adjustedLuminance(r,g,b,settings.brightness,settings.contrast,settings.gamma);
    const shade = Math.round(value); const color = settings.mode === 'color' ? `rgb(${r} ${g} ${b})` : settings.mode === 'gray' ? `rgb(${shade} ${shade} ${shade})` : settings.foreground;
    return { char: characterForBrightness(value, settings.palette, settings.invert), color };
  }));
  return { rows, columns: size.width, rowsCount: size.height };
}
