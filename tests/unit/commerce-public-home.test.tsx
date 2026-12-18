// @vitest-environment jsdom
import {afterEach,expect,test} from 'vitest';
import {cleanup,render,screen} from '@testing-library/react';
import {LEGACY_CONNECTIONS_URL,requiresLegacyOAuth} from '../../apps/web/src/lib/legacyOAuth';
import {PublicHomePage} from '../../apps/web/src/features/PublicHomePage';

afterEach(()=>{cleanup();window.history.replaceState(null,'','/');});

test('public hub presents two separate operations instead of the affiliate sales page',()=>{
  window.history.replaceState(null,'','/');
  render(<PublicHomePage locale="pt-BR" onLocaleChange={()=>{}}/>);
  expect(screen.getByRole('heading',{level:1,name:'Inteligência para o seu próximo negócio.'})).toBeTruthy();
  expect(screen.getByRole('link',{name:/Radar Global/}).getAttribute('href')).toBe('/global');
  expect(screen.getByRole('link',{name:/NestAffiliate Encontre/}).getAttribute('href')).toBe('/affiliate');
  expect(screen.queryByRole('heading',{name:'O que o NestAffiliate oferece'})).toBeNull();
});

test('affiliate overview remains independently accessible for partner review',()=>{
  window.history.replaceState(null,'','/about');
  render(<PublicHomePage locale="pt-BR" onLocaleChange={()=>{}}/>);
  expect(screen.getByRole('heading',{name:'O que o NestAffiliate oferece'})).toBeTruthy();
  expect(screen.queryByRole('heading',{name:'Radar Global'})).toBeNull();
});

test('new host uses the registered legacy OAuth entry instead of storing state on another origin',()=>{
  expect(requiresLegacyOAuth('https://nestcommerce.millionsnest.com')).toBe(true);
  expect(requiresLegacyOAuth('https://nestaffiliate.millionsnest.com')).toBe(false);
  expect(LEGACY_CONNECTIONS_URL).toBe('https://nestaffiliate.millionsnest.com/connections');
});
