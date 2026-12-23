import { describe,expect,it } from 'vitest';
import { carouselEase,filterVehicles,inverseEase,priceLabel,wrapIndex,type Vehicle } from '@/lib/catalog';
const vehicle=(model:string,price_cents:number|null)=>({model,price_cents,model_year:2027,version:null}) as Vehicle;
describe('Fancar catalog rules',()=>{
 it('shows missing prices as Sob consulta',()=>expect(priceLabel(null)).toBe('Sob consulta'));
 it('formats confirmed prices from integer cents',()=>expect(priceLabel(123456)).toBe('R$\u00a01.234,56'));
 it('does not invent prices for filtered vehicles',()=>expect(filterVehicles([vehicle('Toro',null),vehicle('Cronos',1000000)],{maxPrice:'10000'}).map(v=>v.model)).toEqual(['Cronos']));
 it('finds the requested model and year without case sensitivity',()=>expect(filterVehicles([vehicle('Fastback',null),vehicle('Argo X',null)],{q:'ARGO x 2027'}).map(v=>v.model)).toEqual(['Argo X']));
 it('combines model and year filters',()=>expect(filterVehicles([vehicle('Toro',null)],{model:'Toro',year:'2026'})).toEqual([]));
 it('wraps backward and forward across all four models',()=>{expect(wrapIndex(-1,4)).toBe(3);expect(wrapIndex(4,4)).toBe(0)});
 it('resumes the carousel curve without a position jump',()=>{for(const p of [.1,.4,.8])expect(carouselEase(inverseEase(p))).toBeCloseTo(p,5)});
});
