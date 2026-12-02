import { describe, expect, it } from 'vitest';
import { adjustedLuminance, characterForBrightness, dimensions, luminance, PALETTES } from './asciiConverter';
describe('ASCII conversion primitives',()=>{
 it('maps luminance through palette endpoints',()=>{expect(characterForBrightness(0,'@.')).toBe('@');expect(characterForBrightness(255,'@.')).toBe('.');expect(characterForBrightness(0,'@.',true)).toBe('.')});
 it('supports all supplied palettes',()=>Object.values(PALETTES).forEach(p=>expect(characterForBrightness(127,p)).toHaveLength(1)));
 it('calculates character-correct dimensions',()=>expect(dimensions(1600,800,100)).toEqual({width:100,height:26}));
 it('uses perceptual luminance',()=>{expect(luminance(255,255,255)).toBeCloseTo(255);expect(luminance(0,0,0)).toBe(0);expect(luminance(255,0,0)).toBeLessThan(luminance(0,255,0))});
 it('adjusts brightness, contrast and gamma safely',()=>{expect(adjustedLuminance(0,0,0,-100,1,1)).toBe(0);expect(adjustedLuminance(255,255,255,100,1,1)).toBe(255);expect(adjustedLuminance(128,128,128,0,1,2)).toBeGreaterThan(128)});
 it('handles invalid dimensions',()=>expect(dimensions(0,5,40)).toEqual({width:0,height:0}));
});
