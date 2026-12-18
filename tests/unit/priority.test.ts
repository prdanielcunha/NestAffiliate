import {expect,it} from 'vitest';
import {priorities} from '../../packages/radar/priority';
const now=Date.parse('2026-12-18');
const ad={start:"2026-11-20",reach:2000,country:'IT',title:'uncinetto',body:'',advertiser:'Studio',observedAt:'2026-12-17',adId:'1'};
it('caps ad repetition and separates countries',()=>{
 const results=priorities([ad,{...ad,adId:'2'},{...ad,country:'ES',observedAt:'2025-01-01'}],[],now);
 expect(results.map(r=>r.points)).toEqual([3,0]);
});
it('requires local signals and caps advertiser diversity',()=>{
 expect(priorities(['a','b','c'].map(advertiser=>({...ad,advertiser})),[{country:'IT',title:'Crochet',category:'Croché',url:'https://example.org',observedOn:'2026-12-17'}],now)[0]?.points).toBe(6);
 expect(priorities([],[],now)).toEqual([]);
});
it('does not promote low reach on the home screen',()=>{
 expect(priorities([{...ad,reach:4}],[],now)[0]?.points).toBe(0);
});
